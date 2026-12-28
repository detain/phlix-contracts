/**
 * routeCurrencyWiring.test — the S-contracts-19 scheduled route-currency
 * gate pinned to death (phlix-contracts-017 + phlix-contracts-036).
 *
 * Two halves:
 *
 *  STATIC — pins .github/workflows/route-currency.yml itself: schedule +
 *  dispatch-only triggers (a currency gate that only runs on push misses
 *  its defect class), anonymous fail-loud sibling clones, the Node generator
 *  writing ONLY to RUNNER_TEMP (never overwriting committed src), every
 *  action full-SHA-pinned, the scheduled cites job HARD-FAILING on drift
 *  (phlix-contracts-028 — it used to carry continue-on-error), and — the
 *  keystone — the workflow's --expected-md5
 *  literal EQUALS the md5 of the real committed dist JSON, so the pin can
 *  never rot silently (same computation as CS22 in routeManifest.test.ts).
 *
 *  BEHAVIORAL — executes scripts/check-route-snapshot-currency.php through
 *  the real php CLI against synthetic trees: green happy path, route drift,
 *  src/dist content split, md5 mismatch, hub-scanner relay red, zero-tuple
 *  refusal, missing file, unknown flag. Disclosed venue fact: the contracts
 *  push-CI test job has no PHP step, so the behavioral block skips there
 *  and runs for real in (a) the route-currency job itself, which installs
 *  php 8.3, and (b) any dev host with a php CLI — which includes every
 *  sibling-lane machine in the estate. The skip is loud: the green case
 *  doubles as the acceptance leg when php IS present.
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */

import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const WORKFLOW_PATH = join(ROOT, '.github/workflows', 'route-currency.yml');
const SCRIPT_PATH = join(ROOT, 'scripts', 'check-route-snapshot-currency.php');
const SRC_TS_PATH = join(ROOT, 'src', 'routeManifest.generated.ts');
const DIST_JSON_PATH = join(ROOT, 'dist', 'server-route-manifest.json');

const GATE_TOKEN = 'SC19CURRCONTEX4V7';

const workflow = readFileSync(WORKFLOW_PATH, 'utf8');
const scriptText = readFileSync(SCRIPT_PATH, 'utf8');
const srcText = readFileSync(SRC_TS_PATH, 'utf8');
const distBytes = readFileSync(DIST_JSON_PATH);
const distMd5 = createHash('md5').update(distBytes).digest('hex');

const SRC_SHA = srcText.match(/serverSha: '([0-9a-f]{40})'/)?.[1] ?? '';

/** Tuple lines of a generated manifest, exactly as the gate parses them. */
const parseTuples = (text: string): Array<[string, string]> => {
  const tuples: Array<[string, string]> = [];
  for (const m of text.matchAll(/^ {4}\['([A-Z]+)', '([^']+)'\],$/gm)) {
    tuples.push([m[1] ?? '', m[2] ?? '']);
  }
  return tuples;
};

/** Canonical sorted-unique 'METHOD path' corpus (the script's own form). */
const corpusOf = (tuples: Array<[string, string]>): string[] =>
  [...new Set(tuples.map(([method, path]) => `${method} ${path}`))].sort();

const srcCorpus = corpusOf(parseTuples(srcText));

