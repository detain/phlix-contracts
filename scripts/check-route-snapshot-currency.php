<?php
/**
 * SC19 route snapshot currency — the scheduled cross-repo gate body
 * (S-contracts-19 / phlix-contracts-017 + phlix-contracts-036).
 *
 * Three server-derived artifacts (src/routeManifest.generated.ts,
 * dist/server-route-manifest.json, and downstream vendored copies) used to
 * re-check only when a human remembered. This script is what
 * .github/workflows/route-currency.yml runs weekly + on dispatch, against a
 * FRESH master clone of phlix-server (and, for the parser-parity leg, a
 * fresh clone of phlix-hub). It answers, in order:
 *
 *   1. POSITIVITY     every side of every read parsed to >0 routes, and the
 *                     manifest arithmetic sum(sources) − shared = total holds
 *                     on both the TS table and the emitted JSON.
 *   2. BYTE-FREEZE    dist/server-route-manifest.json hashes to the md5 the
 *                     workflow literal pins (the cs#22 cascade figure — the
 *                     downstream consumers key THEIR currency pins on it).
 *   3. CONTENT LADDER live re-derivation == committed TS table == emitted
 *                     JSON tuple-for-tuple. Any drift is RED with named
 *                     listings; a sha stamp that lags EQUAL content is a
 *                     ::warning:: (hub S492 doctrine: gate on CONTENT).
 *   4. PARSER PARITY  the hub's independent PHP scanner (the OTHER derivation
 *                     in the estate) re-parses the SAME server tree and must
 *                     AGREE with the Node generator — proven by feeding the
 *                     hub script a synthetic fixture built from the contracts
 *                     re-derivation: agreement is lag-independent, divergence
 *                     (the two parsers extracting different tuples from the
 *                     same bytes) is RED. The hub's own committed fixture is
 *                     compared informationally — hub-internal freshness is
 *                     the hub's job (its snapshot-currency leg), so lag there
 *                     warns and never reddens this repo.
 *
 * Gate token: SC19CURRCONTEX4V7 (anti-lookalike, pairs with the hub's
 * S492CURRCONTEX9P1 and the CS22 test const; pinned by
 * test/routeCurrencyWiring.test.ts).
 *
 * Usage:
 *   php scripts/check-route-snapshot-currency.php \
 *     --live <freshly generated routeManifest TS> \
 *     --expected-md5 <32hex> \
 *     [--server-root <phlix-server checkout, default ../phlix-server>] \
 *     [--live-sha <40hex server master, default git rev-parse HEAD>] \
 *     [--src <committed TS, default own src/routeManifest.generated.ts>] \
 *     [--dist <committed JSON, default own dist/server-route-manifest.json>] \
 *     [--hub-root <phlix-hub checkout, default ../phlix-hub>] \
 *     [--hub-scanner <path, default <hub-root>/scripts/check-route-snapshot-currency.php>] \
 *     [--hub-fixture <path, default <hub-root>/tests/Unit/Http/Controllers/Fixtures/phlix-server-route-manifest.json>] \
 *     [--skip-hub]   local-dev escape: ::warning:: instead of RED when the
 *                    hub clone is absent. The workflow never passes it.
 *
 * Exit 0 = currency holds. Exit 1 = ::error:: line names the defect.
 *
 * @license MIT
 */
declare(strict_types=1);

$ROOT = dirname(__DIR__);
$TOKEN = 'SC19CURRCONTEX4V7';

/** Fail-loud: one ::error:: line naming the SC19 gate, exit 1. */
$fail = static function (string $message) use ($TOKEN): never {
    fwrite(STDERR, "::error::SC19 route snapshot currency ({$TOKEN}): {$message}\n");
    exit(1);
};
/** Non-gating notice. */
$warn = static function (string $message): void {
    fwrite(STDOUT, "::warning::SC19 route snapshot currency: {$message}\n");
};

/* ------------------------------------------------------------------ flags */

