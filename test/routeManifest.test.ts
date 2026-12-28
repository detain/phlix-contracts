/**
 * routeManifest.test — the S280 server route manifest export.
 *
 * Pinned here once, consumed everywhere: the TS artifact is derived from
 * phlix-server (see `scripts/generate-server-route-manifest.mjs`), and every
 * client gate asserts its request-issuing code against the JSON projection
 * (`dist/server-route-manifest.json`) vended from this repo. The client-side
 * MATCHING law (anchored regex, `{param}` spans exactly one segment — never
 * substring, never prefix) is no longer restated here: it ships as
 * `isServedRoute` from `src/routeManifest.ts`, exported through the bundle and
 * the `./routeManifest` subpath (LW-070), so every consumer shares ONE
 * definition instead of re-deriving it. This file is that definition's first
 * consumer, and the exports-hygiene describe proves clients can resolve the
 * predicate by package name.
 *
 * These tests restate facts INDEPENDENTLY of the generated file — the count,
 * the provenance sha, structural invariants, known-served and
 * known-UNSERED tuples — so a regeneration against the wrong ref (which moves
 * the TS source these assertions are pinned against) is a RED here, never a
 * silently agreed-upon change. The committed-artifact asserts below read the
 * WORKING-COPY bytes: locally that catches a hand-edit or a stale committed
 * JSON, but in CI `npm run build` heals the working copy first, so committed
 * freshness is enforced by the whole-tree CI step `git diff --exit-code --
 * dist/` (see the final describe for the full scope).
 *
 * @copyright 2026 Joe Huss <detain@interserver.net>
 * @license MIT
 */

import { describe, it, expect } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import {
  SERVER_ROUTE_MANIFEST,
  SERVER_ROUTE_MANIFEST_PROVENANCE,
  isServedRoute,
  type HttpMethod,
  type ServerRouteManifest,
} from '../src/routeManifest';

const VERBS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);

/** `[method, pathTemplate]` as the flat `"VERB /path"` key. */
function key(method: string, pathTemplate: string): string {
  return `${method} ${pathTemplate}`;
}

const KEYS = new Set(SERVER_ROUTE_MANIFEST.map(([m, p]) => key(m, p)));

/** The path column as a literal union — empty-widened only if `as const` teeth are gone. */
type RoutePathUnion = (typeof SERVER_ROUTE_MANIFEST)[number][1];

/** `true` while the table keeps its literal types; `never` if a widened `string` ever returns. */
type NotWidened = string extends RoutePathUnion ? never : true;

describe('SERVER_ROUTE_MANIFEST — derivation provenance', () => {
  it('is derived from phlix-server master 7c78e57a (regen #43 PROVENANCE-ONLY regen — server master moved 90b1dd4b→7c78e57a by two zero-tuple commits (S-server-devices-23 source-level posture pin + S-ui-admin-28 users-pagination: a query-parameter + response-schema amendment on the EXISTING GET /api/v1/admin/users, ZERO new route registrations); the SC19 gate ruled the 90b1dd4b stamp lag against tuple-identical content a non-gating ::warning:: ("the next CONTENT or provenance regen absorbs it"), and the orchestrator folded the register-banked duty into this scheduled provenance wave. Mirrors regen #39 (the stamp-only precedent): the 436-tuple payload is byte-ident, per-source 395 + 43 − shared 2 UNMOVED, and the cascade md5 rotates on the regen stamp alone, disclosed. Prior era (regen #42): the gate\'s second sweep conviction, member LiveTV series-rules rails x2, union 434→436; regen #41 the first (15 routes); regen #40 caught a one-route drift at the gate\'s own rehearsal)', () => {
    // Full sha, not a prefix: a prefix match against a different commit object
    // is exactly the self-adjusting drift this pin exists to catch.
    expect(SERVER_ROUTE_MANIFEST_PROVENANCE.serverSha).toBe(
      '7c78e57a4ffe3ac459ad3568df9fd718a20b2aab',
    );
  });

  it('is the union of the two server ROUTE_MANIFEST constants, deduped', () => {
    expect(SERVER_ROUTE_MANIFEST_PROVENANCE.sources).toEqual([
      {
        file: 'tests/Unit/Server/Core/ApplicationRouterWirePathGuardTest.php',
        count: 395,
      },
      {
        file: 'tests/Unit/Server/WebPortal/WebPortalRouterWirePathGuardTest.php',
        count: 43,
      },
    ]);
    expect(SERVER_ROUTE_MANIFEST_PROVENANCE.shared).toBe(2);
    expect(SERVER_ROUTE_MANIFEST.length).toBe(436);
    expect(SERVER_ROUTE_MANIFEST_PROVENANCE.total).toBe(SERVER_ROUTE_MANIFEST.length);
  });
});