describe('route-currency workflow wiring (static pins)', () => {
  it('is a scheduled + dispatch-only workflow under the contract name', () => {
    expect(workflow).toMatch(/^name: contracts-route-currency$/m);
    expect(workflow).toMatch(/- cron: '23 4 \* \* 1'/);
    expect(workflow).toMatch(/^ {2}workflow_dispatch:$/m);
    // Push/PR triggers would duplicate ci.yml's scope and pretend a
    // same-repo push proves cross-repo currency — it does not.
    expect(workflow).not.toMatch(/^ {2}(push|pull_request):$/m);
  });

  it('clones both sibling repos anonymously and fails LOUD on a dead fetch', () => {
    expect(workflow).toMatch(
      /git clone --depth 1 https:\/\/github\.com\/detain\/phlix-server\.git \.\.\/phlix-server/,
    );
    expect(workflow).toMatch(
      /git clone --depth 1 https:\/\/github\.com\/detain\/phlix-hub\.git \.\.\/phlix-hub/,
    );
    // Nothing-compared must never read as green: every clone leg guards.
    const guards = workflow.match(/exit 1; \}/g) ?? [];
    expect(guards.length).toBeGreaterThanOrEqual(4);
    expect(workflow).toContain('nothing was compared');
    expect(workflow).toContain('the PHP derivation was unavailable');
  });

  it('re-derives through the pinned generator WITHOUT touching committed src', () => {
    expect(workflow).toMatch(
      /node scripts\/generate-server-route-manifest\.mjs \.\.\/phlix-server --out "\$RUNNER_TEMP\/routeManifest\.live\.ts"/,
    );
    expect(workflow).toContain('scripts/check-route-snapshot-currency.php');
  });

  it('pins the byte-freeze literal to the REAL committed dist md5', () => {
    // The keystone: if the workflow literal and the shipped JSON ever
    // diverge, this test reddens in the push-CI suite (php NOT required),
    // so the scheduled gate can never be quietly pointing at stale bytes.
    const pinned = workflow.match(/--expected-md5 ([0-9a-f]{32})/)?.[1] ?? '';
    expect(pinned).toMatch(/^[0-9a-f]{32}$/);
    expect(pinned).toBe(distMd5);
    // Rotation lineage stays told in the same place the literal lives.
    expect(workflow).toContain('c2111cd3');
    expect(workflow).toContain('626e475b');
    expect(workflow).toContain('2b218a7d');
    expect(workflow).toContain('7e8ab471');
  });

  it('runs the wiring suite itself under the serial-execution law', () => {
    expect(workflow).toMatch(
      /npx vitest run test\/routeCurrencyWiring\.test\.ts --no-file-parallelism/,
    );
  });

  it('carries ONLY full-SHA-pinned actions (supply-chain posture)', () => {
    const usesLines = workflow.split('\n').filter((line) => line.includes('uses: '));
    expect(usesLines.length).toBeGreaterThanOrEqual(4);
    for (const line of usesLines) {
      const ref = line.slice(line.indexOf('uses: ') + 'uses: '.length).split(' #')[0] ?? '';
      expect(ref).toMatch(/^[A-Za-z0-9._/-]+@[0-9a-f]{40}$/);
    }
  });

  it('keeps the cites job HARD-FAILING on drift and ci.yml doctrine intact', () => {
    // phlix-contracts-028: the leg shipped REPORT-ONLY (continue-on-error:
    // true), which made the scheduled sweep ignorable — 73 drift lines
    // printed and the run still reported green. The pin below is the mirror
    // of that defect: it asserts the swallowing flag is GONE from the whole
    // cites-report job, so the posture can never silently regress.
    const section = workflow.slice(workflow.indexOf('cites-report:'));
    expect(section.length).toBeGreaterThan(0);
    expect(section).toContain('npm run verify:cites');
    expect(section).not.toContain('continue-on-error');
    // phlix-contracts-037's REPORT half still ships, and the push-gated
    // 'not a step here' decision in ci.yml explicitly STANDS: the hard-fail
    // leg lives in a schedule/dispatch-only workflow, never in push CI.
    const ci = readFileSync(join(ROOT, '.github/workflows/ci.yml'), 'utf8');
    expect(ci).toContain('deliberately NOT a step here');
    expect(workflow).not.toMatch(/^ {2}(push|pull_request):$/m);
  });

  it('carries the anti-lookalike gate token in the script body', () => {
    expect(scriptText).toContain(GATE_TOKEN);
    expect(srcCorpus.length).toBeGreaterThan(400);
    expect(SRC_SHA).toMatch(/^[0-9a-f]{40}$/);
  });
});

/* ------------------------------------------- golden-vector + webhook legs (S-ctr-007) */

/**
 * The scheduled currency for the five hand-provenance fixtures
 * (contracts-009 + contracts-029 / phlix-contracts::S-ctr-007). These pins
 * are push-CI-side only — they read the YAML as text and the fixtures as
 * bytes, so no PHP, no MySQL and no network is needed to prove the wiring.
 */
const VEC_JOB = 'golden-vectors:';
const vecSection = (): string => {
  const at = workflow.indexOf(`  ${VEC_JOB}`);
  return at === -1 ? '' : workflow.slice(at, workflow.indexOf('cites-report:'));
};

const VECTOR_DUMPS: ReadonlyArray<readonly [string, string]> = [
  ['dump-server-track-vectors.php', 'stream-track-vectors.json'],
  ['dump-server-playback-info-vectors.php', 'playback-info-vectors.json'],
  ['dump-server-stream-session-vectors.php', 'stream-session-vectors.json'],
  ['dump-server-syncplay-vectors.php', 'syncplay-envelope-vectors.json'],
];

