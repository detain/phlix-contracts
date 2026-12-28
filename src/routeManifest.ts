/**
 * routeManifest — the server route manifest plus the client-side match law.
 *
 * S280 machinery: `src/routeManifest.generated.ts` (generated, never
 * hand-edited) holds the authoritative `[method, pathTemplate]` tuples
 * derived from phlix-server. This module is the hand-written companion that
 * makes the MATCHING semantics importable. Before LW-070 the rule existed
 * only as a helper inside `test/routeManifest.test.ts` — a test file is not a
 * consumable surface, so every client (roku, mobile, console, windows)
 * re-implemented the matcher per repo and drift between paraphrases was
 * invisible to this repo: the exact failure class the manifest machinery
 * exists to kill. Clients now import ONE definition:
 *
 *   import { isServedRoute } from '@phlix/contracts';
 *   import { isServedRoute } from '@phlix/contracts/routeManifest';
 *
 * Exported surface: the generated tuples and provenance (re-exported
 * unchanged), the widened `ServerRouteManifest` view type, and
 * `isServedRoute` below. Routing only — a listed tuple never means the caller
 * is PERMITTED; see the generated file's header.
 *
 * Two verbs the server answers WITHOUT registering a tuple, so the predicate
 * carries their law rather than the table (phlix-contracts-002). `HEAD` is
 * genuinely served: `Router::dispatch()` falls back to the GET match and
 * suppresses the body, so `isServedRoute('HEAD', path)` mirrors GET — the
 * `METHOD_EQUIVALENCE` const below holds that law with its server-side
 * coordinates. `OPTIONS` is NOT served by routing at all: `CorsManager::
 * preflightResponse()` answers an allowlisted-origin preflight with a 204
 * BEFORE dispatch, so OPTIONS is middleware-served and never manifest-served.
 * The two therefore read differently: a `HEAD` `false` means the path is not
 * served, while an `OPTIONS` `false` is the correct manifest answer and says
 * nothing about whether the server replies to the verb.
 *
 * @copyright 2026 Joe Huss <detain@interserver.net>
 * @license MIT
 */

import { SERVER_ROUTE_MANIFEST, type HttpMethod } from './routeManifest.generated.js';

export type { HttpMethod, ServerRouteManifest } from './routeManifest.generated.js';
export {
  SERVER_ROUTE_MANIFEST,
  SERVER_ROUTE_MANIFEST_PROVENANCE,
} from './routeManifest.generated.js';

/**
 * Compiled-template cache: the manifest is immutable, so each `{param}`
 * template is escaped and compiled once on first use, never per call.
 */
const ANCHORED = new Map<string, RegExp>();

function anchoredTemplate(pathTemplate: string): RegExp {
  let anchored = ANCHORED.get(pathTemplate);
  if (anchored === undefined) {
    anchored = new RegExp(
      `^${pathTemplate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{[^}]*\\\}/g, '[^/]+')}$`,
    );
    ANCHORED.set(pathTemplate, anchored);
  }
  return anchored;
}

/**
 * Method-keyed pre-grouping (phlix-contracts-019): a lookup scans ONE
 * method's templates, never the whole `SERVER_ROUTE_MANIFEST`. Eager at module
 * scope — the manifest is immutable, so one pass over
 * `SERVER_ROUTE_MANIFEST.length` tuples per process replaces a full-table scan
 * per call, with no lazy-init state inside the predicate. Grouping narrows
 * WHICH templates a lookup tests; HOW a template is tested stays entirely
 * behind the `ANCHORED` memo above (regex build still happens at most once per
 * template, per process). Counts are stated relative to the array on purpose:
 * a frozen tuple count in this comment is the stale-magic-number class this
 * file's own LW-070 story warns about, and the table moves on every regen.
 *
 * `sideEffects: false` in `package.json` is earned by exactly this shape: both
 * module-scope constructions mutate only module-local `Map`s and never an
 * export binding, so an unused export drops the whole graph safely.
 */
const ROUTES_BY_METHOD = new Map<HttpMethod, string[]>();
for (const [method, template] of SERVER_ROUTE_MANIFEST) {
  const group = ROUTES_BY_METHOD.get(method);
  if (group === undefined) {
    ROUTES_BY_METHOD.set(method, [template]);
  } else {
    group.push(template);
  }
}

/**
 * Verbs the server serves through a mechanism the tuple table cannot record,
 * stated as the method whose group they share (phlix-contracts-002).
 *
 * `HEAD` is the only entry, and it is a genuine "served", not a courtesy:
 * phlix-server registers ZERO HEAD tuples, yet `src/Server/Http/Router.php`
 * answers HEAD for every GET path — `dispatch()` falls through to
 * `dispatchAsHead()` from BOTH the no-group arm (:337-338) and the
 * no-pattern-matched arm (:365-366), re-running the GET match with the body
 * suppressed per RFC 7231. Read straight from the table, HEAD was `false` for
 * all 238 GET tuples while GET was `true`: an existence-gate that told
 * clients a route their HEAD request would reach did not exist.
 *
 * `OPTIONS` is deliberately ABSENT rather than mapped. `CorsManager::
 * preflightResponse()` (:169-181) answers an allowlisted-origin preflight
 * with a 204 BEFORE routing, so OPTIONS is middleware-served and has no
 * manifest group to share; pointing it at GET would invent tuples the server
 * never registers and let the predicate claim routing serves a verb it does
 * not. Its `false` is the honest manifest answer.
 */
const METHOD_EQUIVALENCE = new Map<HttpMethod, HttpMethod>([['HEAD', 'GET']]);

/**
 * The client-side matching law: `concretePath` is served by the manifest
 * under `method` ONLY by a tuple-exact match — anchored, `{param}` spans
 * exactly one path segment, never a substring, never a prefix. This is what
 * makes `GET /api/v1/media/{id}` unable to absorb
 * `GET /api/v1/media/{id}/not-a-route` (sibling-wildcard absorption: the
 * S276/S279/S280 defect family this package exists to prevent).
 *
 * A `method` the manifest never registers — an empty group, or a value
 * outside `HttpMethod` arriving from an untyped caller — serves nothing and
 * returns false, except where `METHOD_EQUIVALENCE` resolves it to a verb that
 * does (HEAD→GET, the one arm that reads the server's dispatch law rather
 * than its tuple list). Every other answer is the one the pre-grouping-free
 * scan gave; the exhaustive differential pin in `test/routeManifest.test.ts`
 * is what keeps the grouping and the equivalence from ever changing it.
 */
export function isServedRoute(method: HttpMethod, concretePath: string): boolean {
  const templates = ROUTES_BY_METHOD.get(METHOD_EQUIVALENCE.get(method) ?? method);
  if (templates === undefined) {
    return false;
  }
  return templates.some((template) => anchoredTemplate(template).test(concretePath));
}