$opt = [
    'live' => null,
    'expected-md5' => null,
    'server-root' => $ROOT . '/../phlix-server',
    'live-sha' => null,
    'src' => $ROOT . '/src/routeManifest.generated.ts',
    'dist' => $ROOT . '/dist/server-route-manifest.json',
    'hub-root' => $ROOT . '/../phlix-hub',
    'hub-scanner' => null,
    'hub-fixture' => null,
    'tmp' => null,
    'skip-hub' => false,
];
for ($i = 1; $i < $argc; $i++) {
    $arg = $argv[$i];
    if (!str_starts_with($arg, '--')) {
        $fail("unexpected positional argument '{$arg}' (every flag is --named)");
    }
    $name = substr($arg, 2);
    if ($name === 'skip-hub') {
        $opt['skip-hub'] = true;
        continue;
    }
    if (!array_key_exists($name, $opt)) {
        $fail("unknown flag --{$name}");
    }
    $value = $argv[$i + 1] ?? null;
    if ($value === null || str_starts_with($value, '--')) {
        $fail("--{$name} requires a value");
    }
    $opt[$name] = $value;
    $i++;
}
$opt['live'] ?? $fail('--live <freshly generated routeManifest TS> is required');
$opt['expected-md5'] ?? $fail('--expected-md5 <32hex> is required');
if (!preg_match('/^[0-9a-f]{32}$/', (string) $opt['expected-md5'])) {
    $fail('--expected-md5 must be 32 lowercase hex (the cs#22 cascade figure)');
}
$livePath = (string) $opt['live'];
foreach (['live' => 'freshly generated TS', 'src' => 'committed TS', 'dist' => 'emitted JSON'] as $key => $label) {
    if (!is_file((string) $opt[$key]) || !is_readable((string) $opt[$key])) {
        $fail("cannot read the {$label} at {$opt[$key]}");
    }
}

/* ------------------------------------------------------- manifest parsing */

$VERBS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

/**
 * Parse a generated routeManifest TS file into [tuples, provenance].
 * Tuple lines are exactly `    ['VERB', '/path'],`; provenance lives in the
 * SERVER_ROUTE_MANIFEST_PROVENANCE const. Refuses a zero-route read.
 *
 * @return array{0: list<array{0:string,1:string}>, 1: array{serverSha:string, sources: list<array{file:string,count:int}>, shared:int, total:int}}
 */
$parseTs = static function (string $path, string $side) use ($fail, $VERBS): array {
    $text = file_get_contents($path);
    if ($text === false) {
        $fail("failed to read {$side} at {$path}");
    }
    if (preg_match_all("/^ {4}\['([A-Z]+)', '([^']+)'\],$/m", $text, $m) === false) {
        $fail("tuple scan of {$side} failed");
    }
    $tuples = [];
    for ($i = 0; $i < count($m[0]); $i++) {
        if (!in_array($m[1][$i], $VERBS, true)) {
            $fail("{$side} carries non-whitelisted verb '{$m[1][$i]}'");
        }
        $tuples[] = [$m[1][$i], $m[2][$i]];
    }
    if ($tuples === []) {
        $fail("{$side} parsed to ZERO tuples — refusing a vacuous comparison");
    }
    if (!preg_match("/serverSha: '([0-9a-f]{40})'/", $text, $sha)) {
        $fail("{$side} carries no serverSha provenance stamp");
    }
    if (!preg_match('/sources: \[(.*?)\],\s*shared:/s', $text, $srcBlock)) {
        $fail("{$side} carries no sources provenance block");
    }
    $sources = [];
    if (preg_match_all("/\\{ file: '([^']+)', count: (\\d+) \\}/", $srcBlock[1], $sm) > 0) {
        foreach ($sm[1] as $k => $file) {
            $sources[] = ['file' => $file, 'count' => (int) $sm[2][$k]];
        }
    }
    if ($sources === [] || !preg_match('/^ {4}shared: (\d+),$/m', $text, $sh) || !preg_match('/^ {4}total: (\d+),$/m', $text, $to)) {
        $fail("{$side} provenance is incomplete (sources/shared/total)");
    }
    $prov = ['serverSha' => $sha[1], 'sources' => $sources, 'shared' => (int) $sh[1], 'total' => (int) $to[1]];
    $sum = array_sum(array_column($sources, 'count'));
    if ($sum - $prov['shared'] !== $prov['total'] || count($tuples) !== $prov['total']) {
        $fail(sprintf(
            '%s arithmetic broken: sources sum %d − shared %d ≠ total %d (or tuples %d ≠ total)',
            $side,
            $sum,
            $prov['shared'],
            $prov['total'],
            count($tuples),
        ));
    }
    return [$tuples, $prov];
};

/** Sorted-unique 'METHOD path' corpus lines (the canonical set form). */
$corpus = static function (array $tuples): array {
    $lines = array_map(static fn (array $t): string => $t[0] . ' ' . $t[1], $tuples);
    $lines = array_values(array_unique($lines));
    sort($lines, SORT_STRING);
    return $lines;
};

[$liveTuples, $liveProv] = $parseTs($livePath, 'live re-derivation');
[$srcTuples, $srcProv] = $parseTs((string) $opt['src'], 'committed TS');

/* ---------------------------------------------------------- emitted JSON */