describe('golden-vector + webhook-schema currency legs (static pins)', () => {
  it('ships a scheduled-only job that owns the vector fixtures', () => {
    expect(vecSection().length).toBeGreaterThan(0);
    // Same trigger doctrine as the route ladder: a currency gate for bytes
    // that only move when a SIBLING moves can never be push/PR-gated.
    expect(workflow).not.toMatch(/^ {2}(push|pull_request):$/m);
  });

  it('re-dumps every one of the four vector fixtures against server master', () => {
    const section = vecSection();
    for (const [script, fixture] of VECTOR_DUMPS) {
      expect(section).toContain(script);
      expect(section).toContain(fixture);
      // The pairing must be real on disk both ways: a renamed script or a
      // renamed fixture would silently drop its leg, so each side of every
      // pair is pinned to an existing file.
      expect(existsSync(join(ROOT, 'scripts', script))).toBe(true);
      expect(existsSync(join(ROOT, 'test', 'fixtures', fixture))).toBe(true);
      // The script's own usage line must name the fixture the leg diffs.
      expect(readFileSync(join(ROOT, 'scripts', script), 'utf8')).toContain(fixture);
    }
  });

  it('byte-compares the fresh dumps against the committed fixtures, never overwrites them', () => {
    const section = vecSection();
    // Fresh output lands in RUNNER_TEMP and is cmp'd against test/fixtures/.
    expect(section).toMatch(/out="\$RUNNER_TEMP\/\$fixture"/);
    expect(section).toMatch(/cmp -s "\$out" "test\/fixtures\/\$fixture"/);
    // Nothing in this job writes the fixture surface — the rotation is a
    // human PR that moves fixture + AUTHORITY_SHA + SCHEMA_MD5 together.
    expect(section).not.toMatch(/test\/fixtures\/\$fixture"\s*>/);
    expect(section).toContain('this job never writes the fixture');
  });

  it('keeps the vector legs in the WARN ladder posture (report, never gate, never swallow silently)', () => {
    const section = vecSection();
    // Drift and refusal BOTH print a ::warning:: naming the rotation duty.
    expect(section.match(/::warning::/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(section).toContain('AUTHORITY_SHA');
    expect(section).toContain('nothing was compared');
    // The warn posture is explicit and terminal: the step ends 0 on drift.
    expect(section).toMatch(/\n {10}exit 0\n/);
    // …but a dead sibling clone is NOT a warning — it fails LOUD.
    expect(section).toMatch(
      /git clone --depth 1 https:\/\/github\.com\/detain\/phlix-server\.git \.\.\/phlix-server/,
    );
    expect(section).toMatch(/exit 1; \}/);
  });

  it('drives the three scratch-DB dumpers through a throwaway MySQL service', () => {
    const section = vecSection();
    expect(section).toMatch(/^ {4}services:$/m);
    expect(section).toMatch(/image: mysql:8\.0/);
    // Every env var the guarded scripts require (all four, or they refuse
    // with "No partial fixtures") is supplied by the job.
    for (const v of ['PHLIX_VEC_MYSQL_HOST', 'PHLIX_VEC_MYSQL_PORT', 'PHLIX_VEC_MYSQL_USER', 'PHLIX_VEC_MYSQL_PASSWORD']) {
      expect(section).toContain(v);
    }
    // The scratch schemas are the dumpers' own fixed names — asserted here
    // so a leg can never quietly point at estate data.
    const scriptTexts = VECTOR_DUMPS.map(([s]) => readFileSync(join(ROOT, 'scripts', s), 'utf8'));
    const scratchDbs = scriptTexts
      .map((t) => t.match(/const SCRATCH_DB = '([^']+)'/)?.[1])
      .filter((n): n is string => n !== undefined);
    expect(scratchDbs.length).toBe(3);
    expect(scratchDbs.every((n) => n.startsWith('phlix_'))).toBe(true);
  });

  it('gives the vendored webhook schema its missing upstream currency leg', () => {
    const section = vecSection();
    expect(section).toContain('Webhook-schema currency leg');
    expect(section).toMatch(
      /git clone --depth 1 https:\/\/github\.com\/detain\/phlix-shared\.git \.\.\/phlix-shared/,
    );
    expect(section).toContain('the webhook schema was unavailable');
    expect(section).toMatch(
      /cmp -s test\/fixtures\/webhook-events\.json \.\.\/phlix-shared\/schemas\/webhook-events\.json/,
    );
    // Warn posture, and it names the second member of the rotation pair.
    expect(section).toContain('SCHEMA_MD5 in test/constants.test.ts');
    // The fixture this leg guards is byte-identical to the SCHEMA_MD5 the
    // push suite pins locally — the two halves of the same contract.
    const schemaMd5 = readFileSync(join(ROOT, 'test', 'constants.test.ts'), 'utf8').match(
      /SCHEMA_MD5 = '([0-9a-f]{32})'/,
    )?.[1] ?? '';
    expect(schemaMd5).toMatch(/^[0-9a-f]{32}$/);
    expect(schemaMd5).toBe(createHash('md5').update(readFileSync(join(ROOT, 'test', 'fixtures', 'webhook-events.json'))).digest('hex'));
  });

  it('installs server deps and a PHP at the server floor for the dumpers', () => {
    const section = vecSection();
    expect(section).toContain('composer install');
    expect(section).toMatch(/php-version: '8\.3'/);
    // pdo_mysql is the extension the guarded dumpers' PDO bootstrap needs.
    expect(section).toContain('pdo_mysql');
  });
});

/* ------------------------------------------------------------- behavioral */

const PHP = process.env['PHLIX_PHP'] ?? 'php';
const phpAvailable = spawnSync(PHP, ['-v'], { stdio: 'pipe' }).status === 0;

/**
 * Synthetic-tree harness: committed src stands in for a fresh re-derivation
 * (green baseline), and each red case mutates exactly one leg so the gate
 * conviction is specific, never incidental.
 */
describe.skipIf(!phpAvailable)('route-currency gate behavior (php CLI)', () => {
  interface GateEnv {
    readonly dir: string;
    readonly live: string;
    readonly serverRoot: string;
    readonly scanner: string;
    readonly fixture: string;
  }

  const makeEnv = (options: {
    readonly liveText?: string;
    readonly scannerExit?: number;
  }): GateEnv => {
    const dir = mkdtempSync(join(tmpdir(), 'sc19-wiring-'));
    const live = join(dir, 'routeManifest.live.ts');
    writeFileSync(live, options.liveText ?? srcText);
    const serverRoot = join(dir, 'server-root');
    mkdirSync(join(serverRoot, 'tests'), { recursive: true });
    const scanner = join(dir, 'hub-scanner-stub.php');
    writeFileSync(
      scanner,
      `<?php fwrite(STDOUT, "stub hub scanner\\n"); exit(${options.scannerExit ?? 0});\n`,
    );
    const fixture = join(dir, 'hub-fixture.json');
    writeFileSync(
      fixture,
      JSON.stringify(
        {
          generator: 'sc19 wiring test synthetic',
          source_repo: 'detain/phlix-server',
          source_sha: SRC_SHA,
          route_count: srcCorpus.length,
          sha256: createHash('sha256').update(srcCorpus.join('\n')).digest('hex'),
          routes: srcCorpus.map((line) => {
            const sep = line.indexOf(' ');
            return { method: line.slice(0, sep), path: line.slice(sep + 1) };
          }),
        },
        null,
        2,
      ) + '\n',
    );
    return { dir, live, serverRoot, scanner, fixture };
  };

  const runGate = (
    env: GateEnv,
    overrides: { readonly expectedMd5?: string; readonly extraArgs?: readonly string[] } = {},
  ): { status: number; stdout: string; stderr: string } => {
    const args = [
      SCRIPT_PATH,
      '--live', env.live,
      '--expected-md5', overrides.expectedMd5 ?? distMd5,
      '--server-root', env.serverRoot,
      '--hub-root', env.dir,
      '--hub-scanner', env.scanner,
      '--hub-fixture', env.fixture,
      '--live-sha', SRC_SHA,
      '--tmp', env.dir,
      ...(overrides.extraArgs ?? []),
    ];
    const res = spawnSync(PHP, args, { stdio: 'pipe' });
    return {
      status: res.status ?? -1,
      stdout: String(res.stdout ?? ''),
      stderr: String(res.stderr ?? ''),
    };
  };

  const withEnv = (
    options: Parameters<typeof makeEnv>[0],
    overrides?: Parameters<typeof runGate>[1],
  ): ReturnType<typeof runGate> => {
    const env = makeEnv(options);
    try {
      return runGate(env, overrides);
    } finally {
      rmSync(env.dir, { recursive: true, force: true });
    }
  };

  it('passes GREEN when live, committed src, dist, and the hub scanner all agree', () => {
    const res = withEnv({});
    expect(res.stderr).toBe('');
    expect(res.status).toBe(0);
    expect(res.stdout).toContain(`OK SC19 route snapshot currency (${GATE_TOKEN})`);
    expect(res.stdout).toContain(`== ${srcCorpus.length} routes`);
    expect(res.stdout).toContain('hub PHP scanner AGREES with the Node generator');
    expect(res.stdout).toContain('hub-copy: hub committed fixture matches the live corpus');
  });

  it('reddens ROUTE CONTENT DRIFT when the server master moved ahead', () => {
    // A genuinely drifted live re-derivation carries its own arithmetic:
    // +1 tuple, +1 first-source count, +1 total — the gate must compare
    // CONTENT, not just counts.
    const drifted = srcText
      .replace(
        /export const SERVER_ROUTE_MANIFEST = \[/,
        "export const SERVER_ROUTE_MANIFEST = [\n    ['GET', '/api/v1/currency-test-extra'],",
      )
      .replace(/(file: '[^']*', count: )(\d+)/, (_all, head: string, count: string) =>
        head + String(Number(count) + 1),
      )
      .replace(/^ {4}total: (\d+),$/m, (_all, total: string) => `    total: ${String(Number(total) + 1)},`);
    const res = withEnv({ liveText: drifted });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('ROUTE CONTENT DRIFT');
    // json_encode escapes slashes — assert the unescaped route body.
    expect(res.stderr).toContain('currency-test-extra');
  });

  it('reddens SRC/DIST CONTENT SPLIT when the shipped table diverges from src', () => {
    const dist = JSON.parse(String(distBytes)) as { routes: Array<[string, string]> };
    const last = dist.routes[dist.routes.length - 1] ?? ['GET', '/missing'];
    dist.routes[dist.routes.length - 1] = [last[0], `${last[1]}-sc19-swapped`];
    const mutatedDir = mkdtempSync(join(tmpdir(), 'sc19-split-'));
    try {
      const mutatedDist = join(mutatedDir, 'server-route-manifest.json');
      const bytes = JSON.stringify(dist, null, 2) + '\n';
      writeFileSync(mutatedDist, bytes);
      const env = makeEnv({});
      try {
        const res = runGate(env, {
          expectedMd5: createHash('md5').update(bytes).digest('hex'),
          extraArgs: ['--dist', mutatedDist],
        });
        expect(res.status).toBe(1);
        expect(res.stderr).toContain('SRC/DIST CONTENT SPLIT');
        expect(res.stderr).toContain('-sc19-swapped');
      } finally {
        rmSync(env.dir, { recursive: true, force: true });
      }
    } finally {
      rmSync(mutatedDir, { recursive: true, force: true });
    }
  });

  it('reddens the byte-freeze when the workflow-pinned md5 does not match dist', () => {
    const res = withEnv({}, { expectedMd5: '0'.repeat(32) });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('md5');
    expect(res.stderr).toContain('workflow-pinned');
  });

  it('reddens TWO DERIVATIONS DIVERGE when the hub scanner relays a refusal', () => {
    const res = withEnv({ scannerExit: 1 });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('TWO DERIVATIONS DIVERGE');
    expect(res.stderr).toContain('stub hub scanner');
  });

  it('refuses a ZERO-tuple read instead of comparing vacuously', () => {
    const res = withEnv({ liveText: 'export const SERVER_ROUTE_MANIFEST = [] as const;\n' });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('ZERO tuples');
  });

  it('refuses an unreadable live file and an unknown flag', () => {
    const missingDir = mkdtempSync(join(tmpdir(), 'sc19-missing-'));
    try {
      const env = makeEnv({});
      try {
        const missing = runGate(env, { extraArgs: ['--live', join(missingDir, 'nope.ts')] });
        expect(missing.status).toBe(1);
        expect(missing.stderr).toContain('cannot read the freshly generated TS');
        const bogus = runGate(env, { extraArgs: ['--bogus-flag'] });
        expect(bogus.status).toBe(1);
        expect(bogus.stderr).toContain('unknown flag --bogus-flag');
      } finally {
        rmSync(env.dir, { recursive: true, force: true });
      }
    } finally {
      rmSync(missingDir, { recursive: true, force: true });
    }
  });
});