describe('SERVER_ROUTE_MANIFEST — literal HttpMethod typing (CTR-9)', () => {
  it('tuples carry the HttpMethod literal union, not a widened string', () => {
    const m: HttpMethod = SERVER_ROUTE_MANIFEST[0][0];
    expect(VERBS.has(m)).toBe(true);
    // @ts-expect-error — an arbitrary string is not an HttpMethod
    const bad: HttpMethod = 'TRACE';
    expect(bad).toBe('TRACE');
  });

  it('is emitted UN-ANNOTATED so `as const` survives (phlix-contracts-005)', () => {
    // Compile-time teeth: a `ReadonlyArray<readonly [HttpMethod, string]> =`
    // annotation defeats the trailing `as const` and widens the path column to
    // `string`. If a regeneration ever brings the annotation back, this file's
    // own `tsc` pass goes RED — `string extends RoutePathUnion` becomes TRUE,
    // `NotWidened` collapses to `never`, and `true` is not assignable to it.
    // (test/** is in tsconfig, so `npm run typecheck` and `npm run build` both
    // execute this check.) Not a @ts-expect-error case: the error must surface
    // under the project tsconfig rather than be swallowed locally.
    const literalTableIntact: NotWidened = true;
    expect(literalTableIntact).toBe(true);
    // The widened view is DELIBERATE — it exists, but as a separate alias so
    // the const keeps its 436-member literal table.
    const view: ServerRouteManifest = SERVER_ROUTE_MANIFEST;
    expect(Array.isArray(view)).toBe(true);
  });

  it('generates the const without annotation plus the separate view alias', () => {
    const generated = readFileSync(
      resolve(__dirname, '..', 'src', 'routeManifest.generated.ts'),
      'utf8',
    );
    expect(generated).toContain('export const SERVER_ROUTE_MANIFEST = [');
    // The shape finding -005 repaired: the const declaration line carries no
    // type annotation (a `:` right after the name means the annotation is back).
    expect(generated).not.toMatch(/export const SERVER_ROUTE_MANIFEST:/);
    expect(generated).toContain(
      'export type ServerRouteManifest = ReadonlyArray<readonly [HttpMethod, string]>;',
    );
  });
});