$distText = (string) file_get_contents((string) $opt['dist']);
$dist = json_decode($distText, true);
if (!is_array($dist) || !isset($dist['routes'], $dist['provenance'])) {
    $fail('dist/server-route-manifest.json is not readable JSON with routes+provenance');
}
$distTuples = [];
foreach ($dist['routes'] as $r) {
    if (!is_array($r) || count($r) !== 2 || !in_array($r[0], $VERBS, true) || !is_string($r[1])) {
        $fail('dist JSON carries a malformed route entry — the emit is untrustworthy');
    }
    $distTuples[] = [(string) $r[0], (string) $r[1]];
}
$dp = $dist['provenance'];
$distSources = [];
foreach (($dp['sources'] ?? []) as $s) {
    if (!is_array($s) || !isset($s['file'], $s['count'])) {
        $fail('dist JSON provenance.sources is malformed');
    }
    $distSources[] = ['file' => (string) $s['file'], 'count' => (int) $s['count']];
}
$distProv = [
    'serverSha' => (string) ($dp['serverSha'] ?? ''),
    'sources' => $distSources,
    'shared' => (int) ($dp['shared'] ?? -1),
    'total' => (int) ($dp['total'] ?? -1),
];
if ($distProv['total'] !== count($distTuples)) {
    $fail("dist JSON provenance.total ({$distProv['total']}) ≠ its route array (" . count($distTuples) . ')');
}
$dsum = array_sum(array_column($distSources, 'count'));
if ($dsum - $distProv['shared'] !== $distProv['total']) {
    $fail("dist JSON arithmetic broken: sources sum {$dsum} − shared {$distProv['shared']} ≠ total {$distProv['total']}");
}
if ($distProv !== $srcProv) {
    $fail('SRC/DIST SPLIT — the committed TS provenance and the emitted JSON provenance disagree (a hand-edit, or dist was built from a different src): '
        . json_encode(['src' => $srcProv, 'dist' => $distProv]));
}

/* ------------------------------------------------------- 2. byte-freeze */

$actualMd5 = hash_file('md5', (string) $opt['dist']);
if ($actualMd5 !== $opt['expected-md5']) {
    $fail("dist/server-route-manifest.json md5 {$actualMd5} ≠ workflow-pinned {$opt['expected-md5']} — "
        . 'an intentional re-vendor rotates this literal AND test/routeManifest.test.ts CS22_MANIFEST_MD5 in the same commit');
}

/* ----------------------------------------------------- 3. content ladder */

$liveSet = $corpus($liveTuples);
$srcSet = $corpus($srcTuples);
$distSet = $corpus($distTuples);
$onlyIn = static function (array $a, array $b): array {
    return array_values(array_diff($a, $b));
};
if ($srcSet !== $distSet) {
    $fail('SRC/DIST CONTENT SPLIT — the committed TS table and the shipped JSON table are not the same routes: '
        . json_encode(['only-in-src' => $onlyIn($srcSet, $distSet), 'only-in-dist' => $onlyIn($distSet, $srcSet)]));
}
if ($liveSet !== $srcSet) {
    $fail('ROUTE CONTENT DRIFT — phlix-server master no longer matches the committed snapshot: '
        . json_encode([
            'only-in-live-server' => $onlyIn($liveSet, $srcSet),
            'only-in-committed' => $onlyIn($srcSet, $liveSet),
        ]) . ' — regen the manifest (scripts/generate-server-route-manifest.mjs), rebuild, and rotate CS22 + the workflow --expected-md5 in one commit');
}
$liveSha = $opt['live-sha'];
if ($liveSha === null && is_dir((string) $opt['server-root'] . '/.git')) {
    exec('git -C ' . escapeshellarg((string) $opt['server-root']) . ' rev-parse HEAD 2>/dev/null', $shaOut, $shaRc);
    $candidate = trim((string) ($shaOut[0] ?? ''));
    $liveSha = ($shaRc === 0 && preg_match('/^[0-9a-f]{40}$/', $candidate)) ? $candidate : null;
}
if ($liveSha === null) {
    $warn('live server sha unreadable — provenance-lag check skipped (content ladder already passed)');
} elseif ($liveSha !== $srcProv['serverSha']) {
    $warn("server master is {$liveSha} while the committed snapshot stamps {$srcProv['serverSha']} — content is "
        . 'tuple-identical, so this is stamp lag (the next CONTENT or provenance regen absorbs it); not gating');
}

/* ---------------------------------------------------- 4. parser parity */