describe('generate-server-route-manifest — boundary laws (S-contracts-04)', () => {
  const GENERATOR = resolve(__dirname, '..', 'scripts', 'generate-server-route-manifest.mjs');

  /** Materialize a scratch phlix-server tree with the given ROUTE_MANIFEST bodies. */
  function scratchServerTree(appEntries: string[], portalEntries: string[]): string {
    const dir = mkdtempSync(join(tmpdir(), 'phlix-ctr04-'));
    const sources: [string, string[]][] = [
      ['tests/Unit/Server/Core/ApplicationRouterWirePathGuardTest.php', appEntries],
      ['tests/Unit/Server/WebPortal/WebPortalRouterWirePathGuardTest.php', portalEntries],
    ];
    for (const [rel, entries] of sources) {
      const file = join(dir, rel);
      mkdirSync(join(file, '..'), { recursive: true });
      const body = entries.map((e) => `        '${e}',`).join('\n');
      writeFileSync(
        file,
        `<?php\n\nclass ScratchRoutes\n{\n    private const ROUTE_MANIFEST = [\n${body}\n    ];\n}\n`,
        'utf8',
      );
    }
    return dir;
  }

  function runGenerator(dir: string) {
    return spawnSync(
      process.execPath,
      [GENERATOR, dir, '--out', join(dir, 'out.ts'), '--server-sha', '0'.repeat(40)],
      { encoding: 'utf8' },
    );
  }

  it('rejects a route containing quote bytes — the emit-safe whitelist (phlix-contracts-020)', () => {
    // The generator interpolates `'${verb}', '${route}'` into TS source with no
    // escaping. A route carrying a single quote would break out of that
    // literal and forge emit-time content; the parse-time whitelist rejects
    // such routes at the boundary instead of trusting the structural guards to
    // coincidentally exclude them. PHP `\'` is captured by the entry regex as
    // literal backslash+quote, so this fixture lands in the route column.
    const dir = scratchServerTree(
      [`GET /api/v1/poison\\'s -> PoisonController::handle [AuthMiddleware]`],
      ['GET /ok -> OkController::handle [AuthMiddleware]'],
    );
    try {
      const result = runGenerator(dir);
      expect(result.status).not.toBe(0);
      expect(`${result.stderr}\n${result.stdout}`).toMatch(/outside the emit-safe whitelist/);
      expect(`${result.stderr}\n${result.stdout}`).toContain('/api/v1/poison');
      // Nothing is written when the boundary rejects — a partial emit would be
      // worse than a failed run.
      expect(existsSync(join(dir, 'out.ts'))).toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('emits when every route stays inside the whitelist (positive control)', () => {
    const dir = scratchServerTree(
      ['GET /ok -> OkController::handle [AuthMiddleware]'],
      ['POST /ok -> OkController::create [AuthMiddleware]'],
    );
    try {
      const result = runGenerator(dir);
      expect(result.status, `generator failed: ${result.stderr}`).toBe(0);
      expect(existsSync(join(dir, 'out.ts'))).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('dedupes each source BEFORE the shared subtraction (phlix-contracts-021)', () => {
    // The arithmetic must read: per-file DISTINCT counts − |A ∩ B| = union.
    // A raw entry count would bill an intra-file repeat as cross-router
    // sharing (the pre-fix formula reports shared 2 below); collapsing per
    // file first keeps `shared` honest, and the collapse is LOUD on stderr.
    const dir = scratchServerTree(
      [
        'GET /x -> A::a [M]',
        'GET /x -> A::a [M]', // intra-file duplicate
        'GET /y -> A::b [M]',
        'POST /z -> A::c [M]',
      ],
      ['GET /x -> B::a [M]', 'GET /w -> B::b [M]'],
    );
    try {
      const result = runGenerator(dir);
      expect(result.status, `generator failed: ${result.stderr}`).toBe(0);
      expect(result.stderr).toMatch(/collapsed 1 intra-file duplicate/);
      const emitted = readFileSync(join(dir, 'out.ts'), 'utf8');
      // App: 4 entries → 3 distinct (count billed at 3, not 4); Portal: 2.
      // Union: GET /x, GET /y, POST /z, GET /w = 4; shared = |A ∩ B| = 1
      // (only GET /x is registered by both routers).
      expect(emitted).toContain('{ file: ' + "'tests/Unit/Server/Core/ApplicationRouterWirePathGuardTest.php'" + ', count: 3 }');
      expect(emitted).toContain('shared: 1,');
      expect(emitted).toContain('total: 4,');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('SERVER_ROUTE_MANIFEST — structural invariants (parsed at the boundary)', () => {
  it('is non-vacuous: every tuple is [knownVerb, absolutePath] and the set is big', () => {
    expect(SERVER_ROUTE_MANIFEST.length).toBeGreaterThanOrEqual(300);
    for (const [method, route] of SERVER_ROUTE_MANIFEST) {
      expect(VERBS.has(method)).toBe(true);
      expect(route.startsWith('/')).toBe(true);
      expect(route).not.toContain('*');
      expect(route.endsWith('/')).toBe(false);
    }
  });

  it('has no duplicate tuples', () => {
    expect(KEYS.size).toBe(SERVER_ROUTE_MANIFEST.length);
  });

  it('is emitted in deterministic verb-major, then path order', () => {
    const sorted = [...SERVER_ROUTE_MANIFEST].sort((a, b) =>
      a[0] !== b[0] ? (a[0] < b[0] ? -1 : 1) : a[1] !== b[1] ? (a[1] < b[1] ? -1 : 1) : 0,
    );
    expect(SERVER_ROUTE_MANIFEST).toEqual(sorted);
  });

  it('has well-formed {param} placeholders', () => {
    for (const [, route] of SERVER_ROUTE_MANIFEST) {
      const stripped = route.replace(/\{[^{}]+\}/g, '');
      expect(stripped).not.toMatch(/[{}]/);
    }
  });
});

describe('SERVER_ROUTE_MANIFEST — known tuples (independent restatement)', () => {
  it('carries routes the estate expects served', () => {
    for (const k of [
      key('GET', '/api/v1/syncplay/groups'),
      key('POST', '/api/v1/syncplay/groups/{id}/leave'),
      key('POST', '/auth/identities/link/hub'),
      key('GET', '/api/v1/profiles'),
      key('POST', '/api/v1/profiles/{profileId}/switch'),
      key('POST', '/api/v1/auth/refresh'),
      key('POST', '/api/v1/auth/logout'),
      key('GET', '/api/v1/admin/livetv/channels/{id}/stream'),
      key('GET', '/health'),
    ]) {
      expect(KEYS.has(k)).toBe(true);
    }
  });

  it('does NOT carry the unserved URLs the S276/S279/S280 defect class produced', () => {
    // These are the exact URLs clients wrongly called. They must stay OUT of
    // the manifest: if one ever appears (a new server route named `rooms`, say),
    // a client still calling it would silently become legal — that day the
    // client fix must be re-checked, so this reds loudly rather than quietly.
    for (const k of [
      key('GET', '/api/v1/syncplay/rooms'),
      key('POST', '/api/v1/syncplay/rooms/{id}/join'),
      key('DELETE', '/api/v1/syncplay/rooms/{id}/leave'),
      key('GET', '/api/v1/syncplay/groups/{id}/members'),
      key('GET', '/api/v1/users/me/notifications'),
      key('PUT', '/api/v1/users/me/notifications'),
    ]) {
      expect(KEYS.has(k)).toBe(false);
    }
  });

  it('does NOT carry hub-addressed routes (a different registry — see s280ui partition)', () => {
    for (const k of [
      key('GET', '/api/v1/me/servers'),
      key('POST', '/api/v1/me/servers/{serverId}/relay-token'),
      key('GET', '/api/v1/me/invite-links'),
      key('GET', '/api/v1/me/mcp-tokens'),
    ]) {
      expect(KEYS.has(k)).toBe(false);
    }
  });
});

describe('isServedRoute — tuple-exact, never substring, never sibling-wildcard', () => {
  it('rejects the sibling-absorbing path a prefix matcher would accept', () => {
    expect(isServedRoute('GET', '/api/v1/media/item-1')).toBe(true);
    expect(isServedRoute('GET', '/api/v1/media/item-1/markers')).toBe(true);
    expect(isServedRoute('DELETE', '/api/v1/media/item-1/markers/m-1')).toBe(true);
    // `/media/{id}` (and every other registered template) MUST NOT absorb
    // unregistered DEEPER paths: `{param}` spans exactly ONE segment, so a
    // two-segment tail can only match a template that actually registers it.
    expect(isServedRoute('GET', '/api/v1/media/item-1/not-a-route')).toBe(false);
    expect(isServedRoute('GET', '/api/v1/media/item-1/markers/m-1/extra')).toBe(false);
    // right path, wrong method is not served
    expect(isServedRoute('PATCH', '/api/v1/media/item-1/markers/m-1')).toBe(false);
  });
});

describe('isServedRoute — method-keyed pre-grouping agrees with the full-table law (phlix-contracts-019)', () => {
  // S-contracts-26 replaced the per-call `.some()` over all 418 tuples with
  // a per-method pre-grouped lookup. That optimization is only lawful while
  // it answers EVERY question exactly as the full-table scan did, so this
  // describe carries its own oracle: the original law RESTATED FROM SCRATCH
  // — a `.some()` over the manifest with an independently built anchored
  // regex cache, sharing zero code with `src/routeManifest.ts`. The fast
  // path can only stay green by agreeing with the slow law it replaced on
  // every case; grouping that drops a tuple, miskeys a method, or widens a
  // template to prefix/substring semantics (the S276/S279 defect family)
  // diverges here, not in production.
  const ORACLE_ANCHORED = new Map<string, RegExp>();
  function oracleAnchored(pathTemplate: string): RegExp {
    let anchored = ORACLE_ANCHORED.get(pathTemplate);
    if (anchored === undefined) {
      anchored = new RegExp(
        `^${pathTemplate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{[^}]*\\\}/g, '[^/]+')}$`,
      );
      ORACLE_ANCHORED.set(pathTemplate, anchored);
    }
    return anchored;
  }
  function oracleIsServed(method: HttpMethod, concretePath: string): boolean {
    // The SERVER's law restated from scratch, sharing nothing with src's
    // `METHOD_EQUIVALENCE` map: Router.php answers a HEAD by re-running the
    // GET match with the body suppressed, so a HEAD probe is asked here as a
    // GET probe. OPTIONS is deliberately NOT folded in — CorsManager answers
    // preflight before routing, so no tuple serves it (phlix-contracts-002).
    const routed: HttpMethod = method === 'HEAD' ? 'GET' : method;
    return SERVER_ROUTE_MANIFEST.some(
      ([m, template]) => m === routed && oracleAnchored(template).test(concretePath),
    );
  }

  // The union restated independently of src: a method missing here loses its
  // sweep rows, so this list is a pin on the union's current shape as much
  // as a corpus builder (generated-file header owns the truth).
  const ALL_METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

  /**
   * Adversarial variants of a registered template — the shapes the absorption
   * defect family kept mis-serving. Expected values are never hardcoded:
   * the oracle answers, the module must match, so the pin stays honest even
   * where a variant genuinely IS served by some other tuple.
   */
  function variantsOf(template: string): string[] {
    const segments = template.split('/');
    const variants = [
      `${template}/NOT-A-ROUTE`,
      `${template}/deeper/still`,
      `${template}/`,
      `${template}//`,
      `${segments.slice(0, -1).join('/')}/SIBLING`,
    ];
    if (segments.length > 2) {
      variants.push(segments.slice(0, -1).join('/')); // strict prefix
    }
    return variants;
  }

  it('serves every registered tuple under its own method (grouping lost nothing)', () => {
    // Absolute law pin, not a comparison: a dropped tuple makes its own
    // (method, template) row false here while the positive sweep below would
    // still agree (both sides wrong in the same direction is exactly what a
    // differential alone cannot see — this row can).
    for (const [method, template] of SERVER_ROUTE_MANIFEST) {
      expect(isServedRoute(method, template), key(method, template)).toBe(true);
    }
  });

  it('matches the full-table oracle on every registered path under every method', () => {
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      for (const method of ALL_METHODS) {
        expect(isServedRoute(method, template)).toBe(oracleIsServed(method, template));
      }
    }
  });

  it('matches the oracle on adversarial variants of every template, under every method', () => {
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      for (const path of variantsOf(template)) {
        for (const method of ALL_METHODS) {
          expect(isServedRoute(method, path)).toBe(oracleIsServed(method, path));
        }
      }
    }
  });

  it('matches the oracle on degenerate path probes', () => {
    for (const method of ALL_METHODS) {
      for (const path of ['', '/', '//', '/api', '/api/', 'api/v1', '/health/', '?x=1', '/health?a=1']) {
        expect(isServedRoute(method, path)).toBe(oracleIsServed(method, path));
      }
    }
  });

  it('serves nothing under a method the manifest never registers (untyped-caller arm)', () => {
    // A JS consumer can hand the predicate any string. The grouped lookup
    // takes the undefined-group arm; the scan takes the never-equal arm;
    // both must answer false for every registered path — no throw, no
    // accidental match through a same-path group.
    const unregistered = 'TRACE' as unknown as HttpMethod;
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      expect(isServedRoute(unregistered, template)).toBe(false);
    }
  });
});

describe('isServedRoute — HEAD mirrors GET; OPTIONS is middleware-served, never manifest-served (phlix-contracts-002)', () => {
  // The server registers neither verb, so the table alone answers both
  // WRONG in opposite directions. Router.php's dispatch() falls through to
  // dispatchAsHead() from its no-group arm (:337-338) and its
  // no-pattern-matched arm (:365-366), so every GET path really is served
  // under HEAD; CorsManager::preflightResponse() (:169-181) answers an
  // allowlisted-origin OPTIONS with a 204 BEFORE routing, so OPTIONS is
  // answered out-of-band and never by a tuple. Clients existence-gate on
  // this predicate, which is why the difference has to be pinned here rather
  // than left to each consumer's paraphrase.
  const GET_TEMPLATES = new Set(
    SERVER_ROUTE_MANIFEST.filter(([m]) => m === 'GET').map(([, template]) => template),
  );

  it('registers neither HEAD nor OPTIONS — the equivalence is the only HEAD authority', () => {
    // Shape guard, not decoration: if a future regen ever emits HEAD tuples,
    // src's GET→HEAD arm stops being the sole reason HEAD answers true and a
    // double-served verb needs re-reading rather than both rules firing. The
    // committed manifest is contract-frozen byte-ident (a03f7dfd), so this
    // also proves the cure changed the MATCHING law and not the wire table.
    // Collected as strings because the table's own literal union already
    // excludes both verbs — `m === 'HEAD'` is a TS2367 here, which is the
    // compile-time face of the same fact asserted at runtime.
    const registered = new Set<string>(SERVER_ROUTE_MANIFEST.map(([m]) => m));
    expect([...registered].sort()).toEqual(['DELETE', 'GET', 'PATCH', 'POST', 'PUT']);
    expect(registered.has('HEAD')).toBe(false);
    expect(registered.has('OPTIONS')).toBe(false);
  });

  it('answers HEAD exactly as it answers GET on every registered path', () => {
    // The seat's differential pin, stated universally rather than per-verb so
    // a HEAD that leaks onto a POST-only path fails here, not in a client.
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      expect(isServedRoute('HEAD', template), template).toBe(isServedRoute('GET', template));
    }
  });

  it('serves every GET tuple under HEAD (the 404s this seat exists to kill)', () => {
    expect(GET_TEMPLATES.size).toBeGreaterThan(0);
    for (const template of GET_TEMPLATES) {
      expect(isServedRoute('HEAD', template), template).toBe(true);
    }
  });

  it('never answers HEAD true where GET answers false, across the whole probe corpus', () => {
    // The seat's "false HEADs only where GET is false" clause. Stated as an
    // implication over every path the predicate can be asked about, NOT as
    // "POST/PUT/PATCH/DELETE tuple paths are HEAD-false": that premise is
    // simply wrong on this manifest. `/api/v1/admin/plugins/install` is a POST
    // tuple, yet GET serves it too because the GET tuple
    // `/api/v1/admin/plugins/{id}` matches it as a concrete path — the same
    // trap the oracle describe warns about ("a variant genuinely IS served by
    // some other tuple"). So HEAD may legitimately be true on a path
    // registered under another verb; what it may never do is exceed GET.
    const corpus = new Set<string>([...GET_TEMPLATES]);
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      corpus.add(template);
      for (const variant of [`${template}/NOT-A-ROUTE`, `${template}/`, `${template}//`]) {
        corpus.add(variant);
      }
    }
    for (const path of ['', '/', '//', '/api', '/api/', 'api/v1', '/health/', '?x=1']) {
      corpus.add(path);
    }
    let headTrue = 0;
    let getTrue = 0;
    for (const path of corpus) {
      const get = isServedRoute('GET', path);
      const head = isServedRoute('HEAD', path);
      expect(head, path).toBe(get);
      if (get) {
        getTrue += 1;
      }
      if (head) {
        headTrue += 1;
      }
    }
    // Both arms must actually be exercised, or the equivalence is vacuous: a
    // corpus of nothing but unserved paths would pass a stub that always
    // returned false, and one that always returned true would pass too.
    expect(getTrue).toBeGreaterThan(0);
    expect(corpus.size - getTrue).toBeGreaterThan(0);
    expect(headTrue).toBe(getTrue);
  });

  it('keeps the absorbing shapes unserved under HEAD exactly as under GET', () => {
    // The equivalence must not smuggle back the S276/S279/S280 defect family:
    // `{param}` still spans one segment when HEAD arrives.
    for (const template of GET_TEMPLATES) {
      for (const path of [
        `${template}/NOT-A-ROUTE`,
        `${template}/deeper/still`,
        `${template}/`,
        `${template}//`,
      ]) {
        expect(isServedRoute('HEAD', path), path).toBe(isServedRoute('GET', path));
      }
    }
  });

  it('serves nothing under OPTIONS: preflight is CorsManager, not routing', () => {
    // The documented out-of-band arm. `isServedRoute('OPTIONS', …)` answers a
    // MANIFEST question and stays false for every path; whether the server
    // replies to the verb is decided by the origin allowlist upstream, which
    // this package must not pretend to model.
    for (const [, template] of SERVER_ROUTE_MANIFEST) {
      expect(isServedRoute('OPTIONS', template), template).toBe(false);
    }
    for (const path of ['', '/', '/api/v1/media/item-1', '/health']) {
      expect(isServedRoute('OPTIONS', path), path).toBe(false);
    }
  });
});

describe('isServedRoute — packaged surface (exports hygiene, LW-070)', () => {
  // The whole point of hoisting the predicate is that clients IMPORT it:
  // roku/mobile/console/windows used to re-implement the matching regex per
  // repo, and drift was invisible here. These two tests are the contract the
  // clients lean on — the subpath must be declared, its files committed, and
  // Node's own loader (not vitest's src aliasing) must resolve the predicate
  // by package name and reproduce the law.
  const pkgPath = resolve(__dirname, '..', 'package.json');

  it('publishes a ./routeManifest subpath whose entry files are committed', () => {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
      exports: Record<string, { types?: string; import?: string; require?: string }>;
    };
    const entry = pkg.exports['./routeManifest']!;
    expect(entry, 'package.json exports is missing the ./routeManifest subpath').toBeDefined();
    expect(entry.types).toBe('./dist/routeManifest.d.ts');
    expect(entry.import).toBe('./dist/phlix-contracts.js');
    expect(entry.require).toBe('./dist/phlix-contracts.umd.cjs');
    for (const rel of [entry.types, entry.import, entry.require]) {
      expect(rel && existsSync(resolve(__dirname, '..', rel)), `${rel} is not committed`).toBe(true);
    }
    const decl = readFileSync(resolve(__dirname, '..', String(entry.types)), 'utf8');
    expect(decl).toContain('isServedRoute');
  });

  it('resolves the predicate by package name through the real Node loader (ESM and CJS)', () => {
    // Law cases ride along with the resolution probe: existence without
    // semantics would let a stub ship green.
    const cases =
      '[typeof m.isServedRoute, ' +
      'm.isServedRoute("GET", "/api/v1/media/item-1"), ' +
      'm.isServedRoute("GET", "/api/v1/media/item-1/markers"), ' +
      'm.isServedRoute("GET", "/api/v1/media/item-1/not-a-route"), ' +
      'm.isServedRoute("PATCH", "/api/v1/media/item-1/markers/m-1")].join(",")';
    const opts = { cwd: resolve(__dirname, '..'), encoding: 'utf8' } as const;
    const esm = execFileSync(
      process.execPath,
      ['--input-type=module', '-e', `const m = await import("@phlix/contracts/routeManifest"); console.log(${cases});`],
      opts,
    ).trim();
    expect(esm).toBe('function,true,true,false,false');
    const cjs = execFileSync(
      process.execPath,
      ['-e', `const m = require("@phlix/contracts/routeManifest"); console.log(${cases});`],
      opts,
    ).trim();
    expect(cjs).toBe('function,true,true,false,false');
  });
});

describe('the committed dist/server-route-manifest.json artifact', () => {
  // Non-TypeScript consumers (phlix-roku-client; future PHP/other clients)
  // vendor this JSON verbatim. Like dist/mcp-scopes.json (S249) and
  // dist/error-codes.json it is COMMITTED, so it can go stale — someone
  // regenerates the TS artifact and skips `npm run build`. SCOPE OF THESE
  // TESTS: they read the WORKING-COPY bytes. Locally (no rebuild yet) that IS
  // the committed file, so the agreement and byte-freeze asserts below redden
  // a forgotten regen; but in CI `npm run build` heals the working copy before
  // the suite runs, so a stale COMMITTED artifact cannot be caught HERE. The
  // committed-freshness gate is the whole-tree CI step `git diff --exit-code
  // -- dist/` immediately after the build. What IS
  // caught in both modes: the JSON disagreeing with the TS manifest —
  // tuple-for-tuple, order-for-order, provenance-for-provenance — because the
  // build derives the JSON FROM that manifest, so a divergence means the
  // emit chain itself broke.
  const artifactPath = resolve(__dirname, '..', 'dist', 'server-route-manifest.json');
  const artifact = JSON.parse(readFileSync(artifactPath, 'utf8')) as {
    provenance: { serverSha: string; total: number; generatedAt: string };
    routes: [string, string][];
  };

  it('is non-vacuous', () => {
    expect(Array.isArray(artifact.routes)).toBe(true);
    expect(artifact.routes.length).toBeGreaterThanOrEqual(300);
    expect(artifact.provenance.serverSha).toMatch(/^[0-9a-f]{40}$/);
  });

  it('matches SERVER_ROUTE_MANIFEST exactly, in order', () => {
    expect(artifact.routes).toEqual(SERVER_ROUTE_MANIFEST.map(([m, p]) => [m, p]));
  });

  it('carries the same provenance as the TS artifact', () => {
    expect(artifact.provenance.serverSha).toBe(SERVER_ROUTE_MANIFEST_PROVENANCE.serverSha);
    expect(artifact.provenance.generatedAt).toBe(SERVER_ROUTE_MANIFEST_PROVENANCE.generatedAt);
    expect(artifact.provenance.total).toBe(SERVER_ROUTE_MANIFEST_PROVENANCE.total);
  });

  // cs#22 cascade figure of record: downstream consumers (ui/tizen/mobile/
  // roku/console/hub) vendor THIS JSON and key their currency pins on its md5.
  // Structural equality above cannot catch a formatting-only re-emit; this
  // byte-freeze can. Re-pin it in the same commit as an intentional re-vendor.
  // Regen #38 rotation: measured from the red at this commit (cd4673e1-era
  // bytes → 418-tuple payload @ server 413765b6).
  // Regen #39 rotation (S-contracts-04, generator-shape regen): PROVENANCE-ONLY
  // — serverSha 413765b6→262f01d3 + generatedAt 2026-11-24T20:49:36Z move; the
  // 418-tuple payload is byte-ident and `shared` UNMOVED at 11 (zero intra-file
  // duplicates on disk — the plan's 'dedupe moves shared' premise was verified
  // FALSE-to-disk; the -021 fix keeps the arithmetic honest for future input).
  // Measured from the red at this commit (c2111cd3-era bytes → 626e475b-era).
  // Regen #40 rotation (S-contracts-19, CONTENT regen): live master added
  // `GET /api/v1/admin/plugins/jobs/{id}` (Application 379→380; WebPortal 50 and
  // shared 11 UNMOVED), so the payload moves 418→419, serverSha
  // 262f01d3→8bd6a271 and generatedAt 2026-11-24T20:49:36Z→2026-12-03T21:48:27Z.
  // The drift was CAUGHT BY THE GATE THIS STEP ADDS (route-currency live
  // re-derivation) — the defect class working.
  // Measured from the red at this commit (626e475b-era bytes → 2b218a7d-era).
  // Regen #41 rotation (route-currency gate conviction, CONTENT regen): the
  // scheduled gate's first post-landing sweep caught master moving ahead by 15
  // routes with ZERO removals (member LiveTV rails ×7, people ×2, lyrics,
  // /readiness, auth password/reset ×2, playlists import/export ×2); re-homing
  // across the two guard tables moved Application 380→393, WebPortal 50→43 and
  // shared 11→2, union 419→434, serverSha 8bd6a271→2c161423.
  // Measured from the red at this commit (2b218a7d-era bytes → 7e8ab471-era).
  // Regen #42 rotation (route-currency gate conviction, CONTENT regen): the
  // scheduled sweep caught server master moving 2c161423→90b1dd4b ahead by 2
  // routes with ZERO removals — the member LiveTV series-rules rails
  // `GET /api/v1/livetv/series-rules` + `GET /api/v1/livetv/series-rules/{id}`;
  // Application grew 393→395 with WebPortal 43 and shared 2 UNMOVED,
  // union 434→436. The gate's second conviction: the defect class recurring
  // exactly as designed, caught by the sweep rather than a consumer.
  // Measured from the red at this commit (7e8ab471-era bytes → 8c1bc531-era).
  // Regen #43 rotation (S-ui-admin-28 follow-up, PROVENANCE-ONLY regen):
  // server master moved 90b1dd4b→7c78e57a on two zero-tuple commits (devices-23
  // source-pin + users-pagination — a query-parameter/response-schema amendment
  // on the EXISTING GET /api/v1/admin/users, zero registrations); the 436-tuple
  // payload re-derives byte-ident and the SC19 gate warned-but-did-not-gate the
  // stamp lag. Like regen #39, only serverSha + generatedAt move, so the bytes —
  // and this figure — rotate on the regen stamp alone; disclosed.
  // Measured from the red at this commit (8c1bc531-era bytes → a03f7dfd-era).
  const CS22_MANIFEST_MD5 = 'a03f7dfdf87cfa76df8a147ae8274d07';

  it('is byte-frozen at the cs#22 cascade md5', () => {
    const bytes = createHash('md5').update(readFileSync(artifactPath)).digest('hex');
    expect(bytes).toBe(CS22_MANIFEST_MD5);
  });

  // cs#47 merge-ritual survival token — code-resident by design (one const in
  // this file, one in the hub parity test; zero hits in any .md).
  // Regen #35 deliberately does NOT rotate it: the token is a PAIR with the
  // hub-side const and marks the wave in which consumers re-vendored together.
  // A contracts-only regen leaves the vendored downstream bytes untouched, so
  // the pair advances only in a coordinated re-vendor leg (cs#47 precedent).
  // Teeth (estate review LW-012, 2026-11-07): the old shape-only asserts were
  // tautological — a locally-defined literal can never disagree with itself,
  // and the paired hub-side const was verified by nothing here. The pin now
  // cross-checks the PAIR: it reads the hub parity test and requires the two
  // consts to be the same 19-char token. Availability follows the same rule
  // as scripts/check-error-cites.mjs (PHLIX_CONTRACTS_HUB_REPO, default
  // ../phlix-hub): estate/dev trees check for real; public CI, which cannot
  // see the private sibling, reports the case SKIPPED — never silently green.
  const CS47_RITUAL_TOKEN = 'CS47CURRENCYPINX9X2';
  const CS47_HUB_PARTNER = resolve(
    __dirname, '..',
    process.env.PHLIX_CONTRACTS_HUB_REPO ?? '../phlix-hub',
    'tests/Unit/Http/Controllers/S280ContractsRouteManifestParityTest.php',
  );

  it.skipIf(!existsSync(CS47_HUB_PARTNER))(
    'pins the cs#47 token as the exact pair of the hub-side const (needs co-located hub)',
    () => {
      expect(CS47_RITUAL_TOKEN).toHaveLength(19);
      expect(CS47_RITUAL_TOKEN).toMatch(/^[A-Z0-9]+$/);
      const hub = readFileSync(CS47_HUB_PARTNER, 'utf8');
      const m = hub.match(/CS47_RITUAL_TOKEN\s*=\s*'([A-Z0-9]+)'/);
      expect(m, `no CS47_RITUAL_TOKEN const in ${CS47_HUB_PARTNER} — pair broken`).not.toBeNull();
      expect(m?.[1]).toBe(CS47_RITUAL_TOKEN);
    },
  );
});

describe('the dist/server-route-manifest.json export subpath (real-loader probe)', () => {
  // phlix-contracts-030: LW-070 taught Node to resolve the `./routeManifest`
  // predicate by package name, but the JSON subpath this file's clients
  // vendor (phlix-roku-client et al.) was declared in package.json without an
  // equivalent probe — a renamed or removed `./dist/server-route-manifest.json`
  // export key would have passed CI while breaking every consumer import.
  // Same two-law shape as the LW-070 describe above: declared + committed,
  // then resolved by package name through Node's OWN loader (not vitest's src
  // aliasing), with law cases — one served tuple, one permanently-unserved
  // tuple — riding along so a stub cannot ship green.
  const exportKey = './dist/server-route-manifest.json';

  it(`publishes a ${exportKey} export whose file is committed`, () => {
    const pkg = JSON.parse(readFileSync(resolve(__dirname, '..', 'package.json'), 'utf8')) as {
      exports: Record<string, unknown>;
    };
    const entry = pkg.exports[exportKey];
    expect(entry, `package.json exports is missing the ${exportKey} subpath`).toBeDefined();
    expect(entry).toBe(exportKey);
    expect(existsSync(resolve(__dirname, '..', String(entry))), `${String(entry)} is not committed`).toBe(true);
  });

  it('resolves by package name through the real Node loader (ESM and CJS)', () => {
    const cases =
      '[Array.isArray(m.routes), m.routes.length >= 300, ' +
      'm.routes.some(r => r[0] === "GET" && r[1] === "/api/v1/syncplay/groups"), ' +
      'm.routes.some(r => r[0] === "GET" && r[1] === "/api/v1/syncplay/rooms")].join(",")';
    const opts = { cwd: resolve(__dirname, '..'), encoding: 'utf8' } as const;
    const esm = execFileSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        `const m = (await import("@phlix/contracts/dist/server-route-manifest.json", { with: { type: "json" } })).default; console.log(${cases});`,
      ],
      opts,
    ).trim();
    expect(esm).toBe('true,true,true,false');
    const cjs = execFileSync(
      process.execPath,
      ['-e', `const m = require("@phlix/contracts/dist/server-route-manifest.json"); console.log(${cases});`],
      opts,
    ).trim();
    expect(cjs).toBe('true,true,true,false');
  });
});