$hubScanner = $opt['hub-scanner'] ?? ((string) $opt['hub-root'] . '/scripts/check-route-snapshot-currency.php');
$hubFixture = $opt['hub-fixture'] ?? ((string) $opt['hub-root'] . '/tests/Unit/Http/Controllers/Fixtures/phlix-server-route-manifest.json');
if (!is_file($hubScanner)) {
    if ($opt['skip-hub']) {
        $warn("hub scanner absent at {$hubScanner} — parser-parity leg SKIPPED (--skip-hub; the workflow never skips)");
        $hubScanner = null;
    } else {
        $fail("hub scanner absent at {$hubScanner} — the second derivation could not be consulted (clone phlix-hub or pass --skip-hub for a local run)");
    }
}
if ($hubScanner !== null) {
    if (!is_dir((string) $opt['server-root'] . '/tests')) {
        $fail("server checkout absent at {$opt['server-root']} — the parity leg compares parsers over a REAL server tree");
    }
    // Synthetic fixture = contracts' live re-derivation in the hub's fixture
    // shape. If the hub PHP scanner extracts the SAME corpus from the SAME
    // bytes, the two derivations agree — independent of any vendoring lag.
    $fixture = [
        'generator' => 'phlix-contracts S-contracts-19 route-currency gate (synthetic — feeds the hub scanner the contracts derivation)',
        'source_repo' => 'detain/phlix-server',
        'source_sha' => (string) ($liveSha ?? $liveProv['serverSha']),
        'route_count' => count($liveSet),
        'sha256' => hash('sha256', implode("\n", $liveSet)),
        'routes' => array_map(
            static function (string $line): array {
                [$method, $path] = explode(' ', $line, 2);
                return ['method' => $method, 'path' => $path];
            },
            $liveSet,
        ),
    ];
    $tmp = tempnam((string) ($opt['tmp'] ?? sys_get_temp_dir()), 'sc19-parity-');
    if ($tmp === false) {
        $fail('could not create the synthetic parity fixture in the temp dir');
    }
    if (file_put_contents($tmp, json_encode($fixture, JSON_PRETTY_PRINT) . "\n") === false) {
        unlink($tmp);
        $fail('could not write the synthetic parity fixture');
    }
    $cmd = escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg((string) $hubScanner)
        . ' ' . escapeshellarg((string) $opt['server-root'])
        . ' ' . escapeshellarg($tmp)
        . ($liveSha !== null ? ' ' . escapeshellarg((string) $liveSha) : '');
    exec($cmd . ' 2>&1', $parityOut, $parityRc);
    $parityText = implode("\n", $parityOut);
    if ($parityRc !== 0) {
        @unlink($tmp);
        $fail("TWO DERIVATIONS DIVERGE — the hub's PHP scanner rejected the corpus the Node generator produced from the SAME server tree (exit {$parityRc}); hub scanner said:\n"
            . $parityText);
    }
    @unlink($tmp);
    fwrite(STDOUT, 'SC19 parser-parity: hub PHP scanner AGREES with the Node generator on ' . count($liveSet) . " routes\n{$parityText}\n");
}

/* ---------------------------------------- hub committed copy (inform only) */

if (is_file($hubFixture)) {
    $hubPath = $hubFixture;
    $hub = json_decode((string) file_get_contents($hubPath), true);
    if (!is_array($hub) || !isset($hub['sha256'], $hub['route_count'], $hub['routes']) || !is_array($hub['routes'])) {
        $fail("hub fixture at {$hubPath} is unreadable/malformed — its own gate would catch this; treat as unmeasurable");
    }
    $hubTuples = [];
    foreach ($hub['routes'] as $r) {
        $hubTuples[] = [(string) $r['method'], (string) $r['path']];
    }
    $hubSet = $corpus($hubTuples);
    $selfDigest = hash('sha256', implode("\n", $hubSet));
    if ($selfDigest !== $hub['sha256'] || (int) $hub['route_count'] !== count($hubSet)) {
        $fail("hub fixture is SELF-INCONSISTENT (recorded sha256/route_count vs its own routes): "
            . json_encode(['recorded' => [$hub['sha256'], $hub['route_count']], 'actual' => [$selfDigest, count($hubSet)]]));
    }
    if ($hubSet !== $liveSet) {
        $warn('hub vendored copy differs from live contracts — hub-internal freshness is hub-side; not gating: '
            . json_encode([
                'only-in-contracts-live' => $onlyIn($liveSet, $hubSet),
                'only-in-hub-copy' => $onlyIn($hubSet, $liveSet),
            ]));
    } else {
        fwrite(STDOUT, 'SC19 hub-copy: hub committed fixture matches the live corpus (' . count($hubSet) . " routes)\n");
    }
} elseif (!$opt['skip-hub']) {
    $warn("hub fixture absent at {$hubFixture} — hub-copy info leg skipped (never gating; the parity leg already ran)");
}

$liveCount = count($liveSet);
fwrite(STDOUT, "OK SC19 route snapshot currency ({$TOKEN}): live re-derivation == committed TS == emitted JSON == {$liveCount} routes"
    . ' (serverSha ' . $srcProv['serverSha'] . ', dist md5 ' . $actualMd5 . ")\n");
exit(0);
