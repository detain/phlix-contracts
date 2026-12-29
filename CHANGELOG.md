# Changelog
<!-- markdownlint-disable MD024 -->

All notable changes to `@phlix/contracts` are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **⚠ Tag-order note — `v0.3.13` and `v0.4.1` are the same commit.** Both tags
> point at `8b355ce`. `v0.3.13` was published first (2026-08-04) but numbers
> *below* `v0.4.0` (published 2026-08-02), whose entire content it contains, so
> the same commit was re-published unchanged as `v0.4.1` (2026-08-05). Both tags
> are live on the remote and **must not be deleted, moved or re-pointed** — the
> clients pin this package by git tag (`github:detain/phlix-contracts#<tag>`),
> so retagging breaks their installs and lockfiles. The sections below are
> ordered by **publication date**, which is why the version numbers are not
> monotonic between `0.4.1` and `0.4.0`. Details in the `0.3.13` section below.

## [Unreleased]

- **Disclosed (shipped source maps, contracts-024 /
  phlix-contracts::S-ctr-021)** — docs-only; no `dist/` byte moves, no trio
  md5 change. `vite.config.ts` sets `build.sourcemap: true`, so
  `dist/phlix-contracts.js.map` and `dist/phlix-contracts.cjs.map` ride in
  every tagged tarball beside the bundles they map. Owner ruling 2026-12-29
  (steer n31): the DISCLOSE route, not an env gate — this package's sources
  are already public on the detain estate, so the maps disclose nothing
  `src/` does not, while gating emission would move shipped payload, force
  a release cut with build determinism re-proved, and collide with
  S-ctr-013/-014 on `vite.config.ts`. The README artifact list now states
  the maps ship and why.

## [0.5.10] - 2026-12-28

Release cut (phlix-contracts::S-ctr-018) over the `v0.5.9` base: absorbs the
whole untagged delta — 20 `dist/` files, +800/−668 vs `v0.5.9`, across the 27
commits since that cut. The wave is the S-ctr set: the fabricated DB-mirror
deletion (S-ctr-001), the GET→HEAD matcher (S-ctr-002), the five open-string
union narrowings (S-ctr-003), the `pickDefaultAudio` subtag fix (S-ctr-004),
the `pickDisplayRating` type guard (S-ctr-005), the tracked wire-parity rules
doc (S-ctr-006), the scheduled golden-vector + webhook-schema currency legs
(S-ctr-007), the mechanical-coupling guards (S-ctr-009), the hard-fail cites
leg (S-ctr-010), the tag-bound figure pass (S-ctr-011), the consumer-truth
README wave (S-ctr-012), the CJS artifact rename (S-ctr-013), the `.opencode/`
ignore (S-ctr-015), the runtime key pins (S-ctr-016), the verb-set
single-sourcing (S-ctr-017), the dep-wave CI/action-pin and dist re-publish
legs, and the 73-cite re-anchor cure (S-ctr-020) whose red baseline held this
row until today.

- ⚠ **Numbered as a patch, but BREAKING for typed consumers** — the deleted
  `AudioTrack.ts`/`SubtitleTrack.ts` pair and the five
  open-string→closed-union narrowings. The number understates it, per this
  repo's own 0.3.12 precedent wording and the CONTRIBUTING "Type-level break
  callout" law. Consumers pin by git tag, so both are inert until a pin is
  deliberately bumped; a consumer that re-pins and imports the deleted
  interfaces, or that had exhaustively switched on the old string fields,
  fails `tsc` — that red type-check is the gate doing its job. The dated
  `v0.6.0` breaking window is NOT opened by this cut: neither
  `SyncPlayRoom` nor `WEBHOOK_EVENT.MEDIA_ADDED` is removed here, and both
  clocks stay no earlier than 2027-03-31.
- Registry trio at the cut, byte-identical through it (frozen since `v0.5.5`,
  zero new wire codes): `dist/error-codes.json` `5d1783a7` (205 codes, held),
  `dist/mcp-scopes.json` `8c92c070` (held),
  `dist/server-route-manifest.json` `a03f7dfd` (436 tuples @ server
  `7c78e57a4` — regen #43, provenance-only; the bytes this tag ships).
- Bundles at the tag: `dist/phlix-contracts.js` 44,358 B,
  `dist/phlix-contracts.cjs` 40,612 B. `v0.5.9` shipped the ES bundle at
  43,363 B; the 995 B delta is the post-tag runtime-bearing regens named
  above, not route-table movement (436 tuples held). Whole-dist aggregate md5
  (`find dist -type f | sort | xargs md5sum | md5sum`): `56fda474` (`v0.5.9`)
  -> `aadc3de6` (`v0.5.10`).
- Gates at the cut: `npm run lint` 0, `npm run typecheck` 0,
  `npm run verify:cites` 0 (ok 424 / problems 0 at hub `db54d323` / server
  `a58e8ef2`, the tips the `src/errors.ts` COORDINATE CURRENCY stamp names),
  `npm run test:run` 23 files / 353 tests green. `npm run build` re-emits
  `dist/` byte-identically — the committed tree is fresh before and after this
  release commit (`git status --porcelain` empty post-build), which is why the
  trio md5s cannot drift across the bump.
- Consumer duty at re-pin, deliberately NOT taken by this commit: the five
  direct npm pinners move to `#v0.5.10` and the server/hub vendored
  route-manifest copies and error-code tag stamps re-echo in
  phlix-contracts::S-ctr-019 and phlix-contracts::S-ctr-020.

- **Added (scheduled golden-vector + webhook-schema currency, contracts-009 /
  contracts-029 / phlix-contracts::S-ctr-007)** — gate-only CI change; no
  fixture, script or src byte moves. The `route-currency.yml` workflow gains
  a third job, `golden-vectors`, on the same schedule/dispatch triggers (push
  CI topology unchanged — the cites job and every pin above it stand):
  a weekly leg re-runs the four `scripts/dump-server-*.php` against latest
  phlix-server master (throwaway `mysql:8.0` service for the three
  scratch-DB legs; server deps installed for their autoload) and
  byte-compares each fresh dump, written only to `$RUNNER_TEMP`, against the
  committed fixture; plus a leg that clones phlix-shared master and
  `cmp`s `test/fixtures/webhook-events.json` against the live
  `schemas/webhook-events.json` — closing contracts-029's missing upstream
  half. Posture is the WARN ladder: drift and authority refusals print
  `::warning::` naming the rotation duty (fixture + `AUTHORITY_SHA` +
  `SCHEMA_MD5` + the parity suite, together, in one human PR) and the step
  exits 0 — the rotate-in-the-same-commit law is structurally beyond CI, so
  this job never writes a fixture; a dead sibling clone still fails LOUD
  (`exit 1`, "nothing was compared"). The guarded dumpers' own authority
  refusals are the report for the three sha-pinned fixtures; the unguarded
  track leg re-emits at master and the `cmp` convicts renames byte-for-byte.
  `test/routeCurrencyWiring.test.ts` pins the new job statically (pair
  integrity script↔fixture verified against on-disk files, RUNNER_TEMP-only
  writes, warn posture, MySQL env, the webhook `cmp`, and the push-suite
  `SCHEMA_MD5` == fixture-bytes keystone) so the wiring can never rot
  silently; no PHP/MySQL/network is needed in push CI for the pins.

- **Fixed (consumer truth, contracts-003/-011/-016/-017 /
  phlix-contracts::S-ctr-012)** — documentation pass, no wire bytes. README's
  opening SSOT claim is scoped to what it has always been true about — the
  **wire SSOT + parity oracle** — and states plainly that client *type
  adoption* is partial, naming ui's local media/hub graphs as the known
  non-adopter (the ui `media-item.ts` migration and the ui HubShare/HubServer
  adopt-or-delete pair are phlix-ui lanes, not this repo's). A new README
  `### Consumer status` table labels every `src/` module
  `consumed: <repos>` | `parity-only` | `unadopted`, each row carrying the
  2026-12-27 direct-import grep evidence (`from '@phlix/contracts'` sweep over
  all five pinners' `src/`+`test(s)/` trees, `node_modules` and build output
  excluded); the export table's `AudioTrack.ts`/`SubtitleTrack.ts` row — a
  phantom since S-ctr-001 deleted the pair — is gone and the barrel count
  reads 23. `src/errors.ts` `isErrorCode` re-voices its adoption narrative to
  disk truth: the "ui re-implements the set privately; ui adopts at the next
  tag" warning is closed — ui imports `ERROR_CODES`
  (`phlix-ui/src/i18n/errors.ts:61`) and derives its lookup from it, leaving
  only the thin local wrapper `isRegisteredErrorCode()`; the predicate itself
  still has no estate importer. The two `@deprecated` aliases get dated
  removal clocks per the CONTRIBUTING.md consumer-target law: `SyncPlayRoom`
  and `WEBHOOK_EVENT.MEDIA_ADDED` both target the `v0.6.0` breaking window,
  no earlier than 2027-03-31, each recorded zero-estate-importer so the clock
  can be honoured without a consumer cascade. Comment/docblock-only source
  edits: the trio is byte-frozen and re-echoed unchanged (`error-codes.json`
  `5d1783a7`, `mcp-scopes.json` `8c92c070`, `server-route-manifest.json`
  `a03f7dfd`); `dist/SyncPlay.d.ts`, `dist/errors.d.ts` and `dist/events.d.ts`
  move because tsc preserves the re-written JSDoc in the declaration emit, and
  both bundle maps move with their `sourcesContent` — regenerated in this same
  commit per the freshness-gate law, the bundles themselves unmoved.

- 🟠 **Changed** — five open-string wire fields are narrowed to their closed
  unions (contracts-010 / phlix-contracts::S-ctr-003). Type-level narrowing is
  consumer-visible breaking under the `src/errors.ts` union-growth law, so each
  field is disclosed below with the server evidence that fixes its membership.
  No runtime code changed — these are `type`-position edits and the three
  constant objects added alongside them are additive exports.
  - `MediaStream.stream_type: string` → `MediaStreamType` (`'video' | 'audio' |
    'subtitle'`). Server evidence: the `media_streams.stream_type` column is
    `ENUM('video','audio','subtitle')` (`migrations/001_initial_schema.sql:62`)
    and no later migration widens it; the scanner filters every other
    `codec_type` out before INSERT (`src/Media/Library/MediaScanner.php:2677-
    2679` — "data/attachment streams have no playable track") and the subtitle
    fetcher writes `'subtitle'` (`src/Media/Subtitles/SubtitleFetchService.php:
    362`). New `MEDIA_STREAM_TYPES` const carries the same set.
  - `MediaItemAddedEvent.type: string` → `MediaType` (the 13-member union).
    Server evidence: both dispatch sites pass the persisted row's type
    (`src/Media/Library/MediaScanner.php:3815`,
    `src/Media/Music/MusicLibraryScanner.php:4001`) and the
    `media_items.type` ENUM those rows are written against is exactly the 13
    members (`001_initial_schema.sql:45`, widened by `011_music_library.sql:18`
    and `034_media_items_type_audiobook.sql:41`). The PHP constructor docblock's
    `image` is a scanner-side label that never reaches the wire (server#527), so
    it is not a member here either.
  - `ServerInfoDto.status: string` → `ServerStatus` (`online | offline |
    claiming | disabled`). Server evidence: the hub `servers.status` column is
    `ENUM('online','offline','claiming','disabled')`
    (`phlix-hub/migrations/002_servers.sql:18`) — the four
    `ServerInfoDto::STATUS_*` members verbatim. (The PHP `fromPayload()` calls
    STATUS_* "conventions, not gates"; the column is the gate.)
  - `JwtClaims.type: string` → `JwtType` (`access | refresh`). Server evidence:
    `phlix-shared/src/Auth/JwtClaims.php:92-93` declares only `TYPE_ACCESS` /
    `TYPE_REFRESH`, and every mint in both servers passes one of them
    (`phlix-server/src/Auth/JwtHandler.php:299,337`;
    `phlix-hub/src/Auth/JwtHandler.php:291,323`).
  - `TranscodeStartResponse.status` → `TranscodeJobStatus` and
    `TranscodeStatusResponse.status` → `TranscodeStatusReadout` (that union plus
    the documented `'not_found'` arm). Server evidence: the `transcode_jobs`
    column is `ENUM('queued','running','completed','failed','cancelled')`
    (`migrations/001_initial_schema.sql:120`), mirrored by
    `TranscodeManager::STATUS_*` (`src/Media/Transcoding/TranscodeManager.php:
    717-721`). The two shapes are deliberately NOT the same type:
    `getJobReadiness()` returns `status: 'not_found'` for a missing job row
    (`:5652-5661`) — a 200 readout, not an error envelope — while
    `ensureHlsJob()` always answers with a live or freshly created row, so the
    START shape never carries it. PHP's `STATUS_PENDING = 'pending'` is NOT a
    member of either union: `'pending'` is unrepresentable in the column ENUM
    and nothing reads or writes it (the class keeps the constant for external
    API stability only, per its own SH-022 table). New `TRANSCODE_JOB_STATUS`
    const carries the five enum members.
  - Consumers: a variable of type `string` can no longer be assigned to these
    fields, and an exhaustive `switch` on them now sees the closed set. Reading
    them is unchanged. The registry, the route manifest, the MCP-scope trio and
    the owner-frozen JSON artifacts are untouched.
  - Justified keeps, deliberately NOT narrowed (the seat names them):
    `Library.type` stays open (it mirrors the separate `libraries.type` ENUM, a
    different vocabulary from `MediaType`), and the `Name | (string & {})`
    autocomplete idiom is intentional, not debt.
  - Known pre-existing red, untouched and out of this step's Files: the same
    dev-host-only `test/checkErrorCites.test.ts` stamped-totals leg recorded
    below (`ok=351 problems=73`). This step narrows type positions; it neither
    causes nor cures the cite drift.

- 🟠 **Changed** — the CJS artifact is renamed to tell the truth about its
  format: `dist/phlix-contracts.umd.cjs` (+ `.map`) →
  `dist/phlix-contracts.cjs` (+ `.map`) (contracts-021 /
  phlix-contracts::S-ctr-013). The bundle was never UMD — `build.lib.formats`
  emits `['es', 'cjs']`, so vite writes a plain CommonJS file and the only
  global-ish token in it is the `name` field of the lib config, which is inert
  for a `cjs` output. The `.umd.cjs` suffix therefore claimed a
  global/AMD-capable artifact that no consumer could ever load as one, and
  Node's own `require` condition does not care about the suffix. The rename is
  a **public-surface** change: `package.json` `main` and both `exports`
  `require` targets (`.` and `./routeManifest`) now name
  `./dist/phlix-contracts.cjs`, `vite.config.ts` `fileName` emits it, and the
  in-repo pin in `test/routeManifest.test.ts` was rotated with it so the
  exports-map test cannot go green on a stale filename.
  - Consumers: nothing to do. Nobody imports the literal filename — an estate
    grep for `phlix-contracts\.umd` (excluding this repo, `node_modules` and
    `reviews/`) finds only stale prose in `phlix-docs/docs/old/` and a
    `.caliber` cache artifact, no importer — and every CJS consumer reaches the
    file through `main`/`exports`, which moved in the same commit. A hidden
    consumer that hard-codes the old path breaks loudly at resolution rather
    than silently. The `import` condition, the `.d.ts` files and the
    owner-frozen JSON trio are byte-untouched.
  - Known pre-existing red, untouched and out of this step's Files: the same
    dev-host-only `test/checkErrorCites.test.ts` stamped-totals leg recorded
    above. This step renames build output and its pins; it neither causes nor
    cures the cite drift.

- 🟠 **Changed** — `isServedRoute` now mirrors the server's GET→HEAD dispatch
  fallback, and OPTIONS is documented as middleware-served (contracts-002 /
  phlix-contracts::S-ctr-002). The predicate consults a `METHOD_EQUIVALENCE`
  lookup before reading a method's group, so `isServedRoute('HEAD', path)`
  returns exactly what GET returns. Before this, a `HEAD` probe fell into the
  never-registered-method arm and answered `false` for all 238 GET tuples while
  the server genuinely serves each of them: `Router::dispatch()` falls through
  to `dispatchAsHead()` from both its no-group arm
  (`src/Server/Http/Router.php:337-338`) and its no-pattern-matched arm
  (`:365-366`). Clients existence-gate on this predicate, so every one of them
  was told a reachable route did not exist.
  - `OPTIONS` is deliberately NOT folded in. `CorsManager::preflightResponse()`
    (`src/Server/Http/Middleware/CorsManager.php:169-181`) answers an
    allowlisted-origin preflight with a 204 BEFORE routing, so OPTIONS is
    middleware-served and never manifest-served; mapping it onto GET would
    invent tuples the server does not register. Its `false` stays the honest
    manifest answer and the module docblock now says so.
  - Tests: the pre-grouping oracle in `test/routeManifest.test.ts` restates the
    server's law independently (HEAD asked as GET), so the existing
    `ALL_METHODS` sweep pins the fallback instead of contradicting it. Six new
    rows cover the seat's differential pin, the HEAD/OPTIONS-absent shape guard
    and the absorbing shapes under HEAD. One expectation was corrected while
    writing them: a path registered only under POST can still be GET-served by
    another tuple's `{param}`, so "HEAD false on non-GET tuples" is a false
    premise — the pin is stated as "HEAD never exceeds GET".
  - NOTE-contract kept: `dist/server-route-manifest.json` is byte-ident
    (`a03f7dfd`, 436 tuples, zero HEAD/OPTIONS) — the cure is in the
    hand-written companion only, no new wire codes, and consumers need no code
    change. Regenerated `dist/` in the same commit carries the widened
    predicate in both bundles, their maps and `routeManifest.d.ts`.
  - Known pre-existing red, untouched and out of this step's Files: the
    dev-host-only `test/checkErrorCites.test.ts` stamped-totals leg reports 73
    DRIFT lines because the sibling hub/srv checkouts on this host have moved
    past the `src/errors.ts` cite stamps. That leg self-skips without the
    checkouts (CI is unaffected), it is the banked S-contracts-19 / WAVE-3
    cite duty first recorded in `e7df2894`, and `src/errors.ts` is locked by
    S-ctr-012 — so it is not this row's to cure.

- 🔴 **BREAKING** — `removed`: the fabricated DB-mirror pair `AudioTrack.ts` /
  `SubtitleTrack.ts` is deleted outright, taking the exported
  `StreamAudioTrack` / `StreamSubtitleTrack` interfaces and their
  `index.ts` re-exports with it (contracts-001 / phlix-contracts::S-ctr-001).
  These types claimed to mirror the server's `media_streams` rows, but the
  columns never matched the real schema (`language VARCHAR(10)`, no forced
  column) and the pair had ZERO importers estate-wide — the only module
  referring to them was `index.ts` itself. The playback-info WIRE pair in
  `playback.ts` (`AudioTrack`/`SubtitleTrack`, S404 authority ruling) is
  untouched and remains the single correct way to type track data.
  - Break-on-upgrade: consumers pin by git tag, so this is inert until the
    pin is deliberately bumped; a client that re-pins and imports
    `StreamAudioTrack`/`StreamSubtitleTrack` from `@phlix/contracts` fails
    `tsc` with a missing-export error. If any lane objects, the documented
    fallback is to re-derive the fields column-by-column against the real
    schema with a key-list const + `WireKeysExact` tie + fixture test, like
    the `playback.ts` pair.
  - `dist/` regen in the same commit: `dist/AudioTrack.d.ts` and
    `dist/SubtitleTrack.d.ts` removed, `dist/index.d.ts` re-exports dropped;
    both bundles and the maps are byte-identical (the pair was type-only, so
    it never entered the runtime graph) and the frozen trio is unmoved
    (error-codes `5d1783a7`, mcp-scopes `8c92c070`, route-manifest
    `a03f7dfd`). Residue deliberately left outside this step's Files:
    `README.md:147` still lists the pair in the module table (locked by
    S-ctr-012, whose prereq this row now satisfies), and the historical
    S404 prose in `src/Audio.ts` / `src/playback.ts` comments names the
    deleted mirrors as the vocabulary they were retyped away from.

- **Cite currency (dep-wave closeout, 2026-12-16)**: re-verified every
  `src/errors.ts` source coordinate against the wave-final consumer tips
  hub `cc1dc9d` and server `735dba9b` — `npm run verify:cites` reports
  ok=424 problems=0 with ZERO re-anchors: the PLATE-wave set held intact
  through the hub psalm-absorb/vite-regen and server
  logger-routing/S120/action-seat eras. The companion server-source oracle
  `test/mediaShapeParity.test.ts` measured genuine drift: its
  web-portal router legs rotated 790/807/819 to 705/722/734 (uniform
  ~85-line lift from the dep-wave server src churn; controller legs held
  within the ±5 window; authority stamp re-voiced, pre-existence proven
  by a clean-base probe at `795efc64`). The header stamp re-voiced to
  the current-tips-only posture; the 2026-12-11 era ledger it retired
  is recorded here: SyncPlay carrier trio at srv 2087, 2157 and 2211
  with the queue-cap gate at 1396, hub enrollment expiry arms at
  DeregisterHandler 99 and RenewHandler 100, Alexa map rows in the 248
  to 261 block with reject sites across the 357 to 922 region,
  claim-code arms at 416 and 425. The frozen trio is unmoved
  (error-codes `5d1783a7`, mcp-scopes `8c92c070`, route-manifest
  `a03f7dfd`); `dist/errors.d.ts` and both source maps rebuilt in the
  same commit (freshness-gate law).

- **Cite currency (PLATE row 6, 2026-12-11)**: re-anchored every drifted
  `src/errors.ts` source coordinate against hub `b06ee5c8` and server
  `dd2ed3dff` — `npm run verify:cites` now reports ok=424 problems=0 (from
  264 drift problems at wave start, all measured against the working
  trees). Coordinate-free honest docblocks replace vanished emit surfaces:
  the hub `tls.acme_not_implemented` 501 (removed with the unrouted
  refresh-cert path) and the server plugin `install.failed` /
  `update.failed` / `update.no_source` trio (202 queued-job wave); the
  folded-into-404 ownership codes (`server.not_owned`, `not_server_owner`,
  `not_share_owner`, `not_request_owner`) each keep one live word-site
  coordinate; the SyncPlay fallback trio re-anchors to 2157, 2087 and
  2211. The frozen trio is unmoved (error-codes `5d1783a7`, mcp-scopes
  `8c92c070`, route-manifest `8c1bc531`); `dist/errors.d.ts` and both
  source maps rebuilt in the same commit (freshness-gate law); the
  tripwire stamp rotates 435 of 211 to 424 of 207 cited comments.

## [0.5.9] - 2026-11-25

Release cut (S-contracts-10) over the v0.5.8 base: absorbs the full untagged
`dist/` delta — 23 files, +1028/−343 vs `v0.5.8`, spanning the 30 content
commits since that cut (the stage-1 program wave S-contracts-01..-09 and
-11..-18 plus -25/-26, the ROK-S23 `MediaItemUserData` child-list fields, the
eslint-10/vite-8 dev-dependency refresh, and the errors.ts
coordinate-currency re-anchor waves).

- **Consumer notes at re-pin**: the shipped `dist/*.d.ts` tree now carries
  NodeNext-safe `./x.js` specifiers (S-contracts-01); `SERVER_ROUTE_MANIFEST`
  is the literal `[HttpMethod, string]` tuple table again, with the widened
  readonly-array view shipping as the separate `ServerRouteManifest` alias
  (S-contracts-04); `MediaItem` gained additive optional members and
  `MediaItemSummary`/`MediaItemDetail` joined the surface (S-contracts-02);
  `isErrorCode` ships as a runtime boundary guard (S-contracts-03);
  `SyncPlayGroup.playback_state` is vocabulary-bound with a deliberate string
  fallback (S-contracts-13). The `ErrorCode` union did NOT grow (no TS2741
  cohort); no new wire codes.
- Registry trio at the cut: `dist/error-codes.json` 5d1783a7 (205 codes, held),
  `dist/mcp-scopes.json` 8c92c070 (held), `dist/server-route-manifest.json`
  c2111cd3 -> 626e475b (418 tuples @ server 262f01d3 — regen #39 rotates the
  provenance stamp only; the tuple set is unchanged).
- Whole-dist aggregate md5 (`find dist -type f | sort | xargs md5sum | md5sum`):
  0ed5804a (v0.5.8) -> 56fda474.
- Gates at cut: eslint/tsc/nodecheck 0; vitest serial 20 files / 302 tests,
  100% statements/branches/functions/lines; build deterministic — committed
  `dist/` byte-fresh before and after this release commit (diff + porcelain
  gate green). Consumers re-pin at `#v0.5.9`; hub/ui/tizen/windows manifest and
  era-pin rotation legs ride their own plan steps.

### Added

- `WEBHOOK_EVENT` gained the three account-lifecycle members `USER_LOGIN`
  (`user.login`), `USER_LOGOUT` (`user.logout`) and `USER_CREATED`
  (`user.created`) — S-contracts-08 / phlix-contracts-011. The phlix-shared
  wire-truth schema (`schemas/webhook-events.json`, 9cc4083e) widened to the
  full 10-event vocabulary in the same program, so this mirror now equals the
  schema plus the documented `MEDIA_ADDED` legacy alias only; the server's
  `WebhookEventCatalog` and the admin SPA picker already carried these names
  (the schema was the laggard, hence the previously-verified 8-keys shape
  here). Additive, non-breaking: existing keys, values and the
  `WebhookEventType` derivation are unchanged; a narrowing decision on
  `MEDIA_ADDED` stays reserved for a tag wave. `test/constants.test.ts` gains
  the three membership value asserts (the exhaustive key-set/length pins are
  S-contracts-07's). Regenerated `dist/`: `events.d.ts` and both bundles +
  maps move; the frozen trio (`error-codes.json` `5d1783a7…`, route manifest
  `c2111cd3…`, `mcp-scopes.json` `8c92c070…`) is byte-ident.

- Media-family wire-parity gate + `MediaItem` scope split — S-contracts-02 /
  phlix-contracts-002 [High], phlix-contracts-010 [Medium].
  `test/mediaShapeParity.test.ts` is the media family's first parity gate: unlike
  the fixture-photograph gates (playback/syncplay/track), it is a LIVE SOURCE
  oracle — it reads the server's `MediaItemShaper.php` and both controller hosts
  at run time (`PHLIX_CONTRACTS_SRV_REPO`, default `../phlix-server`) and pins
  shape()'s 27-key return array and shapeDetail()'s addition order
  key-for-key, line-anchor-for-line-anchor (±5 drift window), so a server-side
  rename/insert/reorder reddens the suite (measured at phlix-server
  `262f01d3…`; the private sibling is invisible to public CI, where the source
  legs report SKIPPED by name — never silently green — while the TS-side legs
  run everywhere). The scope split answers -010: `MediaItemSummary` mirrors the
  list shape as 27 REQUIRED members (the server always emits all of them),
  `MediaItemDetail extends MediaItemSummary` adds the 13 enrichment keys
  (`streams, cast, crew, tags, production_companies, studio,
  backdrop_url_large, theme_audio_url, trailer_url, trailer_key, trailer_site,
  logo_url, external_ids`) plus the admin-gated `files: MediaFileEntry[]`, the
  signed-URL `stream_url` and per-request `user_data` legs as typed optionals.
  The flat `MediaItem` was NOT narrowed or renamed — it gains the ten
  under-declared members (`library_id, backdrop_url, backdrop_srcset, air_date,
  artist, album` list-side; `tags, external_ids, theme_audio_url,
  backdrop_url_large` detail-side; + `files`) as optionals, a purely ADDITIVE
  change: existing consumers compile unchanged; any future rename/removal of a
  member would be a compile break for the four pinned clients, so per the
  union-growth law in `src/errors.ts` the next tag carrying a member-shape
  narrowing must be recorded as a major. Ordered key-list consts +
  `WireKeysExact` ties + `*_KEY_TIES` rosters now cover the whole un-gated
  family (the nine types -002 named): media.ts (15 ties), hub.ts (5),
  Chapter.ts (7), Marker.ts (3, incl. the `MARKER_TYPES`-derived `MarkerType`
  vocabulary — type-identical to the old literal union), Collection.ts (2),
  Recommendation.ts (2), SimilarItem.ts (1); `test/wireKeys.test.ts`'s
  consumer roster grew 3 to 10 accordingly (it is scan-equality-pinned, so the
  growth is mandatory, not cosmetic). Regenerated `dist/`: the ten touched
  files' `.d.ts`/`.js` mirrors and both bundles + maps move; the frozen trio
  (`error-codes.json` `5d1783a7…`, `server-route-manifest.json` `626e475b…`,
  `mcp-scopes.json` `8c92c070…`) is byte-ident.

### Changed

- Package-internal type strictness raised — S-contracts-05 /
  phlix-contracts-006 [Medium], -025 [Low]. `tsconfig.json` now enables
  `noUncheckedIndexedAccess`: every indexed read (`arr[i]`, `.split(…)[0]`,
  record lookup) types as `T | undefined` until the site proves otherwise —
  in a contracts package whose entire job is honest typing, an unguarded
  index read pretending to be defined was the gap to close. Re-measured
  from red at this base: 52 errors (1 src / 51 test; the plan-time reviewer
  figure of 48 predates the pinning tests S-contracts-07/-16 added after
  it). All resolved: `src/Audio.ts` guards `pickDefaultAudio`'s subtag
  extraction with a non-null assertion (`String.prototype.split` always
  returns at least one segment — a language invariant asserted, not a
  runtime arm added: the emitted JS stays byte-identical), and the test
  sites assert into fixtures whose membership they themselves pin. The two
  shape-parity suites model their rail sets as closed vocabularies instead
  (`Record<VectorRail, Rail>` keyed by a literal union + `as const` name
  loops): named-rail lookups become total, a rail-name typo is now
  compile-red, and the runtime membership loops still prove the shipped
  fixtures carry every rail. `tsconfig.build.json` retires its
  unused-locals/unused-parameters `false` overrides (-025): `src/` passes
  both arms under the root config already, so the divergence silently
  tolerated dead code on the build path only. Zero shipped-surface change:
  no `.d.ts` or bundle bytes move, the frozen trio is byte-ident
  (`error-codes.json` `5d1783a7…`, `server-route-manifest.json`
  `626e475b…`, `mcp-scopes.json` `8c92c070…`); the two bundle source maps
  move their embedded `Audio.ts` text/mappings only.

- `scripts/generate-server-route-manifest.mjs` generator hardening —
  S-contracts-04 / phlix-contracts-005 [Medium], -020 [Low], -021 [Low].
  (a) The emitted `SERVER_ROUTE_MANIFEST` const is now UN-ANNOTATED: the old
  `ReadonlyArray<readonly [HttpMethod, string]> =` annotation defeated the
  trailing `as const` and widened every path to `string`; the widened
  readonly-array view ships instead as the separate `ServerRouteManifest`
  alias (re-exported through `src/routeManifest.ts` and the package root),
  and `test/routeManifest.test.ts` gains compile-time + structural teeth
  against the annotation returning. (b) `parseTuple` now rejects any route
  character outside the emit-safe whitelist `[A-Za-z0-9{}/_.-]` at the
  boundary — routes are interpolated verbatim into single-quoted TS literals,
  and the previous structural guards excluded quote/backslash bytes only by
  coincidence. (c) Each source file's provenance `count` is its DISTINCT
  tuple set, so `shared = sum(distinct) − union` is honestly `|A ∩ B|`; an
  intra-file repeat collapses loudly (`console.warn`) instead of being billed
  as cross-router sharing. Regen #39 against phlix-server `262f01d3`: both
  server `ROUTE_MANIFEST` files moved bytes since `413765b6` but the
  extracted 418-tuple set is UNCHANGED and carries zero intra-file
  duplicates — sources 379/50 and shared 11 all hold; the rotation is
  provenance-stamp only. `dist/server-route-manifest.json` md5
  `c2111cd3…` → `626e475b…` (re-vendored downstream at the next tag; the
  cs#47 pair token stays unrotated — this is a contracts-only regen);
  `error-codes.json` `5d1783a7…` and `mcp-scopes.json` `8c92c070…` are
  byte-ident. vitest 18 files / 228 tests green (+5 new).

- All 35 relative `./x` specifiers across the eight src modules that carry
  them (`index.ts`, `library.ts`, `SyncPlay.ts`, `routeManifest.ts`,
  `StreamSession.ts`, `Audio.ts`, `Chapter.ts`, `playback.ts`) now read
  `./x.js` (S-contracts-01 / phlix-contracts-001 [High]). tsc mirrors
  specifiers verbatim into the emitted declarations, so the shipped
  `dist/*.d.ts` tree previously carried extensionless ESM-relative paths:
  legal only under bundler-mode resolution, hard-rejected by a consumer at
  `moduleResolution: NodeNext` (reviewer-measured TS2834/TS2307 class), and —
  worse — with the common `skipLibCheck: true` a silent loss of every named
  export (TS2305). `src/internal/wireKeys.ts` carried none (verified). The
  dev tsconfig stays `moduleResolution: bundler` (that is the estate
  consumers' actual mode); the class is now policed by a new CI job:
  `nodecheck` typechecks the scratch strict consumer
  (`scripts/consumer-nodecheck/`: `probe.ts` + its own NodeNext
  `tsconfig.json`, `skipLibCheck: false`) against the committed `dist/` via
  bare-name `exports`-map self-reference, root entry and the
  `./routeManifest` subpath both probed. Gate teeth measured: the fixture
  produces 38 errors (25 TS2834 / 3 TS2307 / 10 TS2305) against the
  pre-fix declaration tree and zero after the sweep. `test/wireKeys.test.ts`
  rotates its `THE_IMPORT` literal to the `.js` form (src and dist mirrors
  share it); `.claude/rules/coverage-ci.md` documents the new job.
  Regenerated `dist/`: the eight declaration mirrors and both bundle
  source-maps move; both bundle files are byte-ident (specifiers are inlined
  away by the bundler) and the frozen trio (`error-codes.json` `5d1783a7…`,
  route manifest `c2111cd3…`, `mcp-scopes.json` `8c92c070…`) is byte-ident.
  Shipped d.ts bytes change → rides the next tag (per plan, with
  S-contracts-10); today's four bundler-mode estate consumers are unaffected.

- Stale-gate prose pass (phlix-contracts-038 / S-contracts-18): the CI
  freshness gate was folded from three per-JSON `git diff --exit-code --
  dist/<file>.json` steps into the whole-tree `git diff --exit-code -- dist/`
  (plus the porcelain assertion), but seven docstrings still cited the retired
  per-file commands verbatim — `test/errors.test.ts`, `test/routeManifest.test.ts`
  (header and the committed-artifact describe), `test/mcp.test.ts`, and the
  three `scripts/emit-*.mjs` headers. All now name the whole-tree step (the
  `src/errors.ts` idiom); the enforcement they describe was always true
  (whole-tree subsumes per-file), so this is prose-currency only. The rules
  files move with it: `wire-parity-gates.md` cites the actual 418 tuples (with
  `provenance.total` named as the live authority) and its emitted-registries
  law gains `dist/error-codes.json` / `scripts/emit-error-codes.mjs`;
  `coverage-ci.md` likewise carries the error-codes emitter and its test.
  Docstrings and rule prose only — zero source/behavior change, `dist/`
  untouched (frozen trio byte-ident), suite green unchanged.

- `SyncPlayGroup.playback_state` is no longer a bare `string` (phlix-contracts-024): it is now
  `SyncPlayPlaybackState = SyncPlayPlaybackStateName | (string & {})`, where
  `SyncPlayPlaybackStateName` spells out the four states the server's `GroupState::STATE_*`
  constants emit (`playing`, `paused`, `buffering`, `stopped`). The named arms give editors and
  switches the vocabulary; the `(string & {})` arm is kept deliberately because
  `GroupState::updatePlayback()` stores the string it is handed without validation, so an unseen
  server string stays assignable and the full-group-state docblock's openness note remains truthful
  forward-compatibility, not a hole. Additive type surface (two exported aliases), zero new wire
  codes, and the `SYNC_PLAY_GROUP_KEYS` list is untouched, so the S415 golden-vector tie holds.
  `test/syncPlayShapeParity.test.ts` gains compile-time pins (`Exact`/`assertExact`, the
  `test/music.test.ts` idiom) tying the field to the alias and the alias to its union+fallback
  shape, an exhaustive `switch` over the named arms, and a runtime assertion that every
  `playback_state` in the captured server vectors is a named arm. Type-only change: the frozen
  artifacts (`error-codes.json` `5d1783a7…`, route manifest `c2111cd3…`, `mcp-scopes.json`
  `8c92c070…`) and both bundle bytes are byte-ident; only `dist/SyncPlay.d.ts` and the source
  maps move, absorbed by the next tag cut.

- Attribution unified to one identity narrative across the package (CTR-33 / phlix-contracts-033):
  `package.json` `author` and the `LICENSE` copyright line now read
  `Joe Huss <detain@interserver.net>`, matching the canonical `@copyright`
  header every `src/` file already carries (estate-wide convention shared with
  server/hub). Cosmetic/legal-clarity only — no source bytes moved, `dist/`
  unchanged.
- Dev-dependency upgrade: eslint 9 -> 10.15 (+ @eslint/js 10), @types/node 26, vite 8.3.8, vitest/coverage-v8 5.1, typescript-eslint 8.72.2. TypeScript stays on 6.0.x because typescript-eslint 8 supports only `<6.1.0` (TS 7 unsupported). `dist/` is byte-identical; GitHub Actions were already at latest majors. `npm audit` still reports only the single upstream minimatch advisory (no fix available; more dependents listed under eslint 10).
- README/docs pass (phlix-contracts-018/-022/-034/-035, S-contracts-25): (a) the
  positioning bullets and the `SyncPlay.ts` modules-table row now state that the
  SyncPlay WebSocket frame/message types ship from `detain/phlix-syncplay` — the
  split `src/errors.ts:17-18` already recorded — so a consumer wiring WS lands in
  the right repo; (b) a new "Golden vectors" subsection maps the four
  `test/fixtures/*.json` captures to their parity suites and key-list consts and
  gives the consumer-side run-your-client-against-them recipe (previously each
  client re-derived it); (c) every COOKIE-DESIGN.md cite named by the finding
  (README x4, `src/headers.ts` file docblock + `X_PHLIX_DEVICE_TYPE` docblock)
  gained the doc's resolvable location — the estate workspace root
  (`../COOKIE-DESIGN.md`), complementing the CTR-14/20 pass that said "not
  vendored" but gave no path; this step's fix-forward landed the sixth cite and
  located the adjacent `DeviceType` docblock the same way, one consistent
  posture per file; (d) the `./routeManifest` subpath
  note records that it resolves to the full package bundle (38,653 B at this
  writing), tree-shaken by bundlers but paid in full by unbundled Node/CJS and
  Metro consumers, cross-referencing the CTR-16 watch item. Comment/doc-only: no
  wire, type or error-code change; the shipped `dist/headers.d.ts` and the source
  maps regenerate with the docblock reflow; the frozen registry md5s
  (5d1783a7/c2111cd3/8c92c070) hold.

### Added

- Runtime `isErrorCode(value: unknown): value is ErrorCode` predicate exported from
  `src/errors.ts` (phlix-contracts-004): the `ErrorCode` union erases at runtime, so every
  wire boundary (fetch `catch`, SyncPlay frame `error_code`/`code`, webhook payload) needs a
  membership oracle, and consumers had begun hand-rolling drifting copies (verified: phlix-ui
  `src/i18n/errors.ts` re-implements `REGISTERED_ERROR_CODES` + `isRegisteredErrorCode()`).
  Membership derives from `ERROR_CODES` itself, so the guard can never disagree with the
  emitted `dist/error-codes.json`. Additive type-level change — the registry content is
  untouched, so the frozen artifact md5 (`5d1783a7…`, 205 codes) holds; only the bundle and
  `errors.d.ts` bytes move, absorbed by the next tag cut. ui adoption is a separate
  follow-on lane once that tag ships.
- `MediaItemUserData` gains optional `watched`, `position_ticks`, `duration_ticks`,
  `progress_percent` for the add-only per-row `user_data` block on
  `GET /api/v1/media?parentId=` child lists (ROK-S23 / ROK-24; server 553e56f).

## [0.5.8] - 2026-11-12

Release cut (CTR-S14) over the v0.5.7 base: bundles the CTR-S3/S6/S11 content
below and the CTR-S13 registry check (`auth.invalid_credentials` already
registered; no registry change).

- **Type-breaking for callers passing arbitrary `string`s** (CTR-S6/CTR-9):
  `SERVER_ROUTE_MANIFEST` / `isServedRoute` literal `HttpMethod` typing. Consumers
  (ui/tizen/windows) must run vue-tsc/tsc on re-pin. The `ErrorCode` union did
  NOT grow (no TS2741 cohort).
- Registry trio at the cut: `dist/error-codes.json` 5d1783a7 (205 codes, held),
  `dist/mcp-scopes.json` 8c92c070 (held), `dist/server-route-manifest.json`
  90b79e35 -> c2111cd3 (418 tuples @ server 413765b6, the regen #38 entry below).
- Whole-dist aggregate md5 (`find dist -type f | sort | xargs md5sum | md5sum`):
  a6e453d6 (v0.5.7) -> 0ed5804a3731baeba990a26bd2a7f0af.
- Gates at cut: eslint/tsc 0, vitest serial 18 files / 213 tests at 100% coverage,
  build clean-tree deterministic. `verify:cites` reports 10 DRIFT rows against
  the moved hub/server heads (sibling-repo line drift, not contracts content).

### Changed — routeManifest literal-type restoration (CTR-9) — 2026-11-12

- `SERVER_ROUTE_MANIFEST` is now typed `ReadonlyArray<readonly [HttpMethod, string]>`
  (was widened to `[string, string]`), and `isServedRoute` takes
  `method: HttpMethod`. New exported `HttpMethod` union
  (`'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS'`) is
  derived from the generator's pinned verb set. **Type-breaking for callers
  passing arbitrary `string`s** — to be cut at the next version bump; consumers
  (ui/tizen/windows) must run vue-tsc/tsc against it before the tag ships.
  `dist/server-route-manifest.json` bytes are unchanged.

### Docs — COOKIE-DESIGN.md citation locations + headers.ts wording (CTR-14/CTR-20) — 2026-11-12

- `COOKIE-DESIGN.md` is cited by `README.md`, `src/auth.ts` and `src/headers.ts`
  but lives only at the estate workspace root, not in this package; those
  citations now say so (vendoring a §2.1 excerpt is an owner-gated alternative,
  not done). `src/headers.ts` "bearer custody bearer" tautology reworded to
  "CLASS DEVICE on bearer custody". Comment/doc-only: no wire, type or
  error-code change. The released-era line in the 0.5.x entry citing the doc is
  verbatim history and is left as written.

### Notes — CTR-16 watch item: `./routeManifest` subpath layout (no action; docs only) — 2026-11-12

- **Watch, do not re-litigate:** the `./routeManifest` subpath's
  `import`/`require` conditions deliberately resolve to the root bundles
  (`dist/phlix-contracts.js` / `dist/phlix-contracts.umd.cjs`) with only
  `types` subpath-specific (`dist/routeManifest.d.ts`), because
  `vite.config.ts` builds ONE lib entry; reviewer verdict "no action required"
  — revisit only if the build moves to per-entry chunks, at which point the
  subpath re-points to its own chunk and the `test/routeManifest.test.ts`
  exports-hygiene pins rotate in the same commit.

### Changed — route-manifest regen #38: CONTENT 416→418 tuples at server `413765b6` — 2026-11-10

- **Trigger: phlix-server master gained routes.** Server w38 L1 CP-029 / D-1a
  commit `413765b6` adds `GET /api/v1/auth/sessions` and
  `DELETE /api/v1/auth/sessions/{id}` (session-family revocation) to the
  Application guard table (377→379); the WebPortal table is untouched (50),
  the shared overlap holds at 11, and the union grows 416→418 `[method, path]`
  tuples. Regenerated with `scripts/generate-server-route-manifest.mjs` from a
  clean `phlix-server` checkout at exactly `413765b6` (tree verified clean,
  HEAD == origin/master by ls-remote before and after the read). The empirical
  tuple diff vs the `5c78f6a4`-era snapshot is EXACTLY those two added tuples,
  zero removals.
- **This regen was UNBLOCKING, not opportunistic:** phlix-hub's S492
  `Server Route Snapshot Currency` job diffs the hub's boot-derived vendored
  snapshot against live server routes on every hub CI run, and the CP-029 hub
  twin landed the same session endpoints — the hub-side lockstep re-vendor
  (vendored contracts export + regenerated boot snapshot + rotated `S332`
  source-sha pin) rides the hub commit of the same era, per the regen #37
  precedent.
- **Rotated from measured red in this commit:** `CS22_MANIFEST_MD5`
  `cd4673e1…` → `c2111cd3…` (the byte-freeze leg failed first on the new
  418-tuple bytes; the value is the md5 of exactly what the committed dist
  artifact hashes to), the derived-from sha pin `5c78f6a4…` → `413765b6…`, the
  union counts (377→379, 416→418) and the regen-staircase test name. The
  cs#47 survival token is deliberately NOT rotated (regen #35/#37 law: a
  contracts-side-only change leaves downstream vendored bytes untouched; the
  paired const advances only in a coordinated re-vendor leg — the hub side
  carries its own copy forward unchanged).
- **Frozen trio held:** `dist/error-codes.json` md5 `5d1783a7…` and
  `dist/mcp-scopes.json` md5 `8c92c070…` byte-ident before/after (zero code or
  scope change; the zero-new-wire-codes law rode the server twin and holds
  here too — the manifest is routing, never permission). Vitest 18 files /
  210 tests green serial; `tsc --noEmit` + full build deterministic; the dist
  bundle/d.ts churn is the embedded manifest projection only.
- **Tag posture:** the master-side currency rides the NEXT contracts wave;
  pinned consumers stay on the `v0.5.7`-era export until then (paired-wave
  law) — the hub sync vendors from master bytes exactly as regen #37 did.

### Fixed — w36 L1-R2: 13 cites that passed the proximity tripwire without being emit sites re-anchored with executed emit-proof (comment currency only; zero wire change) — 2026-11-10

- **Trigger (independent review of the CP-025 sweep below, verdict
  PATCH-FIRST):** twelve coordinates passed the ±3 token-proximity tripwire
  while NOT being the emit sites the prose names — stale `:1278` (auth-guard
  line) and `:707`/`:799`/`:1919` (comment prose, password-guard region,
  create-gate emit) survives inside the SyncPlay module header, the
  syncplay-domain docblock and the twins table, plus a `SERVER_NOT_FOUND`
  range cite (`ServerController.php:238-243`) landing on the mapError
  docblock/signature instead of the arm. One further coord (hub
  `Application.php:271 (+3)`, `rate_limited`) was a minor imprecision inside
  the same family. The per-comment token pool made all of these vacuously
  green in the big prose blocks.
- **Cure (emit-true proof per coord, executed greps at server `b96e9a8f` /
  hub `e27be256` clone pins):** queue-cap `:1278` → `:1347` (`$this->sendError(`
  statement head, literal `syncplay.queue_limit_exceeded` at `:1349`; matches
  the corrected siblings); group-count cap `:707` → `:733`
  (`'error_code' => 'syncplay.group_limit_reached',`); join-carrier fallback
  `:1919` → `:2004` (`$errorCode = $result['error_code'] ??
  'syncplay.join_failed';` — five instances incl the twins table);
  group-not-found `:799` → `:837` (single-line `return [...]` carrying
  `'syncplay.group_not_found'`); hub SERVER_NOT_FOUND arm
  `:238-243` → `:252-256` (the actual `'SERVER_NOT_FOUND' => (new
  Response())->error(` arm); hub `rate_limited` `:271 (+3)` → `:279` (the 429
  `->json([... 'code' => 'rate_limited'])` emit). Full verbatim-line proof
  table: `.reviews/2026-11-10/FIX-contracts-w36L1-round2.md`.
- **Forward correction (verbatim-history rule — new entry, the text above is
  untouched):** the CP-025 entry's claim that its sweep re-anchored
  "EVERY coordinate to disk-opened emit sites" and its anchor-alive sweep
  "all anchors survived; no symbol had to be re-pointed" are retracted for
  these 13: exit 0 at ±3 was in part maintained BY the stale coords, the
  tool's own header warning ("a token can coincidentally reappear near a
  stale coord") having been allowed to govern. The register
  `.reviews/2026-11-10/FIX-contracts-w36L1.md` carries the matching errata
  appended below its Counts line.
- **Convention kept:** the 42 further cites that hold only at ±2/±3 were
  independently audited as statement-head spans of the same multi-line emit
  (or named-helper prose regions) — legitimate, left in place, and recorded
  as such. Making the tripwire bind each cite to its own entry token instead
  of the whole-comment pool is a tool-hardening card, deliberately not taken
  here (the sweep script is untouched).
- **Comment-only proven:** every changed `src/errors.ts` diff line is a
  comment line (awk class assert); rebuild moved exactly `dist/errors.d.ts`
  and the two source maps — VLQ `mappings` byte-identical pre/post, sources
  list identical (14), only the `../src/errors.ts` `sourcesContent` entry
  re-emitted (compared equal to disk); bundles `dist/phlix-contracts.js` and
  `.umd.cjs` cmp-identical; the owner-frozen trio `5d1783a7…` / `8c92c070…` /
  `cd4673e1…` byte-held. No version bump, no tag created or moved.
- **Gates at this commit:** lint exit 0; vitest serial `--no-file-parallelism`
  18 files, 209 passed, 1 skipped — exact at parent and tip (zero movement);
  `verify:cites` re-run exit 0 at hub `e27be256` / server `b96e9a8f` (ok 435,
  problems 0) — proximity figure PLUS the executed per-coord emit greps above
  are the joint standard this entry claims, never the exit code alone.

### Fixed — CP-025: verify:cites re-anchor sweep at final tips (comment currency only; zero wire change) — 2026-11-10

- **Baseline (measured at this lane's run, never carried):** `npm run
  verify:cites` against hub `e27be256` / server `b96e9a8f` reported ok 267 with
  168 problems — every one a DRIFT of the 435-cite set (no MISS/FILE/ORPHAN),
  the accumulated line churn of the hub and server cookie/CSRF/WS-carrier
  chains since the 11-09 re-anchor. The tripwire now exits 0 at those tips
  (ok 435, problems 0), restored re-anchoring every coordinate to disk-opened
  emit sites via per-file diff-line maps from the previously-named stamp tips
  plus arm-by-arm handler-identity re-reads — no blanket-delta shifts, and
  emit twins (FederationController offer/master_only arms, SyncPlay inner-path
  arms, legacy SCREAMING emits) kept pair-separated where the nearest-token
  suggestion would have collapsed them.
- **Stamp correction (own-confession class):** the 11-09 currency paragraph
  claimed ok 435 problems 0 at its named tips; re-measured against read-only
  clones of exactly those commits it actually reported ok 431 with 4 problems
  (hub `AuthMiddleware` bearer trio, `AuthController` not-found default arm —
  stale in the CP-011 era before that sweep stamped). This entry replaces the
  paragraph with the honest 2026-11-10 stamp at hub `e27be256` / server
  `b96e9a8f` and fixes those four to their real sites.
- **Premise-falsification (anchor-alive) sweep:** every re-anchored cite's
  adjacent backticked anchor words were re-verified alive at the new location
  by grep against target disk — all anchors survived; no symbol had to be
  re-pointed to a substitute or honestly removed.
- **Comment-only proven:** non-comment lines of `src/errors.ts` are
  byte-identical pre/post (stripped-source cmp); registry rows untouched; the
  owner-frozen pair `dist/error-codes.json` (205 codes, md5 `5d1783a7…`) and
  `dist/mcp-scopes.json` (md5 `8c92c070…`) stayed byte-ident through re-emit
  and the in-suite byte-freeze tests; `dist/server-route-manifest.json`
  (`cd4673e1…`, 416 tuples, regen #37 era) unmoved. Rebuild moved exactly
  `dist/errors.d.ts` (embeds docblocks) and the two source maps (VLQ offsets +
  `sourcesContent` carry the new comment text; sources list identical) — the
  JS/CJS bundles are cmp-ident. CI committed-freshness leg
  (`git diff --exit-code -- dist/`) satisfied by committing the rebuilt tree.
- **Copy-audit leg (report-only, this lane wrote no foreign repo):** vendored
  `server-route-manifest.json` fixtures downstream were measured against this
  tip's export — the five client copies (mobile `src/api/test`, roku/tizen/
  console `tests/fixtures`, ui `src/api/test`) are byte-ident at the 415-tuple
  `90b79e35…` era, one regen behind: the sole delta is the absence of
  `["POST","/api/v1/auth/logout"]`; they re-vendor with their repos' pin waves
  (their own gates read their pinned copies, not this master artifact — regen
  #36 doctrine). Hub's committed `contracts-server-route-manifest.json` is
  byte-ident to this tip export, and hub's live-router dump is set-equal to it
  at 416 tuples (serialization shape differs by fixture design), corroborating
  the tip export as current against today's server disk. No version bump, no
  tag created or moved. Gates at this commit: lint 0, vitest serial 18 files
  210 tests 0 failures, `npm run build` re-run leaves `dist/` clean,
  `verify:cites` exit 0 at hub `e27be256` / server `b96e9a8f`.

### Changed — route-manifest regen #37: CONTENT 415→416 tuples at server `5c78f6a4` — 2026-11-10

- **Trigger: phlix-server master gained a route.** Server w29L1 CP-004 commit
  `afd3337d` adds `POST /api/v1/auth/logout` (hosted-SPA logout-404 cure) to the
  Application guard table (376→377); the WebPortal table is untouched (50), the
  shared overlap holds at 11, and the union grows 415→416 `[method, path]`
  tuples. Regenerated with `scripts/generate-server-route-manifest.mjs` from a
  read-only export of the two guard-table sources at server commit `5c78f6a4`
  (`--server-sha` passed explicitly — the generator-documented idiom for a
  pinned ref rather than a live worktree). The empirical tuple diff against the
  previous `58530ec2`-era snapshot is EXACTLY that one addition — zero removals,
  zero other movement.
- **Generator parity cross-checked against the estate.** The CONTENT digest —
  sorted-unique `METHOD path` lines, newline-joined, the same corpus the hub
  S492 dumper hashes — is
  `7a14dd8bad618346e185ebebd3e4a197422adb62152306f350af8dfe9a0e0c60` at 416
  tuples, equal to the byte hub's executed regen recorded: two independent
  parsers (Node generator, PHP gate port) agree on the exact digest.
- **Provenance stamps source_sha `5c78f6a4`**, the hub transcript's pin and the
  trigger sha. Server master has since advanced one tests-only commit
  (`88610042`: two plugin test files, +147 lines, zero route-source movement —
  both guard tables byte-identical `5c78f6a4` ↔ `88610042`), so this content
  snapshot is CURRENT at either sha; a provenance lag is an S492 warning, never
  drift, by the gate's own owner-ratified doctrine.
- **Zero registry movement:** `dist/error-codes.json` (205 codes, md5
  `5d1783a7…`) and `dist/mcp-scopes.json` (md5 `8c92c070…`) are BYTE-IDENTICAL
  pre/post regen — verified by re-emit and the in-suite byte-freeze tests. The
  trio's move-together-or-not-at-all law holds via the manifest legitimately
  moving with routes (the v0.5.3-era 410→412 @serverSha precedent; codes and
  scopes byte-ident both times).
- **Test pins rotate in the same commit** (regen #35/#36 precedent):
  provenance sha, per-source/total counts and the byte-freeze md5 re-pinned
  from the measured red; the new tuple joins the independent known-served
  restatement. The cs#47 merge-ritual survival token deliberately does NOT
  rotate — it is a pair with the hub-side const and advances only in a
  coordinated consumer re-vendor leg.
- **Consumers pinning `#v0.5.7`-era tags keep the 415-tuple manifest until the
  next owner-authorized release wave** — downstream gates read tag-pinned
  vendored copies, not this master artifact (the regen #36 disclosure; report-
  only). This master landing is what unblocks the hub route-snapshot sync,
  which reads master. No version bump, no tag created or moved. Gates: lint 0,
  typecheck 0, vitest serial green, `npm run build` re-run leaves `dist/` clean
  (CI committed-freshness leg).

### Changed — four hub cite coordinates re-anchored at hub `506110fa` (the CP-011 cookie dual-emit lane shifted the cited lines inside `AuthMiddleware.php` and `AuthController.php`; comment-only) — 2026-11-09

- Coordinates moved to the emit sites they name: `auth.required` hub
  `AuthMiddleware.php:112` → `:130`, `auth.invalid_token` `:117` → `:135`,
  `auth.user_not_found` `:128` → `:146`, `not_found` hub `AuthController.php:71`
  → `:95` (the dispatcher default arm; its docblock text still describes the
  same arm). Zero registry change: the frozen trio (`error-codes.json`
  5d1783a7…, `server-route-manifest.json` 90b79e35…, `mcp-scopes.json`
  8c92c070…) verified byte-identical pre/post regen; `dist/` moves are the
  sourcesContent + VLQ shift class of the 2026-10-15 sweep only.
- Tripwire evidence: `verify:cites` re-run against hub `506110fa` — the hub
  drift set restored to EXACTLY the 26 pre-existing backlog entries this lane
  measured at the hub parent `4b6de702` (the CP-011 commit had added 4 pure
  line-shift drifts; this entry cures its own wake — the terminal re-anchor
  row CP-025 still owns the backlog, incl. the AlexaSignatureMiddleware /
  RequestController / SyncPlayManager families). Gates: vitest 18 files /
  210 tests green unchanged, eslint clean, build deterministic ×2, no new
  tests (coordinate edits cannot add legs).

### Added — CP-001: CookieMode custody marker + cookie-program docblock truth (types + docs only; zero wire change) — 2026-11-09

- `src/auth.ts` gains the designed token-custody bifurcation record
  (COOKIE-DESIGN.md §2.1/§3, owner rulings CD-1a..CD-8a): exported
  `COOKIE_MODE` const family (`COOKIE: 'cookie'`, `BEARER: 'bearer'`) with
  the derived `CookieMode` union, following the existing `JWT_*` marker
  pattern. CLASS BROWSER (same-origin `/app` SPA) rides the server-issued
  httpOnly + SameSite=Lax `phlix_session`/`phlix_refresh` pair and holds no
  JavaScript-readable secret; CLASS DEVICE (windows, mobile, tizen, roku,
  console, plugins, CLI) keeps bearer custody exactly as before. The marker
  is a type/doc surface only — no wire field is keyed by it and ZERO new
  error codes are registered.
- `AuthResult` docblock now states the dual-emit envelope law (CD-2a):
  during the compat window browser-class login/refresh/logout bodies stay
  byte-identical to the device shapes (same keys, same order) while the
  session also rides the cookie pair; the header docblock records the
  scheme gate (cookie iff https|localhost, CD-3a) and the
  `csrf.invalid_origin` posture (§2.5 — already-registered code, unchanged).
- `src/headers.ts` is a DOC-ONLY pass (behavior UNCHANGED by design, §3):
  the module, `X_PHLIX_DEVICE_TYPE` and `DeviceType` docblocks record that
  the device-type header IS the server's cookie opt-out discriminator, and
  why the union deliberately has no browser member (and no console member —
  console is bearer class but identifies through its REST body).
- New `test/cookieMode.test.ts` (7 tests) pins the marker law, the envelope
  key set/casing via `@ts-expect-error` drift pins, and the opt-out
  discriminator. Serial vitest baseline rotates 17 files/203 tests →
  18 files/210 tests inside this commit (red-first measured on the parent).
- README module table gains the `COOKIE_MODE` export and the custody-law
  prose on both rows.
- `dist/` regenerated: exactly six files change (`auth.d.ts`,
  `headers.d.ts`, both bundles, both maps). The wire trio is UNMOVED
  (`error-codes.json` 5d1783a7…, `server-route-manifest.json` 90b79e35…,
  `mcp-scopes.json` 8c92c070…) and `index.d.ts` is byte-identical; the
  ESM/UMD JS gains only the `COOKIE_MODE` object + export clause (plus the
  one-letter minified-identifier shift after the insertion) — no existing
  function body changed. Build is deterministic across two clean runs.

### Fixed — LW-091: verify-cites re-anchor at the estate final tips (comment currency only; zero wire change) — 2026-11-09

- **Thirteen drifted hub coordinates re-anchored at source** in
  `src/errors.ts` against the final tips hub `81be1692` / server `94619b49`.
  The hub claim-code sha256 wave (migration 052 era) moved the
  `ClaimRequestHandler` throw arms and `ServerClaimController`'s mapError
  match block, the inserted `ServerProxyController` refusal comments slid
  the stream-limit / gateway-timeout / quota legs, and the hub `Application`
  429 builder shifted with them. Every cite was re-read at its current emit
  site in detached read-only worktrees, never guessed from offsets: the
  `server.key_invalid` quartet re-anchored arm-by-arm inside
  `validateJwkStructure` (kty / crv / x-presence / decoded-length, in the
  old cites' order) and the `claim.code_not_found` pair site-by-site
  (empty-after-normalisation refusal, then unknown-row refusal) — the
  tripwire's nearest-token suggestion would have collapsed each group onto
  one emit. `npm run verify:cites` goes **ok=422 / problems=13 → ok=435 /
  problems=0** at those tips; the 435 parsed cites stay above the tool's
  400-cite anti-vacuity floor. No emit site itself changed; only docblock
  prose moved.
- **Provenance:** the thirteen re-anchors were drafted 2026-11-07 by the
  lane this card first dispatched; that run ended before commit. This wave
  re-read every cited emit line in the hub working tree, reproduced the
  before-figure (`ok=422 / problems=13`) on the parent, re-ran the tripwire
  at the identical tips, and landed the entry — the currency this commit
  stamps is this wave's executed run.
- **Header COORDINATE CURRENCY re-stamped** to the 2026-11-09 era in
  colon-faded prose — a bare colon-number in that module docblock would
  attach to the last `.php` file cited in the same comment. The superseded
  2026-11-06 era narration left the header because its story stands in the
  `[0.5.7]` entries above — this file is the single source for stamp
  history, exactly as the header itself prescribes.
- **README notation bullets — currency (estate review contracts__writer
  Info 1/2):** the `tripwire` bullet now names the real cite grammar —
  every `hub`/`srv`-prefixed file-colon-line cite — instead of the
  sweep-era family labels `SRV-HTTP`/`HUB`, which are re-anchor program
  history, not cite notation; and the `W`-notation bullet carries the
  settings-program parenthetical — a lone `W4` in CHANGELOG-era prose is
  the server settings wave 4 (a header-file lane), never an emit wave.
- **[Unreleased] footer link re-pointed** to `v0.5.7...HEAD` (the standing
  LW-008 rotation the v0.5.7 release commit left behind).
- **Build bytes:** `dist/errors.d.ts` and both source maps re-vendored
  (docblock text plus the re-stamped header shift `sourcesContent`/VLQ; the
  `.d.ts` is comment-stripped-identical — zero type surface moved); the JS
  bundles are byte-identical and the trio `dist/error-codes.json` /
  `dist/server-route-manifest.json` / `dist/mcp-scopes.json` md5s
  (`5d1783a7` / `90b79e35` / `8c92c070`) all held unchanged. Zero registry
  values moved, zero new wire codes.

## [0.5.7] - 2026-11-06

### Changed — LW-071: `exactOptionalPropertyTypes` enabled — the absent-vs-null doctrine gets compiler teeth — 2026-11-06

- **`tsconfig.json` (estate review contracts__srphp #3 [Minor]):** the package
  has always preached that the wire has three states — absent, null, value —
  and that the distinction is the product (`still_url?: string | null` in
  `src/media.ts`; the id-conflation postmortem in `src/Music.ts` records what
  one wrong conflation silently did for the life of a server bug), yet an
  optional property silently accepted an explicit `undefined` — a fourth,
  meaningless state carrying clean types. `exactOptionalPropertyTypes: true`
  is now set beside `strict` (and flows to `tsconfig.build.json` via
  `extends`, so declaration emit checks under the same law). Typecheck
  fallout across `src` and `test` measured EXACTLY ZERO at enablement —
  nowhere in the tree did any code assign an explicit `undefined`.
- **`test/types.test.ts` regression guard:** two `@ts-expect-error` pins
  (`LibraryQuery = { search: undefined }`,
  `ServerSettings = { 'hwaccel.enabled': undefined }`) give the flag teeth:
  if the line is ever removed, the directives become "unused" (TS2578) and
  the red typecheck gate (`tsc -p tsconfig.json`, which includes `test/`)
  fails loud. Measured from the parent: flag off → RC=2 with exactly the two
  TS2578s; flag on → RC=0.
- **Zero wire change:** the trio is byte-identical (error-codes
  `5d1783a7…`, server-route-manifest `90b79e35…`, mcp-scopes `8c92c070…`) and
  a full rebuild leaves `git diff --exit-code -- dist/` green — the flag
  governs checking, not emission. Suite 17 files / 203 tests (+1 exact).
  The flag guards this package's own compilation; consumers inherit the law
  in their own tsconfigs by the same one-line opt-in.

### Fixed — LW-069 [Critical] + LW-065: `PlaybackInfo` and the stream-session DTOs rewritten to the EXECUTED server wire — 2026-11-06

- **`src/playback.ts` `PlaybackInfo` (estate review contracts__srphp #1
  [Critical]):** the declared envelope never existed on the wire. Truth (from
  the new dump leg `scripts/dump-server-playback-info-vectors.php`, driving the
  REAL `MediaItemController::getPlaybackInfo()` against a real MySQL scratch
  database at server `a63dc0db`): nine keys are ALWAYS emitted — `item_id`,
  `intro_marker`/`outro_marker` (`{start_seconds,end_seconds}|null`),
  `chapters` (snake_case `{start_seconds,end_seconds,title}` rows, NO `index`,
  empty-list-when-none), `skip_button_spec`, `quality_ladder` (key always
  present; nullable VALUE — the optional-key fiction is dead), `audio_tracks`,
  `subtitle_tracks`, `crossfade` (`GaplessPlaybackManager` profile, `enabled`
  a real bool) — plus the ADD-ONLY `playback_constraints` block
  (`?forceTranscode`/`?excludeHevc`, present members only, `'0'` →
  present-but-false). The `trickplay` member and the camelCase indexed
  `chapters?: ChapterMarker[]` (which reused the CLIENT-side type as wire
  vocabulary) are removed; `PlaybackInfoChapter` is the real wire row type.
  `test/playbackShapeParity.test.ts` ties every ordered key list
  (`PLAYBACK_INFO_KEYS` et al.) to the executed vectors; the two bug-encoding
  assertions in `renditions.test.ts`/`types.test.ts` were rotated to the new
  law in the same commit (measured-red disclosure).
- **`SubtitleTrack` gains `delivery: 'external'` (S507 AD-8):** the executed
  playback-info rows carry it on EVERY subtitle row, so the S404 leg was
  re-dumped at the same authority — the regeneration's only delta is that
  additive member (proved: `stream-track-vectors.json` diff = `serverSha` +
  7 `delivery` lines), and `trackShapeParity`'s authority pin rotated
  `01340633 → a63dc0db`. The SyncPlay leg keeps its own proven — its dumper
  refuses any other sha until a future re-ruling.
- **`src/StreamSession.ts` (estate review contracts__srphp #8 [Info]):** the
  mirror was never pinned; it claimed camelCase members, a NUMERIC
  `profileId`, ISO-8601 `startedAt`, and omitted `last_heartbeat_at`
  entirely. Rewritten to the executed snake_case DTOs
  (`scripts/dump-server-stream-session-vectors.php` → `StreamSessionService::
  getStreamLimit()->toArray()` + `getActiveStreamsForProfile()` at the same
  authority): `profile_id` is a UUID string, datetimes are MySQL
  `YYYY-MM-DD HH:MM:SS`, `id` is int, `stream_type` is the
  `direct|transcode|relay` ENUM, and the no-limit-row fallback is
  `{max_concurrent_streams: 1, max_total_bandwidth_kbps: null}`.
  `test/streamSessionShapeParity.test.ts` is the gate.
- **CONSUMER-VISIBLE BREAKS (disclosed per estate rule 1 — clients update,
  the wire is authority):** `PlaybackInfo` now requires the seven base
  members (old literals fail `tsc`), `chapters` rows are snake_case without
  `index`, `trickplay` no longer exists on the envelope, and
  `SubtitleTrack`/`ProfileStreamLimit`/`ActiveStream` gained/renamed
  required members. The registry trio (error-codes / server-route-manifest /
  mcp-scopes) is BYTE-HELD through this — no wire-code churn.
- `tsc`/eslint 0, vitest 17 files/202 tests (baseline 15/179; +2 files/+23
  tests, the two new parity gates), build ×2 deterministic,
  `verify:cites` 435/0 @hub `3001237` / @srv working `4a30962`.

### Fixed — LW-040 completion: `SyncPlay.ts` joins the shared `WireKeysExact` (w03L3 review cure) — 2026-11-07

- **Forward correction, claim first:** the entry below asserted the helper
  "now lives once" with BOTH consumers migrated; the landing migrated only
  `src/playback.ts` and `src/SyncPlay.ts` kept its private copy, so the claim
  was false at `26ef523` (w03L3 review Major; historical entry kept verbatim
  per the append-only law). This cure completes it: the local declaration and
  its retired self-containment docblock are deleted from `src/SyncPlay.ts`,
  the file gains `import type { WireKeysExact } from './internal/wireKeys';`,
  and the tie-site comment mirrors `playback.ts`'s pointer to the shared
  membership-versus-order scope note (the card's alternative — an order-aware
  variant — stays declined exactly as the landing declined it: the fixtures
  carry the order). `dist/SyncPlay.d.ts` rotates to the import form like
  playback's did and the two bundle maps re-VLQ (their `mappings` shift with
  the seven deleted source lines; `sourcesContent` carries the new
  `SyncPlay.ts` text); the emitted `phlix-contracts.js`/`.umd.cjs` JS bytes
  are UNCHANGED — the erasure is provably type-only. New
  `test/wireKeys.test.ts` (6 tests) pins the consolidation against
  half-migration re-landing: exactly one declaring file in `src/` and in
  `dist/`, both consumers importing rather than re-declaring, the retired
  rationale surviving only as the internal header's quotation of history,
  `wireKeys` never reaching `src/index.ts`/`dist/index.d.ts`, and every
  SyncPlay tie still true through the shared helper. Red-first: overlaid on
  `26ef523` the suite fails 4 of 6 — the structural legs convict a second
  local copy (this cure is type-only, so the teeth are structural-grep, by
  design). Suite 173 to 179 tests; the three registry md5s are byte-identical
  again across this commit (`5d1783a7…`, `90b79e35…`, `8c92c070…`) and
  `verify:cites` holds `ok=435 problems=0`.

### Fixed — LW-011/040/070 docblock sweep, WireKeysExact hoist, importable match law — 2026-11-07

- **Docblock style sweep (LW-011):** `src/errors.ts` standardizes on the
  README W-notation for emit-wave labels (every `Wave 1`/`Wave-1b`/
  `WAVE 1b`/`Wave 1b` spelling is now `W1`/`W1b`; doctrine-era references
  read `W2-era`), backticks for every code token where blocks used mixed
  quote styles, the two misaligned continuation-star docblocks (auth domain,
  `profile.not_found`) re-flanged to the file's own 2-space domain / 4-space
  entry rhythm, the 33 single-line docblocks over 100 columns wrapped to the
  file's near-80 rhythm with every `File.php:NN` cite kept one-line and
  colon-joined (the `scripts/check-error-cites.mjs` MALFORMED-WRAP leg stays
  green: `ok=435 problems=0` before and after — zero cite semantics moved),
  the garden-path currency sentence recast ("cites in files untouched since
  a stamp remain verified by that sweep's spot-checks") and the accidental
  `trip-\nwire` hyphen-break healed. `scripts/emit-error-codes.mjs`,
  `scripts/emit-mcp-scopes.mjs` and `scripts/check-error-cites.mjs` gain the
  `@license MIT` tag so every script header carries the same kit as
  `scripts/emit-server-route-manifest.mjs` (and `src/index.ts`). Docs-only:
  no code, no wire, no registry bytes.
- **`WireKeysExact` hoisted to one definition (LW-040):** the helper that was
  copy-pasted module-privately in `src/playback.ts` and `src/SyncPlay.ts`
  (justified by a self-containment rationale the single-bundle build
  disproves) now lives once in `src/internal/wireKeys.ts`, deliberately NOT
  re-exported from `src/index.ts` — the exports map governs the public
  surface. The shared docblock states the order law plainly instead of adding
  a second type: `WireKeysExact` ties SET membership; key ORDER is carried by
  the golden fixtures, whose ordered `Object.keys` comparisons already redden
  a reorder (`test/trackShapeParity.test.ts`,
  `test/syncPlayShapeParity.test.ts`). Mutation proof: renaming one interface
  key is now a `tsc` error through the single helper (2 errors at the tie and
  its consumer).
- **The manifest match law becomes importable (LW-070):** the client-side
  matching semantics (anchored regex, `{param}` spans exactly one path
  segment, never substring, never prefix — the rule that prevents
  sibling-wildcard absorption) existed only as a helper inside
  `test/routeManifest.test.ts`, unimportable by the estate clients, which is
  how roku/mobile/console/windows each ended up re-deriving it — the drift
  class this package exists to kill. New `src/routeManifest.ts` re-exports
  the generated tuples and provenance unchanged and exports
  `isServedRoute` through the bundle (root import and a new
  `@phlix/contracts/routeManifest` subpath declared in `package.json`
  `exports`); the test file now consumes the shipped definition instead of
  restating it. Two new exports-hygiene tests pin the subpath's files as
  committed and resolve the predicate BY PACKAGE NAME through the real Node
  loader (ESM and CJS), reproducing the law's cases through the shipped
  bundle. Additive API only: no error-code union, registry token, or wire
  literal moved — all three registry md5s are byte-identical across this
  commit (`error-codes.json 5d1783a7…`, `server-route-manifest.json
  90b79e35…`, `mcp-scopes.json 8c92c070…`). Suite 171 to 173 tests
  (the two hygiene pins); `dist/` rebuilt deterministically (×2 byte-equal),
  `.d.ts` maps re-VLQ per the docblock churn.

### Fixed — LW-007/008/009/010/012 + w01L8-review carry prose (docs/comments/tests only; zero wire, zero registry change) — 2026-11-07

- **README break-on-upgrade bullet made truthful (LW-007):** the bullet said
  minting codes "lands as a minor bump" and quoted the escape-hatch pin type
  as `Partial<…ErrorCode, …>` — an invalid two-type-argument `Partial`. Both
  contradicted the source law (the `src/errors.ts` SEMVER & COMPATIBILITY
  header): registry mints land as LAST-POSITION (patch-numbered) bumps per
  this package's own precedent (`v0.5.1` carried +55 codes, `v0.5.3` carried
  +2, both patch-numbered), the number understates the type-level break (the
  repo's own "Numbered as a patch, but TYPE-breaking" release line), and a
  consumer that must not break on upgrade pins `Partial<Record<…ErrorCode,
  …>>` plus a default fallback. The bullet now states exactly that.
- **CHANGELOG compare-link footer repaired (LW-008):** `[Unreleased]` compared
  against v0.4.4 — twelve headings stale — now re-pointed to
  `v0.5.6...HEAD`; the version sections `[0.4.5]` through `[0.5.6]` had no
  footer link definitions at all (recent headings rendered as literal
  brackets) — every missing pair is now defined against consecutive tags,
  each URL's refs existence verified against origin's live tag list, not
  memory; and `[0.3.11]` based its compare on tag v0.3.9, deleted in the
  2026-10-02 orphan-tag cleanup (dead link) — re-based onto v0.3.8, its
  nearest surviving ancestor (ancestry proven via git). Honest remainder:
  the `[0.3.10]` era heading carries no compare link because that tag was
  never published (nor was 0.3.9, whose number the CHANGELOG skips entirely)
  — the content shipped inside v0.3.11 — so the heading stays plain text by
  construction rather than links a fabricated range.
- **Wrapped cites re-anchored into the grammar; malformed-cite leg added
  (LW-009):** the `stream.limit_exceeded` and `oauth.invalid_redirect_uri`
  docblocks split two cites across line breaks (`File.php:` at end of line,
  digits on the next). Premise correction, measured: they were NOT silently
  killed at HEAD — `normalizeComment` space-joins comment lines before
  scanning, so both still parsed and verified (tamper probes: mutating either
  span reddens with DRIFT, and the wrapped-era total was the same ok=435).
  But parsing-by-join-accident is the undocumented fragility the review
  targeted: one refactor of the join and both cites would vanish green. Both
  docblocks are re-wrapped so every `File.php:NN` token sits on one line
  (matching the documented grammar); `scripts/check-error-cites.mjs` gains a
  MALFORMED-WRAP leg that fails the sweep on any errors.ts line ending in
  `.php:` (teeth proven in a scratch clone: replanting the old wrap exits 1
  with MALFORMED-WRAP); the script's grammar header now states the
  single-line law explicitly. `npm run verify:cites` at hub `30012378` /
  server `a63dc0db`: ok=435 problems=0, identical before and after —
  registry bytes and the coordinate set untouched.
- **Golden-vector headers made honest (LW-010):** the
  `test/syncPlayShapeParity.test.ts` and `test/trackShapeParity.test.ts`
  headers read like live tripwires; the fixtures are photographs frozen at
  their provenance SHAs. Both headers now say so — server-side renames
  redden only when a human re-runs the dump scripts (the live backstop for
  that direction is the server's own guard tests), TS-side drift reddens the
  moment it lands, and readers should check the pinned sha before treating a
  fixture as today's wire.
- **cs#47 ritual-token test given teeth (LW-012):** its surviving assertion
  checked a locally-defined literal's length and charset — permanently green
  under any state of any artifact. It now cross-checks the paired hub-side
  const in `tests/Unit/Http/Controllers/S280ContractsRouteManifestParityTest.php`
  whenever a hub checkout is co-located (same `PHLIX_CONTRACTS_HUB_REPO`
  convention as the cites tripwire): either side drifting alone reddens
  (mutation-proven both ways), and where the private sibling is absent —
  public CI — the case reports SKIPPED rather than pretending coverage. The
  token bytes themselves are unchanged.
- **Forward-corrections from the w01L8 review carry:** the entry below
  (LW-001..LW-006 currency, 2026-11-06) narrates one cured relay-rail cite as
  "the srv RelayController `NOT_IMPLEMENTED_VIA_HTTP` arm" — the file is
  HUB's (`src/Http/Controllers/RelayController.php`); the corrected cites in
  `src/errors.ts` themselves carry the right `hub` prefix, only the prose
  mislabeled the repo. History stays verbatim; this note is the correction.
  Also cured: the doubled "The The" in `CONTRIBUTING.md`'s dist-freshness
  paragraph.
- **Trio held:** all three `dist/` registry md5s byte-identical to the 0.5.6
  era — `error-codes.json` `5d1783a71a3c4e128b2021327cad3717`,
  `server-route-manifest.json` `90b79e355055307d5ba2cc0ef98e2300`,
  `mcp-scopes.json` `8c92c0703eae8a429c509ff16e0d185d`.
  Docs/comments/tests-only by construction; moves-together-or-not-at-all held
  at zero movement.

### Fixed — LW-001..LW-006 docs currency (comments/README only; zero wire, zero registry change) — 2026-11-06

- **`not_found` reserved→LIVE truth (LW-001):** the registry entry's docblock
  still narrated the pre-`e5aa57e2` reserved-rail story while hub `e5aa57e2`
  had promoted the code to LIVE emitters. The entry now cites its real emit
  sites — the hub `/auth/{action}` default arm and the router's 404 envelope
  builder — and the common-domain header sentence states the all-LIVE count.
  `dist/error-codes.json` bytes unchanged (md5 stays
  `5d1783a71a3c4e128b2021327cad3717`).
- **Relay-rail cite drifts cured (adjacent, disclosed):** the two coordinates
  the tripwire measured stale at hub `30012378` / server `a63dc0db` — the srv
  RelayController `NOT_IMPLEMENTED_VIA_HTTP` arm and the
  `relay.ws_http_endpoint` pair — were re-read at their current emit lines.
  `npm run verify:cites` now reports **ok=435 / problems=0** (the WAVE-4 era's
  433 plus the two new `not_found` coords); the header COORDINATE CURRENCY
  paragraph is re-stamped to this era.
- **Header openapi quote refreshed (LW-004):** the hub `openapi.yaml`
  description quoted in the `src/errors.ts` header had drifted from the hub's
  current wording; the quote is replaced with a drift-proof paraphrase. The
  server quote is still verbatim-true and stays.
- **`ticks.ts` docblock field-name drift (LW-003):** the misnamed `run_time`
  reference now reads `runtime`, matching the `media.ts` SSOT field.
- **README + CONTRIBUTING (LW-002/LW-005/LW-006):** install pin raised to
  `github:detain/phlix-contracts#v0.5.6` with the tag-form law stated; new
  "Consuming the registries" section (ESM import-attribute, CJS require, and
  the PHP vendoring byte-pin idiom the server/hub `ErrorCodesContractTest`
  gates practice); Modules table corrected — `media.ts` gains the exported
  `MediaItemUserData`, `LibrariesResponse`, `LibraryResponse`, and
  `PagedMediaItemsResponse`, `playback.ts` drops `ChapterMarker` (it ships
  only from `Chapter.ts`); generated-registry provenance spelled out; the
  Development block gains the fixture dumper commands (throwaway-MySQL law
  included), the tripwire's `--window/--json/--hub/--srv` flags, and the CI
  `git diff --exit-code -- dist/` freshness note; a new `CONTRIBUTING.md`
  carries the mint checklist, route-tuple regeneration, and the release
  ritual with consumer pin rotation.
- **Trio held:** all three `dist/` registry md5s are byte-identical to the
  0.5.6 era — docs-only by construction (they move together-or-not-at-all;
  this commit moves none).

## [0.5.6] - 2026-11-04

### Fixed — WAVE-4 coordinate re-anchor of all drifted `src/errors.ts` cites (comment currency only; zero wire change) — 2026-11-04

- **112 drifted coordinates (plus 10 adjacent stale coords inside the same
  comments) re-anchored at source** against the campaign-final tips hub
  `ee481593` / server `009ae7fb` — every moved cite was re-read at the current
  emit site in the (read-only) working trees, never guessed from offsets. The
  dev-only tripwire `npm run verify:cites` goes **ok=321 / problems=112 →
  ok=433 / problems=0**; the 433 parsed cites stay above the tool's 400-cite
  anti-vacuity floor. Families moved: the srv SyncPlayManager carrier wraps and
  legacy SCREAMING sites (dispatch-copy commits `9b75bf70`/`d390f2a1` shifted
  them), the hub-token/account-link rail (the SRV-M22 envelope rebuild at
  `009ae7fb` relocated the `HubTokenController` trio off its old prose coords),
  the quick-connect consent/pairing legs (`dd9c848c`), the srv rate-limit wrap,
  the LDAP + OIDC/GitHub provider and identity rails, and on the hub side the
  proxy tunnel/scope/quota/stream rows plus the federation/invite CRUD
  families. No emit site itself changed; only docblock prose moved.
- **Two-site pairs re-anchored by handler identity, disclosed:**
  `offer_not_found` `:905,:959`, `offer_already_responded` `:913,:967`,
  `missing_offer_id` `:898,:952`, `master_only` `:1005,:1056` — the tripwire's
  nearest-token suggestion would have collapsed each pair onto one emit; the
  pairs were mapped to their two handlers in old-cite order instead.
- **Manifest regen probed and honestly omitted:** the route-manifest generator
  was re-run against the final server tip `009ae7fb`; the 415-tuple payload is
  byte-identical to regen #36 (`90b79e35`) — only the provenance stamp would
  move — so no content regen and no provenance-only churn was committed. The
  owner D2 call (tag `v0.5.6` vs the untagged regen #36) is unaffected: the
  payload is stable at the final tips.
- **Build bytes:** `dist/errors.d.ts` and both source maps re-vendored (docblock
  text + the re-stamped header shift `sourcesContent`/VLQ); the JS bundles are
  byte-identical and the trio `dist/error-codes.json` /
  `dist/server-route-manifest.json` / `dist/mcp-scopes.json` md5s
  (`5d1783a7` / `90b79e35` / `8c92c070`) all held unchanged. Zero registry
  values moved, zero new wire codes.

### Changed — route-manifest regen #36: CONTENT 412→415 tuples at server `58530ec2`

- **Trigger: phlix-server master advanced `758f9149` → `58530ec2` with route
  movement.** Regenerated `src/routeManifest.generated.ts` + the committed dist
  with the repo's own `scripts/generate-server-route-manifest.mjs` against the
  live server checkout. CONTENT regen: the server's history-alias commit
  (`a86e0999`) adds the two watch-history GET tuples to the WebPortal guard
  table (48→50) and `8bb435cf` adds `GET /api/v1/servers/{id}` to the
  Application table (375→376); the shared overlap holds at 11, so the union
  grows 412→415 `[method, path]` tuples. The empirical tuple diff is EXACTLY
  those three additions — zero removals, zero other movement. The span's other
  commits that touched the guard files (the markers signature fix, the copy
  clusters, the collections route regroup) moved only the
  ` -> Handler [Middleware]` annotations the generator strips.
- **Test pins rotate in the same commit** (regen #35 precedent): provenance
  sha, source/total counts, and the byte-freeze md5 re-pinned to the new
  committed artifact. The cs#47 merge-ritual survival token deliberately does
  NOT rotate: it is a PAIR with the hub-side const and advances only in a
  coordinated consumer re-vendor leg — which lands on hub in the immediately
  following commit of this same currency wave.
- **Consumers verified unperturbed.** Every downstream master gate reads a
  VENDORED copy pinned to a release tag, not this master artifact; the new
  bytes are master-only until the next release tag, exactly as in regen #35.
  Zero registry movement: 205 codes / frozen error-codes bytes held;
  `dist/mcp-scopes.json` byte-identical. Gates: lint 0, typecheck 0, tests
  green, `npm run build` re-run leaves `dist/` clean (CI committed-freshness
  leg).

### Fixed — WAVE-3 coordinate re-anchor of all drifted `src/errors.ts` cites (comment currency only; zero wire change) — 2026-11-03

- **159 drifted coordinates re-anchored at source** against the campaign-final
  tips hub `bd47bc5a` / server `de38620b` — every moved cite was re-read at the
  current emit site in the (read-only) working trees, never guessed from
  offsets. The dev-only tripwire `npm run verify:cites` goes **ok=270 /
  problems=159 → ok=433 / problems=0**, and the 433 parsed cites stay above the
  tool's 400-cite anti-vacuity floor. No emit site changed; only docblock
  prose moved.
- **One semantic re-map disclosed:** the `server.not_owned` docblock no longer
  rides the hub-proxy ownership leg — that leg is now the M-HUB-27
  byte-identical-404 law (hub `ServerProxyController.php:1029` era, which never
  emits `not_owned`). Its cites now name the owner-known emitting surfaces hub
  `ServerManageController.php:73,117`, `ServerDetailController.php:92` and
  `ClientRelayTokenController.php:103`.
- **Build bytes:** `dist/errors.d.ts` and both source maps re-vendored (docblock
  text + the two added header-stamp lines shift `sourcesContent`/VLQ); the JS
  bundle `dist/phlix-contracts.js` is byte-identical and the frozen trio
  `dist/error-codes.json` / `dist/server-route-manifest.json` /
  `dist/mcp-scopes.json` md5s all held unchanged. Zero registry values moved,
  zero new wire codes.

## [0.5.5] - 2026-11-03

### Added — one RESERVED mint: `common.not_found` (census 204 → 205) + three no-byte wave rulings — contracts wave over `.reviews/CONTRACTS-WAVE-BRIEF.md` — 2026-11-03

- **⚠ Numbered as a patch, but TYPE-breaking for exhaustive consumers.** Under
  the `src/errors.ts` SEMVER & COMPATIBILITY union-growth law, this release
  grows the `ErrorCode` union by one member, so any consumer holding an
  exhaustive `Record<ErrorCode, string>` / `switch` with a `default: never`
  reddens at re-pin (TS2741 class) before it can ship the new row. Measured
  victim, named so nobody rediscovers it: **phlix-ui** keeps seven such catalogs
  — `EN`/`ES`/`FR`/`DE`/`IT`/`PT_BR`/`JA` at `src/i18n/errors.ts:47,336,602,837,1074,1308,1542`,
  all typed `PhlixErrorCatalog = Record<ErrorCode, string>` — so re-pinning to
  this tag reds **7 typecheck errors** until a `not_found` row lands in each
  locale. Mobile's `syncplayErrors` is `Record<SyncPlayErrorCode, string>` and
  the `syncplay` domain did not move, so it is NOT in the blast radius. The wire
  itself stays additive: no existing code changed a byte or an order.
- **`common.not_found` (RESERVED, `not_found`).** Registered on request
  (R-HUB-W2-C1) for the hub's two unmatched-route fallbacks: hub
  `AuthController.php:67` (the `default =>` arm of the `/auth/{action}`
  dispatcher — 404, body `['error' => 'Not Found']`) and hub `Router.php:443`
  (`notFound()` — 404, body `['error' => 'Not Found', 'message' => …]`). Both
  emit prose-only bodies with no `code`, and the hub's own vendored-registry
  law (`tests/Unit/Contracts/ErrorCodesContractTest.php`) forbids emitting an
  unregistered word — this entry is that permission. The entry docblock records
  the unification ruling the hub leg implements: one human sentence co-mirrored
  in `error` AND `message` (the pinned `extractError` read order is
  error-then-message), the machine word in `code`, and the sentence chosen is
  Router's shipped `The requested resource was not found` rather than the HTTP
  phrase `Not Found` — the latter is on the hub envelope test's member-facing
  HTTP-phrase ban list. Kept undotted on purpose: the fallback knows no
  resource, which is why the generic word was never registered before. **No wire
  byte carries it until the hub flips the two literals and rotates its own
  fixture + law pins in the release that pins this tag.**
- **Three rulings that move NO registry bytes.** (1) R-TIZEN-W2-C1 — the
  QuickConnect approve rail's vocabulary is verified COMPLETE at srv
  `20a4749d`: the six `quickconnect` rows plus `common.invalid_request`
  (:259, :302) and `common.invalid_payload` (:381-:407) are every literal the
  controller emits, and `POST /api/v1/auth/quick-connect/{code}/approve` is
  already in the generated manifest. An external approver surface needs no mint;
  what is missing is a client that offers the button (ui/mobile feature ask).
  (2) R-SP-W2-01 — `legacy.PROTOCOL_VERSION_MISMATCH` is ruled THE registered
  protocol-version refusal rail (`:8097` emits it and drops the frame); no
  dotted `syncplay.*` twin minted for the same condition. The rest of that wave
  item (a one-time "client too old" signal, the `:8804` inbound value-check, the
  MUST read of `protocol_version` on every receiver) is handshake law for the
  syncplay SPEC and its producers, and rides as a cascade item; if the wave
  later needs its own code, that arrives as a fresh mint. (3) R-SRV-W2-03 — the
  playback-position unit question is answered by what already ships here:
  `src/ticks.ts` IS the estate's normative unit table (100-ns ticks;
  `TICKS_PER_SECOND` = 10,000,000 plus `_MINUTE`/`_HOUR`), re-confirmed against
  the server's own payload example at srv `f50e2df3` (`position_ticks:
  36000000000` at `progress_percent: 45.5` = 60 minutes) and against `media.ts`
  (`resume_position_ticks`, `playback_position_ticks`). The file header now
  states the three-scale map on purpose, so nothing conflates ticks with the
  MILLISECONDS of SyncPlay group state (`SyncPlay.ts`) or the MINUTES of
  `run_time`. The undecided halves stay open by design — a parallel `_ms` key on
  the REST rails, and whether server payload docblocks name the unit inline —
  both producer-side calls tracked for v0.5.6; no field's meaning moved here.
- **Dist moves INTENTIONALLY:** `dist/error-codes.json` 204 → 205 codes, md5
  `40c1da48787f37d00a6fc9af6c64a1ac` → `5d1783a71a3c4e128b2021327cad3717`
  (ordered insertion at the end of `common`; every existing position untouched),
  plus `errors.d.ts`, both bundles and both maps. The other two artifacts of the
  trio are FROZEN and re-asserted: `dist/server-route-manifest.json` stays
  `915796837d38a77733c169996d97640c` (412 tuples @ srv `758f9149` — no route
  added this wave) and `dist/mcp-scopes.json` stays
  `8c92c0703eae8a429c509ff16e0d185d`. Build ×2 deterministic, whole-dist
  aggregate md5 `63cfaa33306d4429299609618090a228` (the wave's three
  doc-block-only rebuilds each re-emit the maps and `.d.ts`; the bundles and all
  three registry JSONs are byte-stable across them). The wave docblocks'
  coordinates on sites that do not emit this word yet are prose (`line NN`), not
  `File.php:NN` cites — a cite on a pre-flip site is a claim the currency
  tripwire cannot check, and the re-anchor wave converts them when the producers
  flip. `npm run verify:cites` reports zero problems in any region this wave
  touched — measured twice, at hub `51e415ee` / srv `f50e2df3` and again at the
  release prep against hub `51e415ee` / srv `358719c4`: `ok=270 problems=159`
  both times, and every one of the 159 is pre-existing estate drift owned by the
  tag-wave re-anchor (it does not gate the cut; no shipped artifact reads
  docblock coordinates).
- **Test pins updated by measurement, in the adding commit:** the mint reddened
  exactly four assertions — the exact-count pin (204 → 205), the `common`
  ordered-list pin (extended with the RESERVED provenance note), and the two
  committed-`dist/error-codes.json` freshness pins (ordered-vocabulary mirror +
  byte-identical re-emit). Suite holds 171/171 serial across 14 files; no new
  test was needed (the family pattern for one additive row is pin extension).
- **Consumers that owe work at re-pin (this is the cascade list, not a claim
  that any of it is done here):** phlix-server and phlix-hub must re-vendor the
  byte-copy fixtures (`tests/Fixtures/Contracts/error-codes.json`,
  `tests/fixtures/contracts/error-codes.json`) and rotate their md5/count pins;
  phlix-hub additionally owns the two producer flips +
  `ErrorCodesContractTest`/`ErrorCodesOpenApiEnumContractTest` law pins;
  phlix-ui must add the `not_found` row to all seven locale catalogs (⚠ above);
  tizen/windows/mobile/roku carry prose pin-cites of `40c1da48…`
  (`phlix-tizen-client/tests/unit/routeManifest.gate.test.ts:69`,
  `phlix-windows-client/scripts/lockwalk.mjs:161`,
  `phlix-mobile-client/src/__tests__/syncplay/syncplayErrors.test.ts:31`) that
  are comment-only at their pins and advance when those repos next move codes.

## [0.5.4] - 2026-11-02

### Changed — v0.5.4: additive exports surface + whole-dist freshness gate + release law and docblock truths — **registry byte-FROZEN this mint** (no mints; 204 codes / 412 tuples / 4 scopes held)

- **No ⚠ callout to carry — zero codes minted.** Under the `src/errors.ts`
  SEMVER & COMPATIBILITY union-growth law this release itself adopted
  (M-CONTRACTS-01/06), mint-class entries must carry the TS2741-class
  type-break warning for exhaustive consumers; this release ships **no
  registry growth** — all three artifacts byte-frozen since `v0.5.3`
  (`error-codes.json` md5 `40c1da48787f37d00a6fc9af6c64a1ac`, 204 codes /
  37 domains; `server-route-manifest.json` md5 `915796837d38a77733c169996d97640c`,
  412 tuples @ srv `758f9149`; `mcp-scopes.json` md5
  `8c92c0703eae8a429c509ff16e0d185d`, 4 scopes), md5-proven at tag↔master
  and re-asserted after fresh rebuilds at this prep commit. A consumer
  re-pinning `#v0.5.3` → `#v0.5.4` sees **no union member added**: no
  exhaustive `Record<…ErrorCode, …>` map or `default: never` switch can
  break in this bump class (the mobile TS2741 incident class — absent by
  construction).
- **Additive import surface (`fa6a435`, M-CONTRACTS-02):** the `exports`
  map now ships the three md5-pinned registry-JSON subpaths +
  `./package.json`, types-first order — estate consumers can import the
  canonical artifacts instead of vendoring byte copies. `sideEffects:
  false` and the `source-map-js` override ride the same batch (`709abc1`).
- **CI gate hardening (`be98131`, M-CONTRACTS-03/05):** committed-
  freshness check folded from three JSON diffs to the WHOLE `dist/` tree
  — stale bundles, `.d.ts` and sourcemaps can no longer ship inside a
  tag; mutation-proven at the step itself.
- **Release law + docblock truths:** the union-growth header (`0919f63`,
  M-CONTRACTS-01) and its README twin; `ServerSettings` authority claim
  retired to measured partial-mirror honesty (`b33bf55`, M-CONTRACTS-04);
  the registry-growth forward-correction entry (`0d56622`, M-CONTRACTS-06);
  CHANGELOG banner hygiene — tag-proven headers for `0.5.1`/`0.5.0`/
  `0.4.7` (`dc5d387`, M-CONTRACTS-07) and the single-top `[Unreleased]`
  fold (`33c6c0c`, W-min25).
- **Minors batches W-min26/-27/-28** (`addc3a8`/`2ca4877`/`709abc1`,
  16 items): ES2019 build target (compatibility contract), route-manifest
  generator authz-semantics cure, README legend/Usage/assumption truths,
  `verify:cites` anti-vacuity exit floor + Node-floor dev docs, errors.ts
  tense and wording cures, dotted-name correction.
- **Cite-currency sweeps — comment-only, zero wire movement:** `54977ea`
  (13 spans @ hub `256aa25f` / srv `c42e166a`), `6519b53` (74 spans @
  `5a048a6` / `f4326191`), `53b5d7a` (provider helper cites), `adcacab`
  (3 spans @ srv `e55e0ee0`), `bcb6bab`/`ecbb00c` (syncplay family +
  `rate_limited` re-anchors), `da06733` (53 spans @ hub `250486c` / srv
  `99eda9c0`), `e615acd` (R-CONTRACTS-01 claim-exchange cluster @ hub
  `5b9de574` / srv `0fa8f515`); the deferred-mint pair flipped RESERVED →
  LIVE doc-side (`0be4146`) once hub `f44275f` + srv `7baa398a` landed
  the wire.
- **Honest tripwire state at cut (disclosed, non-gating):** `verify:cites`
  is a DEV-ONLY tripwire, deliberately not a CI step (needs sibling
  checkouts). Measured at this prep commit: exit 1, `ok=334 problems=95`
  against sibling tips hub `de19413e` / server `5980afc4` (planner's
  pre-server-move read at tag-wave planning was `ok=354 problems=75`;
  the delta is later server LDAP/SyncPlay churn — pre-existing currency
  debt, NOT introduced by any entry in this release). The full estate
  re-anchor is **Wave 3's remit** (`.reviews/TAGWAVE-MATRIX.md` §1.3-P4);
  it does not gate this cut because cite coordinates live in docblocks
  only — no shipped wire or type artifact reads them.
- **Gate evidence (at this prep commit):** `npm run build` ×2
  deterministic; whole-dist committed-freshness `git diff --exit-code --
  dist/` = 0 (bundles embed no package version — the bump moves no dist
  bytes); vitest serial **171/171** (14 files); `npm run lint` clean;
  trio md5 re-asserted post-build (emitters re-derive from frozen src).
- **Fold mechanics (verbatim-history law):** the previous `##
  [Unreleased]` header takes its released identity `## [0.5.4] -
  2026-11-02`; entry bodies are untouched. A fresh empty `[Unreleased]`
  placeholder stays at the top. Pre-`v0.5.3` detail entries that rode
  under the old banner since the tag prep (`430981e` left them there) are
  re-bannered to a batch-2 carried-forward header at their true boundary
  below — W-min25/M-CONTRACTS-07 precedent, headers only, bodies verbatim.

### Fixed — `src/errors.ts` gains the SEMVER & COMPATIBILITY union-growth law; mint releases documented as TYPE-breaking for exhaustive consumers (M-CONTRACTS-01) — 2026-10-30

- **Premise (verified at fix tip):** the module header carried DOCTRINE /
  SHAPE / NAMING / COORDINATE CURRENCY and zero semver-growth law; grep for
  `semver|exhaustive|TS2741` over `src/errors.ts` hit nothing. The README
  half of the finding was already cured at W-min28 (the Conventions
  break-on-upgrade bullet, README.md:132) — disclosed, not re-landed. This
  commit lands the remaining durable half: the header itself.
- **Cure:** new `SEMVER & COMPATIBILITY (union-growth law)` header section
  stating, at the vocabulary's own source: mints land last-position per the
  repo's precedent (`v0.5.1` +55, `v0.5.3` +2); the numbering is wire-true
  and type-false for exhaustive `Record<…ErrorCode,…>`/`default: never`
  consumers (TS2741-class break at re-pin — the mobile cascade named as the
  real incident); break-on-upgrade is by design; `Partial<Record<…>>` +
  default is the must-not-break posture; the PHP-side fixture-pin-rotation
  counterpart; and the going-forward release law adopting the 0.3.12
  ⚠-callout wording for every mint entry (cross-referenced to the
  M-CONTRACTS-06 forward-correction CHANGELOG entry).
- **Bundle-law movement, kept together:** src + `dist/errors.d.ts` (+23
  comment lines) + both committed sourcemaps (header line-shift only) in one
  commit. `dist/phlix-contracts.js`/`.umd.cjs` bytes UNMOVED; all three
  registry JSONs byte-frozen (md5 `40c1da48`/`91579683`/`8c92c070` held).
- **Tripwire-neutral by construction:** the section cites no hub/server
  file coordinates; `npm run verify:cites` reads `ok=354 problems=75` before
  AND after (pre-existing owner tag-wave debt, disclosed raw — see the
  header's own COORDINATE CURRENCY paragraph). Suite 171/171 serial, lint
  clean, build deterministic.

### Fixed — `ServerSettings` authority claim retired: honest partial-mirror docblocks, measured drift disclosed (M-CONTRACTS-04) — 2026-10-30

- **Premise re-measured at fix time against `phlix-shared` master**
  (`server-settings.schema.json`, 84 properties): the 19-key interface lacks
  **72** schema keys (the whole F7 `auth.<provider>.enabled` quintet, the
  rate-limit/webhooks/DLNA families) and advertises **7 ghost keys** the
  schema no longer defines (server 400s them: `subtitles.enabled`,
  `subtitles.burn_in_by_default`, `hwaccel.probe_timeout`,
  `marker_detection.similarity_threshold`, `marker_detection.intro_max_duration`,
  `discovery.discovery_port`, `trickplay.interval_seconds`). (The review era
  read 73 missing against an older shared tip; 72 is the truth at this stamp.)
- **Cure (the review's bottom line, "Do not keep the claim"):** the interface
  docblock and the `src/library.ts` file header no longer claim "the exact
  allow-list" / "mirrors the schema"; they name the real SSOTs — the shared
  schema + the runtime `meta` block of `GET /api/v1/admin/settings` (the same
  retirement law `phlix-ui/src/types/server-settings.ts` records) — spell out
  that absence ≠ not-writable and presence ≠ writable, and enumerate the
  ghosts with the measurement stamp.
- **API shape deliberately NOT moved:** deleting the public export or
  build-deriving the type from a vendored schema is a breaking type-shape
  change in a git-tag-pinned package — owner tag-wave territory, named in the
  docblock itself. The shipped `.d.ts` delta is comment-only (diff proof:
  zero non-comment lines); all three registry JSONs byte-frozen.
  `test/types.test.ts:385` two-key pin green UNMODIFIED; suite 171/171.

### Fixed — CI committed-freshness gate folded from three JSONs to the WHOLE `dist/` tree — bundles, `.d.ts` and maps can no longer ship stale in the tag (M-CONTRACTS-03 + M-CONTRACTS-05) — 2026-10-30

- **Premise (verified at tip):** `ci.yml` ran `npm run build` then exactly
  three `git diff --exit-code` steps — `dist/error-codes.json`,
  `dist/mcp-scopes.json`, `dist/server-route-manifest.json`. The build ALSO
  rewrites `dist/phlix-contracts.js`, `.umd.cjs`, all `*.d.ts` and the
  maps — none of those had a freshness gate, so a src change committed
  without re-running the build shipped a stale runtime bundle and stale
  types inside `"files": ["dist"]` with CI fully green. Both reviews (fedev
  M2 / seceng M2 — this repo's twin queue IDs) name the same defect; the
  whole-tree fold is seceng's stated stronger shape and subsumes fedev's
  per-file list.
- **Cure:** single `git diff --exit-code -- dist/` step after the build,
  with the doctrine comment rewritten honestly (determinism rationale: the
  emit scripts derive `generatedAt` from TS provenance, not wall-clock).
- **Prerequisite proven, not assumed:** full rebuild at this tip leaves
  `dist/` byte-clean. **Teeth proven by index-level mutation** (no commits
  touched): a planted stale `dist/error-codes.json` blob reddens the step
  (exit 1, restored 0) — and a planted stale `dist/index.d.ts` reddens it
  too, the exact class the three-JSON gates were blind to. Workflow YAML
  re-parsed with `yaml.safe_load`: valid.
- **Zero artifact movement:** workflow + CHANGELOG only; `dist/` bytes and
  all three md5 pins untouched.

### Fixed — `exports` map now ships the three registry JSON subpaths the estate md5-pins (M-CONTRACTS-02) — 2026-10-30

- **Premise (verified at tip):** `exports` admitted only `"."` and
  `"./package.json"`, so `@phlix/contracts/dist/error-codes.json`,
  `dist/mcp-scopes.json` and `dist/server-route-manifest.json` — the canonical
  artifacts the estate md5-pins — were NOT importable under Node ESM/vite
  (`ERR_PACKAGE_PATH_NOT_EXPORTED`). The ui vendoring + md5/sha pin ceremony
  (and the tizen `package/` copies) exists because of this field.
- **Cure:** explicit subpath entries for exactly the three JSONs (narrower
  than the `"./dist/*"` wildcard alternative — no incidental file exposure).
  Purely additive: zero bytes move in `dist/`, zero behavior change for any
  consumer importing `"."`.
- **Live proof:** Node self-reference import of all three subpaths resolves
  green post-fix (JSON assertions pass), and an unlisted `dist/` path still
  throws `ERR_PACKAGE_PATH_NOT_EXPORTED` — the map is teeth-live, not widened
  past the contract.

### Fixed — forward-correction: registry-growth releases are TYPE-breaking for exhaustive consumers; the "Additive only" label is wire-true and type-false (M-CONTRACTS-06) — 2026-10-30

- **What the `[0.5.3]` entry underplays (entry itself kept verbatim):** its
  "**Additive only.**" bullet is true of the wire vocabulary and the JSON
  registry bytes, but the two mints widened the exported `ErrorCode` union
  (via the federation + syncplay domains) and the `SyncPlayErrorCode` family
  19 → 20 (202 → 204 census). For any consumer holding an exhaustive
  `Record<…ErrorCode, …>` map or a `switch` closed with `default: never`, a
  union growth is a COMPILE-TIME BREAK the moment it re-pins — not an
  addition. This is documented-true, not hypothetical: the estate's own mobile
  client hit TS2741 on `queue_limit_exceeded` re-pinning at this exact tag and
  needed a coordinated catalog fix (the v0.5.3 consumer-cascade record).
- **Same law, earlier victim:** the W1b expansion shipped as `v0.5.1` under
  "strictly additive" prose while growing the union 147 → 202 (a 39%
  widening) with no type-consumer warning.
- **Going-forward release-note law (durable statement now in the
  `src/errors.ts` module header, SEMVER & COMPATIBILITY section, and the
  README Conventions break-on-upgrade bullet):** every release entry that
  mints registry codes carries the type-level-break callout in the words of
  the repo's own 0.3.12 precedent — "⚠ Numbered as a …, but … **breaking** for
  any consumer that had exhaustively switched on the old … union. The number
  understates it." — plus the PHP-side counterpart line (registry-JSON
  fixture-pin rotation), which `v0.5.3` already shipped for that audience.
- **History untouched:** the `[0.5.3]`, W1b and W1 entries stay verbatim per
  the house history-verbatim rule; this entry is the correction-forward.
  CHANGELOG-only; `dist/` bytes untouched.

### Fixed — CHANGELOG version-banner hygiene: the three orphaned published tags get their headers (M-CONTRACTS-07) — 2026-10-30

- **What was broken:** tags `v0.5.1`, `v0.5.0` and `v0.4.7` existed on the
  remote but had no `## [x.y.z]` sections — their shipped content (including
  the entire W1b +55-code expansion, the largest registry change in the
  package's life) sat under neighbor banners. A consumer scanning "what
  shipped in 0.5.1?" could not locate it.
- **Forward-only cure (no history rewrite, per the review's own shape):**
  inserted `## [0.5.1] - 2026-09-23`, `## [0.5.0] - 2026-09-23` and
  `## [0.4.7] - 2026-09-13` immediately above their entry blocks. Tag→content
  mapping proven from git, not memory: at tag `v0.4.7` (`625a5625`) the newest
  entry is W83; at `v0.5.0` (`8ef65d30`) the additions since are W1/W111/W89/
  W85; at `v0.5.1` (`e3c14f07`) the addition is W1b alone. Dates from
  `git log -1 --format=%ad` on each tag. Entry bodies verbatim.
- **Already cured before this commit (disclosed, not re-landed):** the
  three-`[Unreleased]`-banners and ordering half of the finding was folded by
  W-min25 (`144`-era entry, disk-verified at this tip): one `[Unreleased]` at
  the very top, the interleaved duplicates renamed
  `[0.5.3]`/`[0.5.2] — carried-forward notes`.
- **Zero artifact movement:** CHANGELOG only; `dist/` bytes untouched.

### Fixed — W-rMOP1 rider: claim-exchange cites re-anchored at hub `5b9de574` / server `0fa8f515`; header currency stamp re-cut — 2026-10-30

- **Trigger (R-CONTRACTS-01, from the `M-HUB-12` disclosure).** The hub claim
  refactor retired the per-guess `logFailedAuth` blocks and restructured
  `ClaimRequestHandler` / `ServerClaimController`, shifting the claim-code
  throw and `mapError` sites — the disclosure predicted ~4 lines; against the
  actual origin/master tips the drift is +76 to +170 (later claim-lane churn
  stacks on the disclosed removals). Re-anchored AT SOURCE (not by blanket
  delta) against FRESH clones of hub `5b9de574` and server `0fa8f515`, every
  emit re-read before taking its number — the shared sibling working trees
  carry live fixer lanes and were deliberately not consulted.
- **Cites moved (six comment blocks, the full claim-exchange cluster):**
  `claim.code_not_found` → throws at `ClaimRequestHandler` 288/326, 404 arm
  254-259 (anchor 256); `claim.code_expired` → throw 340, 410 arm 260-265
  (262); `claim.code_already_claimed` → throw 349, 409 arm 266-271 (268);
  `server.key_invalid` → the four JWK-structure throws 677/680/683/687, 400
  arm 296-301 (298); claim-route `auth.unauthenticated` → 200. The rider's
  three named cites plus its two same-file siblings — one physical drift,
  one honest unit; nothing outside the two claim files was touched.
- **Comment-only proof.** Bundles rebuild cmp-IDENTICAL
  (`phlix-contracts.js` `6c6039eb…`, `phlix-contracts.umd.cjs` `b1184fe7…`);
  the frozen trio holds byte-ident — `error-codes.json`
  `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes), `server-route-manifest.json`
  `915796837d38a77733c169996d97640c` (412 tuples), `mcp-scopes.json`
  `8c92c0703eae8a429c509ff16e0d185d`. `errors.d.ts` and the two bundle maps
  carry the docblock delta; `sourcesContent` moves only in the `errors.ts`
  entry and byte-matches disk. Parsed-cite census holds at 429.
- **Tripwire state (honest, disclosed).** `npm run verify:cites` against the
  fresh clone tips: before this entry `ok=361 problems=68`, after `ok=378
  problems=51` — the 17 greened coordinates are exactly the claim cluster.
  The 51 residuals (hub proxy/share/invite/mount churn, three mixed-file
  claim-controller cites in the `hub` section, two srv `SyncPlayManager`
  wraps) are pre-existing currency debt owned by the owner tag-wave full
  re-sweep, untouched here by scope, not introduced here. `test:run`
  **171/171** · eslint clean · `tsc --noEmit` clean.
- **No new tag, no version bump** — docblock/CHANGELOG/dist-re-derivation
  only; nothing a tag-pinned consumer resolves changes value.

### Fixed — W-min28 minors cluster: ES2019 build target (compatibility contract); README break-on-upgrade Record law + syntax-ceiling note; `sideEffects: false`; cite-walk symlink hardening — 2026-10-30

- **Compatibility target (fedev):** `vite.config.ts` pins
  `build.target: 'es2019'`, turning the bundle's syntax ceiling from an
  accident of the vite default into a mechanical guarantee — esbuild now
  LOWERS optional chaining and friends (pre-cure `dist/phlix-contracts.js`
  carried `?.` at :427). README Conventions states the ceiling for the TV
  webview consumers that load `dist/` directly. Bundles re-emitted
  (ES `43267ee2…` → `6c6039eb…`, UMD `453d2a1f…` → `b1184fe7…`, maps with
  them); both formats runtime-smoke-tested; the three byte-frozen JSONs
  re-verified UNCHANGED (`40c1da48…` / `91579683…` / `8c92c070…`).
- **Exhaustive-Record law (fedev):** README Conventions now documents the
  break-on-upgrade contract for `Record<…ErrorCode, …>` consumers — additive
  mints are minor bumps, consumers must add the new rows (or pin
  `Partial<…ErrorCode, …>` + default fallback), and a red type-check on the
  upgrade is by design. Release entries that move registry bytes carry this
  standing line (forward-only practice; history sections stay verbatim).
- **Tree-shaking honesty (fedev):** `package.json` declares
  `"sideEffects": false` — true for a constants + pure-functions package, and
  it stops Metro (mobile) paying the flattened-bundle retention tax.
- **Symlink recursion (seceng m3):** `walkPhp` in
  `scripts/check-error-cites.mjs` switched `statSync` → `lstatSync`: a
  symlinked directory cycle inside a sibling checkout previously crashed the
  dev tool with an uncaught `ELOOP` (probe-verified both sides); the walk now
  skips symlinked dirs and still reads symlinked `.php` files normally.

### Fixed — W-min27 minors cluster: README codecov-badge removal, `verify:cites` + Node-floor dev docs, three-artifact self-description; `exports` types-first; `verify:cites` anti-vacuity exit floor — 2026-10-30

- **Codecov badge (docmaint / writer, same defect twice):** the README badge
  advertised a Codecov integration that has never existed in this repo — CI
  uploads coverage to Codacy only (`ci.yml`). The badge line is deleted;
  standing up a real Codecov/Codacy-badge upload is a CI-lane decision, not a
  doc edit.
- **`verify:cites` discoverability (docmaint / fedev, same defect twice):** the
  README Development block now carries the command with its sibling-checkout
  precondition and its deliberate NOT-in-CI status, plus a line naming the
  build toolchain floor: CI builds on Node 24 while `engines.node >=18`
  describes the CONSUMABLE dist, not the vite-8 build.
- **Self-description (writer):** README intro, `package.json` `description` and
  the `src/index.ts` module docblock now name all three most-consumed artifacts
  — the estate error-code registry, the server route manifest, and MCP scopes —
  "shared across every Phlix client and both servers". `dist/index.d.ts`
  re-emitted for the docblock gutter only (bundles and sourcemaps carry no
  source comments — byte-ident); the three byte-frozen JSONs untouched
  (`40c1da48…` / `91579683…` / `8c92c070…` held).
- **`exports` condition order (fedev):** `"types"` moved FIRST in the `"."`
  object so node16/nodenext resolvers cannot fall through the JS conditions
  before seeing the declaration map.
- **Vacuous pass (seceng m2):** `scripts/check-error-cites.mjs` now exits 2
  when fewer than `MIN_VERIFIED_CITES` (400) cites were parsed at all — a
  `CITE_RE` grammar break can no longer "pass" by verifying nothing. Floor
  measured against 429 parsed (ok=364, problems=65) at this stamp; the 65
  drift reds are the owner-queued re-anchor wave input, untouched here.

### Fixed — W-min26 minors cluster: route-manifest authz-semantics cure (generator + generated header); README legend + Usage assumptions; errors.ts pending-promote tense; claimCode/hub-UI wording; SyncPlayRoom deprecation label — 2026-10-30

- **Manifest authz semantics (seceng m1):** `src/routeManifest.generated.ts` and the
  `scripts/generate-server-route-manifest.mjs` template that emits it now state what the
  list does NOT say: it records ROUTING at the recorded server commit, not authorization
  — runtime checks (maintenance, registration, auth, ownership, rate limits, schedules,
  subscriptions) all happen outside it, a listed entry never proves permission and an
  absent entry never proves non-service. "EVERY client route gate" is now "every client
  route EXISTENCE gate". The emitted JSON `$comment` stays un-rotated by design: the
  manifest md5 is byte-frozen for the cs#22 consumer cascade — comment rotation is a
  coordinated re-vendor leg, not a minors batch.
- **README (writer MIN-3/6/8):** new "Reading conventions" legend under Development
  glossing the notation the package uses throughout (`(+N)`, `#NNN`, `SNNN`, emit-wave
  tags, tripwire, mint, carrier, dual placement, stamp); the Quick-start example now
  states where `accessToken`/`sessionId`/`item` come from; the modules table marks
  `SyncPlayRoom` a deprecated alias (matching `src/SyncPlay.ts`'s `@deprecated`).
- **errors.ts tense (writer MIN-7):** the seven pending emit-wave notes ("the
  (server )emit-wave promotes it/them …") now read "will promote" — every one of those
  waves is still future (each site says clients match in `error` text until then); the
  landed past-tense forms ("was promoted by the server W2 emit-wave") are untouched.
  (writer MIN-8 sibling: `src/hub.ts` `ClaimResponse.claimCode` says what actually
  happens — the server owner pastes the code into the hub web UI; "portal" named
  nothing this estate serves.)
- **Measured:** vitest 14 files / 171 tests green (baseline-identical); eslint +
  `tsc --noEmit` clean; build ×2 deterministic; the canonical dist artifacts are
  byte-identical (`phlix-contracts.js` 43267ee2…, `phlix-contracts.umd.cjs` 453d2a1f…,
  error-codes `40c1da48…`, route-manifest `91579683…`, mcp-scopes `8c92c070…` — the
  frozen trio held); only docblock-carrying d.ts files and the two bundle maps
  (sourcesContent) moved. `verify:cites` unchanged at ok=364/problems=65 — the 65 are
  pre-existing currency drift against moved sibling trees, not introduced here.

### Fixed — W-min25 minors cluster: README install cure recorded; `[Unreleased]` structure folded; errors.ts currency header slimmed; dotted-name correction — 2026-10-30

- **README install idiom (cure `e39ed2b`, recorded here per this file's own
  "all notable changes" promise):** the Install section had instructed
  `npm install @phlix/contracts` for a package that is not published to the
  registry — a trap for exactly the tag-pinned consumers this repo serves.
  Corrected to the `github:detain/phlix-contracts#<tag>` form.
- **Notation correction (forward; history kept verbatim):** the pre-`v0.5.3`
  "two deferred mints" entry below prints
  `federation.leaf_hub_id_already_bound`; the registered wire value is the
  BARE `leaf_hub_id_already_bound` (the `v0.5.3` section spells it correctly)
  — the dotted federation-domain form has never existed on the wire and must
  not be pinned. Sanctioned prose spellings in this package: the wire value
  itself, or `DOMAIN.KEY` uppercase for registry coordinates. The
  `user.NOT_FOUND` entry comment carried the same defect class
  (`admin.user_not_found`; the admin-domain wire value is bare
  `user_not_found`) and is corrected in place.
- **CHANGELOG structure:** the live `[Unreleased]` now sits above
  `[0.5.3]` as Keep a Changelog prescribes (the file's own header claim);
  the two stale duplicated `[Unreleased]` headers that sat between released
  sections are renamed to carried-forward notes of `[0.5.3]` / `[0.5.2]` —
  the releases that actually shipped their content. Entry text untouched,
  verbatim (house rule).
- **`src/errors.ts` module header:** the append-only coordinate-currency
  narrative (twelve re-anchor eras re-narrated in full — duplicating the
  CHANGELOG, with visible gutter-indent accretion — net −168 lines)
  collapses to doctrine + ONE current stamp; the sweep forensics live in
  the CHANGELOG alone. The narrative had carried thirteen parsed cites of
  its own (two drifted `RelayProxyManager` follows + eleven passing
  spot-verification refs), retired with it: the `verify:cites` parsed
  census moves 442 → 429 accordingly.
- **Comment-only proof.** `src/errors.ts` and `dist/errors.d.ts` diffs are
  100% comment gutters (mechanical check: zero changed non-comment lines).
  Registry bytes frozen: `dist/error-codes.json` md5
  `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes); route manifest
  `915796837d38a77733c169996d97640c` (412 tuples) and `dist/mcp-scopes.json`
  `8c92c0703eae8a429c509ff16e0d185d` untouched. Bundles `dist/phlix-contracts.js`
  (`43267ee2…`) and `dist/phlix-contracts.umd.cjs` (`453d2a1f…`) rebuild
  cmp-IDENTICAL; `errors.d.ts` carries the −168 docblock-line delta (+11/−179,
  same disclosed class as the +31/+17 carries above). Maps: exactly the 857
  segments whose source is `../src/errors.ts` move by a uniform −168
  sourceLine delta (VLQ re-encode; genCol/sourceCol/nameIndex otherwise
  unmoved; non-errors.ts segments byte-ident; `sourcesContent` moves only in
  the errors.ts entry, byte-matching disk). One disclosed toolchain-era
  artifact rode the honest rebuild: the committed maps had been emitted with
  `names: []` while the CURRENT lock's toolchain materializes names (112
  entries, 266 nameIndex-bearing segments) — proven by a control rebuild at
  clean `e39ed2b` in a throwaway worktree BEFORE this commit's source edits,
  which moved the maps identically; the bundles and all three JSON mirrors
  are byte-stable across both eras, so nothing consumer-pinned depends on
  it. `dist/` re-derived here; aggregate md5 `ea8feca7df504edf2898d0a2dea61cb7`
  build ×2 deterministic.
- **Tripwire state (honest, disclosed).** `npm run verify:cites` against the
  EXISTING sibling working trees: at HEAD `ok=375 problems=67` (442), here
  `ok=364 problems=65` (429) — hub `0558d83e` / srv `3012bba9` (the latter
  the known local ghost-divergence tree, 4 paths dirty) have both moved
  since the stamped base `250486c`/`99eda9c0`; the 65 reds are pre-existing
  entry-currency debt for a separate re-anchor sweep (da06733 precedent),
  not introduced here. `test:run` **171/171** · lint clean · build green.
- **No new tag, no version bump** — docblock/CHANGELOG only; nothing a
  tag-pinned consumer resolves has changed (the `v0.5.3` line ships the same
  registry bytes as before this entry).

### Changed — docblock cites re-anchored at hub `250486c` / server `99eda9c0` (49 flagged drifts + 4 window-masked, SRV-HTTP handoff + hub lanes; tripwire 442/0) — 2026-10-15

- **Trigger: the SRV-HTTP lane's close report (tip `fa68f6ca`) handed off the
  re-anchor duty; executed as a full tripwire re-sweep.** The first run
  measured **ok=393 problems=49** (442 cites) against the sibling working
  trees; the report's own shift table was under-inclusive — the tripwire also
  caught drifts the handoff missed (srv `Workerman/HttpHandler.php` 194, hub
  `Application.php` 204, and the whole hub `ClaimRequestHandler.php` claim
  family from the R19/R20 hub-DB lanes), plus four **window-masked stale cites**
  the ±3 proximity check let pass on coincidental tokens (the bare `:688` and
  `:1875` follows in the syncplay comments). All 53 coordinates re-read at
  source, not by blanket delta.
- **Family moves.** srv `Core/Application.php` 429 emit 2827 to 2837 (SRV-HTTP
  reaper/throttle insertions above it; both the sweep-stamp narrative cite and
  the `common.RATE_LIMITED` entry re-anchored); srv `Workerman/HttpHandler.php`
  CSRF gate 194 to 203 (85c06de1 static-path denial); hub `Application.php` 429
  emit 204 to 237 (23a96bf/57b7d88); hub `ClaimRequestHandler.php` throws 205 →
  212, 232 to 248, 242 to 260, 249 to 267, and 455,458,461,465 to
  497,500,503,507 (85b1929 + 2b04edb claim transaction and audit arms — the
  four JWK throws are an identical +42 relocation); the srv
  `SyncPlayManager.php` family moved 626 to 636, 629 to 639, 688 to 698,
  780 to 790, 828 to 838, 833 to 843, 1042/1050/1055 to 1058/1066/1071,
  1403/1408/1413 to 1419/1424/1429, queue-cap guard 1240 to 1253 (literal
  riding 1256), create wrap 1790 to 1806, leave emit 1875 to 1914.
- **Join wrap semantic re-anchor (the one REWRITE, not relocation).** The
  server R17-04 lane restructured the join tail: the `$result['error_code'] ??
  'syncplay.join_failed'` wrap is now the `$errorCode` local at line 1865,
  with the per-connection password-throttle arm rejecting-closing inline
  above the final send — the cite follows the wrap decision, and the legacy
  `JOIN_FAILED` entry comment gained a literal `syncplay.join_failed` anchor
  because the SCREAMING word no longer occurs near the wrap line.
- **Mid-sweep tip move, disclosed.** The server tree advanced `d8cce76c` to
  `99eda9c0` while the sweep ran (a sibling PSR-12 debt pass shifted the leave
  emit 1910 to 1914); every coordinate was re-verified against the stamped
  tips with both trees clean before commit.
- **Comment-only proof.** `src/errors.ts` diff has **zero changed lines
  outside comment gutters** (mechanical census). Registry bytes frozen:
  `dist/error-codes.json` md5 `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes);
  route manifest `915796837d38a77733c169996d97640c` (412 tuples) and
  `dist/mcp-scopes.json` `8c92c0703eae8a429c509ff16e0d185d` untouched.
  Bundles `dist/phlix-contracts.js` (`43267ee2…`) and
  `dist/phlix-contracts.umd.cjs` (`453d2a1f…`) rebuild cmp-IDENTICAL;
  `dist/errors.d.ts` comment-stripped identical (raw delta = the +31
  docblock-line carry). Maps churn is pure VLQ source-line re-encode: both
  `.js.map` and `.umd.cjs.map` move exactly the 857 segments whose source is
  `../src/errors.ts` by a uniform **+31** sourceLine delta — zero other-field
  changes across all segments (genCol/sourceCol/nameIndex verified),
  non-errors.ts segments byte-ident; `sourcesContent` moves only in the
  errors.ts entry, byte-matching `src/errors.ts`. `adcacab`/`6519b53`
  precedent class.
- **Gates.** `npm run verify:cites` **ok=442 problems=0** exit 0 at hub
  `250486c` / srv `99eda9c0` · lint clean · `test:run` green ·
  `npm run build` re-derived dist (post-build the only dist churn is the
  comment-carry class above).

### Changed — docblock cites re-anchored at hub `8aba9c9` / server `e55e0ee0` (3 drifts, B2 provider-parity lane; tripwire 442/0) — 2026-10-07

- **Trigger: the tripwire fired as designed.** After the server B2
  provider-parity merge, `npm run verify:cites` measured **ok=439
  problems=3** at hub `8aba9c9` / srv `e55e0ee0` — exactly the three
  `provider`-family cites on `srv AuthProviderController.php`. All three
  drifted cites re-anchored; every other cite re-ran green unchanged at
  these tips.
- **All three drifts are pure relocations, re-read at source (not blanket
  delta).** Each cited statement is byte-unchanged — only its line moved:
  the enable-path 409 `'not_configured'` emit `143` to `154` (a +11
  zero-transaction design docblock inserted above it in `enableProvider`),
  the `unknownProvider` helper's 404 `'unknown_provider'` emit `226` to
  `264`, and the `getConfigSchema` registry-miss 404 `'provider_not_found'`
  emit `246` to `284` (both +38: the disableProvider B2 docblock and the
  restructured guard arm above them). The old coordinates matched the
  handoff's claims exactly.
- **Moved vs wrapped, stated honestly.** The disable refusal envelopes
  (422 `AuthMethodLockoutException` arm, 500
  `AuthMethodGuardCheckFailedException` arm) were WRAPPED in the new `guardAndPersist` protocol, not
  relocated — the 422 body lines are byte-identical, the arm restructured
  around the typed exception — and no registry cite rides them, so nothing
  changed doc-side there. No new `provider.not_configured`-style emit sites
  needed citing: `e55e0ee0` adds no new wire-code emitters (scope: comment
  currency only).
- **Stamped base.** Module-header currency stamp extended; base moves from
  hub `e5f5dd9` / srv `759b0a79` to hub `8aba9c9` / srv `e55e0ee0`. Hub
  `FederationController.php` is byte-unchanged since `e5f5dd9` (the only
  hub merges since are the SUPPLEMENTAL_META retirement and
  ServerProxyController doc prose — neither carries a registry cite).
- **Comment-only proof.** `src/errors.ts` diff is 100% docblock lines
  (mechanical census: zero changed lines outside comment gutters).
  Registry bytes frozen: `dist/error-codes.json` md5
  `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes); route manifest
  `915796837d38a77733c169996d97640c` (412 tuples) and
  `dist/mcp-scopes.json` `8c92c0703eae8a429c509ff16e0d185d` untouched.
  Bundles `dist/phlix-contracts.js` (`43267ee2…`) and
  `dist/phlix-contracts.umd.cjs` (`453d2a1f…`) rebuild cmp-IDENTICAL;
  `dist/errors.d.ts` comment-stripped identical (its raw delta is the +17
  docblock-line carry, same class as `53b5d7a`'s +13/+5). Maps churn is
  pure VLQ source-line re-encode: both `.js.map` and `.umd.cjs.map` move
  exactly the 857 segments whose source is `../src/errors.ts` by a uniform
  +17 sourceLine delta — zero other-field changes across all segments
  (genCol/sourceCol/nameIndex verified), non-errors.ts segments byte-ident;
  `sourcesContent` moves only in the errors.ts entry, exactly matching
  `src/errors.ts`. `0be4146`/`6519b53` precedent class.
- **Gates.** `npm run verify:cites` **ok=442 problems=0** exit 0 at hub
  `8aba9c9` / srv `e55e0ee0` · lint clean · `test:run` **171/171** ·
  `npm run build` re-derived dist (post-build the only dist churn is the
  comment-carry class above).

### Added — docs: `provider.not_configured` gains its hub-side cite at the `guardFederationDisabled` helper (tripwire 440 → 442/0) — 2026-10-07

- **Decision resolved — this entry supersedes and closes the deferral
  flagged in `6519b53` ("Scope honesty" bullet of the 2026-10-03 entry
  below, kept verbatim as history per the forward-correction precedent).**
  That sweep deliberately left uncited hub `98a10ca`'s new
  `provider.not_configured` emitter — the `guardFederationDisabled` gate
  the eleven FederationController mutators funnel through — pending a
  semantic re-vendor call. Owner-ratified option A2 resolved it: cite
  the helper.
- **Helper cite, call-site enumeration rejected.** The
  `provider.NOT_CONFIGURED` entry docblock now reads
  `hub FederationController.php:94` (the `guardFederationDisabled`
  signature) plus `:100` (its 409 emit line). All eleven
  FederationController mutators funnel through this single guard (the
  twelfth mention is the constructor seam, not an emit), so the helper
  is cited once instead of the call-sites — a future mutator insertion
  costs zero tripwire churn by construction.
- **Module-header currency stamp** extended with the resolution note and
  the new stamped base, hub `e5f5dd9` / srv `759b0a79`. Provenance of
  the base moves: hub `FederationController.php` is byte-unchanged
  between the `5a048a6` stamp and `e5f5dd9` (`git log` over the file is
  empty), and the lone server merge since `f4326191` is the phlix-shared
  v0.51.0 vendor re-vendor (no `src/` changes, zero cite impact) — every
  prior cite re-ran green unchanged at the newer tips.
- **Comment-only proof.** `src/errors.ts` diff is 100% docblock lines
  (mechanical census: zero changed lines outside comment gutters).
  Registry bytes frozen: `dist/error-codes.json` md5
  `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes) untouched.
- **Gates.** `npm run verify:cites` **ok=442 problems=0** exit 0 at hub
  `e5f5dd9` / srv `759b0a79` · lint clean · `test:run` counts and
  dist-identity evidence recorded in the lane report; `0be4146`/`6519b53`
  precedent class (bundles cmp-identical, d.ts comment-stripped
  identical, maps churn are pure VLQ source-line re-encodes).

### Changed — docblock cites re-anchored at hub `5a048a6` / server `f4326191` (74 drifts; tripwire 440/0) — 2026-10-03

- **Trigger: the tripwire fired as designed.** After the hub W5 and server
  F7/W4 merges `npm run verify:cites` measured **ok=366 problems=74** (was
  440/0 at hub `df39fc9` / srv `4f06573a`). Drift sources, all additive
  insertions above cited lines: hub `98a10ca` (W5 Phase-6 — the
  federation.enabled resolver, the `guardFederationDisabled` helper and the
  per-mutator guards shifted FederationController cites +33 to +77,
  InviteLinkController +27/+36, LibraryShareController +9,
  ServerClaimController +6, ClaimRequestHandler +43/+56), server `1f8a09cc`
  (F7 auth-method toggles — the three AuthProviderController cites +19,
  +51, +51) and server `f4ac242f` (W4 header settings — HttpHandler
  CSRF-gate cite +12).
- **74 anchors re-anchored, per family:** FederationController 35 (incl.
  the eight leaf-hub-id mentions across the module-header f44275f stamp and
  the `LEAF_HUB_ID_ALREADY_BOUND` entry: parse sites 274→311 and 356→397,
  409 conflict 378→419), InviteLinkController 12, LibraryShareController
  12, ClaimRequestHandler 8 (throws 162/189→205/232, 199→242, 206→249,
  399/402/405/409→455/458/461/465), ServerClaimController 3 — with the
  `(400 arm 166-171)` span re-derived from the arm's six-line shape to
  172-177 (the neighbouring 404/410/409 arm spans sit above the insertion
  point and held unchanged) — AuthProviderController 3 (124→143, 175→226,
  195→246) and Workerman/HttpHandler 1 (182→194).
- **Method: diff-mapped, not blanket-delta.** Every new coordinate comes
  from a difflib old→new line map of the cited FILE between the previous
  stamped base and the current tip, requiring the cited statement text to
  survive verbatim at the mapped line — then the leaf-hub-id sites and both
  ServerClaimController arm clusters were additionally re-read in place to
  disambiguate identical token lines. This mattered: the tool's
  nearest-token hints pointed at ADJACENT emit sites for several cites (e.g.
  cite 795 hint "nearest :810 (+15)" while the true bindPeer-response site
  moved +69 to 864), exactly the window-mask failure class the `256aa25f`
  sweep logged. Zero cites reported MISS; no semantics changed, position
  only.
- **Mid-sweep base move recorded honestly.** The hub tip advanced
  `8a8780c` → `5a048a6` (FederationPeerManager docs-truth pass) while this
  sweep ran; `git diff 8a8780c..5a048a6` over the five cited hub files is
  EMPTY, so every anchor holds unchanged at the newer tip and `5a048a6` is
  the stamped base (module header carries the note).
- **Scope honesty.** `98a10ca` also introduced NEW `provider.not_configured`
  emitters hub-side (`guardFederationDisabled` across 11 federation
  mutators). The registry already carries that value and this is a
  comment-only currency sweep — no cite was added for the new emit sites;
  that is a future semantic re-vendor call, not docs currency.
- **Comment-only proof.** `src/errors.ts` diff is 100% docblock lines
  (changed-line census: every added/removed line matches a comment gutter).
  Registry bytes frozen: `dist/error-codes.json` md5
  `40c1da48787f37d00a6fc9af6c64a1ac` (204 codes) unchanged before/after.
  `npm run build` (tsc --noEmit + vite + declaration emit + all three emit
  scripts) → 30 of 33 dist files byte-identical; `dist/phlix-contracts.js`
  and `dist/phlix-contracts.umd.cjs` cmp-IDENTICAL; `dist/errors.d.ts`
  comment-STRIPPED is byte-identical (doc comments re-embedded only); the
  two `.map` files churn in exactly 2 tokens each, both pure VLQ
  source-LINE-delta re-encodings (`C8K1B`→`CiM1B`, `C71Ca`→`Ch3Ca`) with
  6,303/6,285 tokens identical — the `0be4146` precedent class.
- **Gates.** `npm run verify:cites` **ok=440 problems=0** exit 0 at hub
  `5a048a6` / srv `f4326191` · `npm run lint` clean · `npm run test:run`
  **171/171** (measured this lane) · registry md5 re-checked on disk.

### Fixed — prose-currency: `54977ea`'s commit message mislabeled the comment-only proof instrument as esbuild — actual proof surface was vite build + d.ts strip — 2026-10-03

- **What was said.** The `54977ea` commit message claimed "Comment-only
  proof: `esbuild --minify` of `src/errors.ts` byte-identical HEAD vs
  working". This repo has no standalone esbuild step: `npm run build` is
  `tsc --noEmit && vite build && tsc --declaration --emitDeclarationOnly`
  plus the emit scripts (`package.json`), and esbuild is present only
  transitively as a vite dependency. Commit messages are immutable, so the
  correction is recorded forward here.
- **What stands.** The comment-only claim itself stands, independently
  evidenced by the same commit's other recorded facts: the registry stayed
  byte-frozen (`dist/error-codes.json` md5 `40c1da48787f37d00a6fc9af6c64a1ac`,
  204 codes), `dist/phlix-contracts.js` was byte-identical, and the real
  instrument was the reproducible `vite build` plus the strip-comments diff
  of `dist/errors.d.ts` (maps churning only in embedded sourcesContent
  comments) — the classification the entry below already carries.
- **No fictional prose in repo files.** `src/errors.ts` header and
  `scripts/check-error-cites.mjs` header grepped for esbuild-instrument
  prose: zero occurrences estate-wide (`grep -rn esbuild` over
  `src/ scripts/ CHANGELOG.md package.json` hit nothing before this entry) —
  the mislabel never propagated out of the commit message. CHANGELOG-only
  correction; no source, dist, or registry change.
- **Gates.** `npm run verify:cites` **440/0** re-run with the hub sibling at
  `df39fc9` (hub's newest commit is a test-file docblock carrying no cited
  coordinate — zero cite drift) · registry md5 re-checked on disk.

### Changed — docblock cites re-anchored at hub `256aa25f` / server `c42e166a` (tripwire 440/0)

- **Trigger: docs-currency sweep against the advanced sibling tips.** The
  standing tripwire reported `ok=420 problems=13` since the siblings moved
  past the previous stamp (`433/0` at hub `56e36d9` / server `da430a9d`).
  Cause: hub `7748d79` (RequestContext retirement) shifted the
  `AuthMiddleware.php` trio −5, and hub `3843f8b` + `256aa25f`
  (ServerProxyController doc expansions, +23 and +11 net) pushed the whole
  proxy cite family +34 uniform; server `43b04158` (collections
  ownership) moved the 429 `rate_limited` emit from `Core/Application.php`
  2842 to 2827. All 13 spans were re-read at source per the `480ba9f`
  precedent (not blanket offsets): the `proxy.scope_denied` pair re-derived
  to 1078/1093 despite the tripwire's nearest-token hint pointing at 1078
  twice, and two window-masked cites inside unchanged files surfaced by the
  ±3-line heuristic (`RelayProxyBridge.php` 313→315, hub
  `Application.php` 203→204) were corrected alongside the server 429
  re-anchor to :2827 — thirteen problems, fifteen coordinate moves.
- **Header stamp.** The COORDINATE CURRENCY paragraph now records hub
  `256aa25f` / server `c42e166a` and the drift attribution above; the
  parsed cite count rose 433 → 440 because the stamp itself carries seven
  new current-state colon-cites (the unchanged-neighbor spot-checks
  re-verified in place: srv `AuthMiddleware.php:62`, hub
  `McpController.php:352`, `RelayProxyManager.php:554,696`,
  `SubdomainController.php:128`, plus the `scope_denied` pair anchor and
  the server 429 site). Historical coordinates stay colon-less prose so
  they never load on the tripwire.
- **Comment-only proof.** Strip-comments diff of `src/errors.ts` shows zero
  changed non-comment lines; the registry stays frozen at
  `dist/error-codes.json` md5 `40c1da48787f37d00a6fc9af6c64a1ac`
  (204 codes), `dist/errors.js` byte-identical, and `dist/errors.d.ts` /
  maps churn only in source-embedded comments (VLQ line-offset re-encode),
  exactly the `bcb6bab` classification.
- **Gates.** `npm run verify:cites` 440/0 at hub `256aa25f` /
  server `c42e166a` · `npm run build` reproducible with a clean
  `git status --porcelain` afterwards · `npm run test:run` 171/171 · lint
  clean.

### Changed — docblock cites re-anchored at server `da430a9d` (tripwire 433/0 at hub `56e36d9`) + stale RESERVED test wording flipped to LIVE

- **Trigger: docs-currency sweep against the advanced sibling tips.** Server
  `1ef503b7` (MED-2 syncplay room-visibility) shifted the whole
  `SyncPlayManager.php` cite family (inner-path, carrier-fallback, queue-cap
  and legacy SCREAMING anchors, +10 to +70 per site) and, together with
  `da430a9d` (LiveTV parental gate), moved the 429 `rate_limited` emit to
  `Core/Application.php:2842`. All 55 flagged spans were re-read at source
  at server tip `da430a9d` (not by blanket delta; the stale pending-drift
  `(+11)/(+7)/(+4)` annotations retired per the `480ba9f` precedent); every
  hub cite re-ran green unchanged at hub tip `56e36d9`. The three historical
  stamp lines that narrated the 2026-09-29 and deferred-mint sweeps had
  their coordinates colon-faded (prose, not live cites) so the tripwire
  keeps verifying only current-state claims.
- **`test/errors.test.ts` wording flip:** the queue-cap suite title and the
  TWINS-map comment still said `RESERVED … stretch` — stale since `0be4146`
  flipped `syncplay.queue_limit_exceeded` LIVE (emit shipped at srv
  `7baa398a`). The row's exclusion from `SYNCPLAY_ERROR_CODE_TWINS` stands;
  its reason is now truthfully "LIVE, never a SCREAMING twin". Assertions
  untouched (status-independent).
- **Comment-coordinate + test-wording only:** census holds 204 codes /
  37 domains; `dist/error-codes.json` byte-frozen md5
  `40c1da48787f37d00a6fc9af6c64a1ac` re-proven after regen;
  `errors.d.ts`/sourcemaps regenerate as comment-line diffs (bundle `.js`
  byte-identical). Header COORDINATE CURRENCY narrative carries the
  `da430a9d`/`56e36d9` stamp.
- **Gates:** `npm run verify:cites` exit 0 (**433** cites, 0 problems at hub
  `56e36d9` / srv `da430a9d`), `npm run test:run` **171/171**, `lint` clean,
  build re-derives `dist`. No new tag — registry bytes unchanged; tagging
  remains owner-gated.

### Changed — docblock cite only: srv `rate_limited` re-anchored at server `e1f1fa05` (tripwire 443/0 at hub `ccefe28`)

- **Trigger: hub federation channel-bridge lane ran the
  `verify:cites` tripwire against its new hub tip.** Hub `ccefe28` (the
  cross-process master-push channel bridge) moved zero cited hub lines —
  every FederationController/hub cite re-read green unchanged. The lone
  drift was inherited from the sibling **server** checkout having advanced
  `7baa398a` → `e1f1fa05` (device-M1 casting register): the `+33` net lines
  above the rate-limit helper pushed
  `common.RATE_LIMITED`'s srv cite `Core/Application.php:2805` to `:2838`
  (the 429 emit line — re-read at source; nearest-token drift report said
  `+19 vs cited span` to the docblock at :2824, and the emit, not the
  docblock, is what the header convention cites, matching the pre-move
  anchor's semantics). The header's COORDINATE CURRENCY narrative carries
  the ccefe28/e1f1fa05 stamp.
- **Zero wire/registry movement.** One comment coordinate: census holds at
  **204 codes / 37 domains**; `dist/error-codes.json` byte-frozen — md5
  `40c1da48787f37d00a6fc9af6c64a1ac` re-proven after regen. Committed
  `errors.d.ts`/sourcemaps regenerate from the docblocks only (comment
  lines; the bundle `.js` stays byte-identical). `npm run verify:cites`
  exits **0** (443 cites, 0 problems) at hub `ccefe28` + server `e1f1fa05`;
  `npm test` **171/171**. **No new tag** — nothing consumers pin has
  changed; the next tag remains an owner-gated decision.

### Changed — docblock wording only: deferred-mint pair flipped RESERVED → LIVE (hub `f44275f` + server `7baa398a`)

- **Trigger: the two v0.5.3 deferred mints landed on the wire.** Hub
  `f44275f3bb1bbf1eb5ccb16a55e8bd2ae3d831b0` flipped all three `leaf_hub_id`
  sites onto the dedicated `leaf_hub_id_already_bound` — the malformed-UUID
  400 parse sites at hub FederationController.php:274 (`createPeer`) and
  :356 (`bindPeerLeafHubId`), plus the 409 already-bound conflict at :378 —
  re-read from the sibling checkout at the tip before writing. Server
  `7baa398ad81532c8560668bd8d3ca01e357a4132` switched the playback-queue cap
  at srv SyncPlayManager.php:1230 to emit `syncplay.queue_limit_exceeded`,
  with the group-count cap keeping `syncplay.group_limit_reached` at :676 —
  the documented split. The doc-side flips follow the code (fe9b9ef
  precedent shape): the two entry docblocks, the syncplay domain docblock
  (now ALL EIGHT rows LIVE), header CONTENTS #3, the `GROUP_LIMIT_REACHED`
  queue-cap stretch note, the `SyncPlayErrorCode` vocabulary line and the
  `SYNCPLAY_ERROR_CODE_TWINS` absence rationale now state the shipped truth;
  the COORDINATE CURRENCY header carries the f44275f/7baa398a stamp and its
  stale "now ride the `invalid_request` generic" clause was re-tensed to the
  f30e8a7-era past.
- **Zero wire/registry movement.** Docblock-only: no code added, renamed or
  removed — census holds at **204 codes / 37 domains**.
  `dist/error-codes.json` byte-frozen — md5
  `40c1da48787f37d00a6fc9af6c64a1ac` proven pre/post regen; committed
  `errors.d.ts`/sourcemaps regenerated from the docblocks only (diff is
  100% comment lines; the bundle `.js` stays byte-identical — JSDoc does not
  emit into JS). `npm run verify:cites` exits **0** against hub `f44275f` +
  server `7baa398a` (431/0 pre-flip → **443/0** post-flip; the added cites
  are the three hub emit sites and the :676/:1230 split named in the new
  wording). **No new tag** — nothing consumers pin has changed; the next
  tag remains an owner-gated decision.

## [0.5.3] — carried-forward notes (batch 2)
> Re-bannered forward-only at the `v0.5.4` cut (2026-11-02): these bodies
> shipped in `v0.5.3` — every entry below is an ancestor of the tag commit
> `430981e` (`git merge-base --is-ancestor` proven at this prep) — but rode
> under the `[Unreleased]` banner because the tag prep left them there.
> Entries kept verbatim per the house history rule; the `## [0.5.3]`
> summary further below stays the authoritative release note for them.
> (Batch 1 of this class was renamed by W-min25 — its header sits under
> the `## [0.5.3]` section.)

### Changed — route-manifest regen #35: CONTENT 410→412 tuples at server `758f9149` + cite-currency re-stamp

- **Trigger: phlix-server master advanced `730e55b7` → `758f9149`.**
  Regenerated `src/routeManifest.generated.ts` + the committed dist with the
  repo's own `scripts/generate-server-route-manifest.mjs` against the live
  server checkout. CONTENT regen: the two book-progress rails added by the
  server's M-6 commit (`GET|POST /api/v1/books/{id}/progress`) lift the
  Application guard inventory 373→375; the WebPortal table is byte-identical
  across the span and the shared overlap holds at 11, so the union grows
  410→412 `[method, path]` tuples. The empirical tuple diff is EXACTLY those
  two additions — zero removals, zero other movement — confirming the span's
  remaining manifest-file commits (the L-1/L-2 route gates, the music/scan
  middleware move) changed only the ` -> Handler [Middleware]` annotations the
  generator strips.
- **Test pins rotate in the same commit** (regen #34 precedent): provenance
  sha, source/total counts, and the byte-freeze md5 re-pinned to the new
  committed artifact. The cs#47 merge-ritual survival token deliberately does
  NOT rotate: it is a PAIR with the hub-side const and marks the wave in which
  consumers re-vendored together — a contracts-only regen leaves the vendored
  downstream bytes untouched, so the pair advances only in a coordinated
  re-vendor leg.
- **Consumers verified unperturbed.** Every downstream master gate
  (phlix-ui `routeGate.api.test.ts`, tizen `routeManifest.gate.test.ts`,
  mobile/roku vendored JSON, hub's S280 parity fixtures) reads a VENDORED copy
  pinned at the v0.5.2-era bytes (md5 `06ce7ec9…`) — no repo's tests read
  `dist/server-route-manifest.json` from a sibling contracts checkout, so the
  new bytes are master-only until the next release tag (no-retag standing).
  The only sibling reads in this lane are this repo's own `verify:cites`
  against the server checkout.
- **Cite currency: no drift, header re-stamped.** `npm run verify:cites`
  exits 0 — 431 cites, 0 problems — at hub `db7ea738` / server `758f9149`:
  neither post-L-bundle security merge (admin-gated `/app/library/scan` SPA
  route; `isAdminUser` ACTIVE-admin predicate) moved a cite-referenced file
  beyond the ±3 window. The COORDINATE CURRENCY header now stamps that state.
- **Zero registry movement** — census holds at 204 codes / 37 domains;
  `dist/error-codes.json` byte-frozen (md5 `40c1da48787f37d00a6fc9af6c64a1ac`
  proven pre/post). `errors.d.ts` / sourcemaps regenerated docblock-only.
  **No new tag** (02a306e / 480ba9f precedent).

### Changed — docblock cites only: srv L-bundle hygiene re-anchor at `b3aece4e`

- **Trigger: server `b3aece4e530d3f721d3f8196d0ab86597305375e`** (L-bundle
  security hygiene: `/system/info` fingerprint drop, library-paths admin gate,
  HubJwtMiddleware deletion, cast 500 sanitization, CSP guard/prose, router
  debug-log removal, M-3 fastpath twin).
- **`hub.jwt_invalid` cite re-pointed.** L-5 deleted the dead-wired
  `HubJwtMiddleware` (its `:73` emit site is gone); the cite now names the two
  live emitters verified at source: `AccountLinkController.php:432,444` and
  `HubTokenController.php:91`. The code itself stays LIVE — no registry move.
- **Four cites line-shifted by server insertions and were re-read at source:**
  `stream.limit_exceeded` (`StreamLimitMiddleware.php:113-117→139-143`,
  `PreRouterFastPaths.php:569-575→580-582` — the synthetic-bucket extraction
  and twin rework shifted the emits), `profile.not_found`
  (`StreamLimitMiddleware.php:88-91,95-98→93-96,100-103` tightened even where
  the ±3 window still passed, `PreRouterFastPaths.php:597-602→608-610`),
  `library.delete_all.confirm_required` (`LibraryController.php:965→990`, the
  L-4 admin-gate insertions above it) and `rate_limited`
  (`Core/Application.php:2741→2805`; all shifts re-derived from the tree at
  `b3aece4e`).
- **Zero registry movement** — census holds at 204 codes / 37 domains;
  docblock-only, `dist/error-codes.json` byte-frozen (md5
  `40c1da48787f37d00a6fc9af6c64a1ac` proven pre/post regen). `errors.d.ts` /
  sourcemaps regenerated from the docblocks (comment lines only). COORDINATE
  CURRENCY header re-stamped — the stamp paragraph itself now carries the
  `AccountLinkController.php:432,444 · HubTokenController.php:91` spans, which
  the tripwire counts and verifies (that is the +3 vs the 428 at `480ba9f`:
  431 cites, 0 problems). **No new tag** (02a306e /
  480ba9f precedent).

### Changed — docblock cites only: hub FederationController re-anchored at f30e8a7

- **Trigger: hub `f30e8a7a62a3ab1392214b12dcf76f9589c28c8e`.** The
  FederationController unregistered-`invalid_leaf_hub_id` fix reworked
  `badRequest()`: the two malformed-UUID 400 sites now emit the registered
  generic `invalid_request` with the condition in a free-form `reason`
  (409-sibling precedent in the same controller). The inserted docblock
  comments shifted every later emit — +3 lines from line 268, +5 from
  line 351.
- **25 cite spans re-anchored from source, not by the blanket delta.** The
  17 spans the `verify:cites` tripwire flagged (all +5) now read the true
  hub coordinates; additionally swept the 7 spans in the 268–354 band the
  ±3 window only masked at exactly +3 (`invalid_url` second site
  288→291, `missing_url` 275→278, `missing_public_key` 279→282,
  `missing_name` 283→286, `peer_url_exists` 296→299, `peer_key_exists`
  305→308, `missing_peer_id` 344→347), and the
  `leaf_hub_id_already_bound` 409 anchor 373→378, which passed only
  because `invalid_request` recurs beside the stale coord. Three spans
  confirmed unmoved (`invalid_body` 106, `invalid_role` 123, `invalid_url`
  first site 139); their stale pending-drift "(+N)" annotations — prose
  the tripwire never parses — are retired with the re-anchor.
- **`leaf_hub_id_already_bound` RESERVED docblock made current.** The mint
  entry described only the 409 bind conflict; f30e8a7 unified the whole
  leaf_hub_id family onto the generic+reason shape, so the docblock now
  names the two 400 parse sites (274, 356) alongside the 409 site (378)
  and records the dropped literal as never-registered. The deferred-mint
  emit-switch note now covers the family.
- **Zero registry movement.** Census holds at 204 codes / 37 domains;
  docblock-only, so `dist/error-codes.json` is byte-frozen vs `7fc864c`
  (md5 `40c1da48787f37d00a6fc9af6c64a1ac` proven pre/post regen — the
  202-code `b919…` hash was superseded by the 7fc864c mints).
  `errors.d.ts`/sourcemaps regenerated from the docblocks (diff is
  comment lines only). COORDINATE CURRENCY header re-stamped at hub
  `f30e8a7` / srv `9e765895` (tip-at-run-time; no srv cite moved under the
  post-`62923c92` websocket-doc commits). `npm run verify:cites` exits 0
  (428 cites, 0 problems — 426 plus the two honest new sites in the
  RESERVED docblock). **No new tag** — nothing consumers pin has changed
  (02a306e precedent).
- **Post-review method-name fix:** the RESERVED docblock's `:274` site now
  reads `createPeer` (hub :250) — the hub has no `registerPeer`.

### Added — two deferred mints: `leaf_hub_id_already_bound` + `syncplay.queue_limit_exceeded` (census 202 → 204)

- **`federation.leaf_hub_id_already_bound` (RESERVED).** The hub
  FederationController leaf-hub-id bind conflict (409 at hub
  FederationController.php:373) currently emits the registered generic
  `invalid_request` with the condition in the `reason` field; the entry
  docblock records the site and the emit-switch note — the hub flips the
  literal when the next contracts release pins this vocabulary.
- **`syncplay.queue_limit_exceeded` (RESERVED).** The playback-queue cap
  (srv SyncPlayManager.php:1230) today stretches `syncplay.group_limit_reached`
  onto it; the entry splits the two conditions with the same deferred-mint
  note, and the `syncplay.group_limit_reached` docblock gained the honest
  `:1230` stretch cite. The row is deliberately absent from
  `SYNCPLAY_ERROR_CODE_TWINS` (it splits a dotted condition, not a SCREAMING
  legacy value); the map's totality is now expressed against the new
  `SyncPlayLegacyTwinErrorCode` (`Exclude` of the queue-cap row, documented).
- **Cite corrections from the 5b8305a review:** `peer_not_found` gained its
  sixth emit site — re-derived at hub `8a5dc12`: sites 358/410/458/514/605/917,
  cite `(+4)` → `(+5)`; module-header COORDINATE CURRENCY re-stamped with the
  tripwire re-run at hub `8a5dc12` / srv `c11bd4ac`.
- **Dist moves INTENTIONALLY this time:** `dist/error-codes.json` 202 → 204
  codes (ordered insertion; every existing position untouched), `errors.d.ts`
  + bundles regenerated. Test pins updated by measurement: exact-count
  202 → 204, federation and syncplay ordered-list pins extended; suite holds
  171/171. `npm run verify:cites` exits 0 (426 cites, 0 problems) against
  hub `8a5dc12942dd37b6a9154321b8af6414bbba6bfb` + srv
  `c11bd4ac19809fbd58231be2ade89c4d78bf60e9`.
- **No tag, no version bump** (additive-master precedent of `884e261`:
  registry growth lands on master; the release tag follows when the mint
  cascade is scheduled). Consumers' content pins stay at `#v0.5.2` (202-code)
  until the re-tag; the fixture-pin cascade (hub/server/client censuses that
  byte-pin the JSON) lands with the release tag, NOT with this commit.

### Changed — coordinate sweep only: 82 drifted cites re-anchored at hub `14a8a55` / srv `9d3e92b2` (2026-09-29)

- **Trigger: hub H-4/H-5 federation rework + server queue-cap/password-gate
  lanes** moved the error-emit files below the previous stamps (hub
  `b83639fa`, srv `9b2394ee`). `npm run verify:cites` fired on 82 cites; each
  was re-anchored by re-reading the emit site in the sibling checkouts: 40
  srv SyncPlayManager.php cites (trio carriers 1588/1627/1659 →
  1720/1773/1805, inner-path 621/702/741/745 → 676/768/816/821, the legacy
  SCREAMING set to their post-lane lines), 27 hub FederationController.php
  cites (post-rework region deltas +13/+31/+41/+106/+122/+129), 3 hub
  AuthMiddleware (+4), 3 hub ClientMountController (+13), 4 hub
  RelayProxyManager (+20/+74 — `server.no_tunnel` anchored on the emit at
  :251, not the comment at :239 the tripwire first surfaced), 1 srv
  Core/Application.php `rate_limited` (2731 → 2741) and the
  EnrollmentJwtMiddleware entry, whose docblock now describes the rework's
  `unauthorized()` → `invalidToken()`/`expired()` split routing with the
  current gate/helper coordinates.
- **Honesty re-anchors (drifted but window-absorbed, not flagged):** 9 hub
  InviteLinkController cites (+3), 3 hub RequestController cites (296/352/384
  → 299/355/387) and 3 srv AuthController cites (194/264/336,354 →
  195/265/337,355) in files that also changed since the stamp — every one
  re-read at the current tips.
- **Zero registry movement.** Docblock comments only: 202 codes / 37 domains;
  `dist/error-codes.json` byte-frozen (md5 `b919685d3816940fc76f2f67c9b9eee2`
  proven pre/post); `errors.d.ts` + source maps regenerated docblock-only.
  `verify:cites` exits 0 (420 cites, 0 problems) against hub `14a8a5574f9db2d605efff19823b3ec2da198713`
  + srv `9d3e92b2a8c87d78851d06333e9d208aa20533d2`; full build + 171/171 tests
  green. No tag.

### Changed — docblock wording only: syncplay `_failed` trio flipped RESERVED → LIVE

- **Trigger: server PR #798 merged at `9b2394eea631739dff8f6e039d50f910c4304d97`.**
  The three carrier fallbacks in SyncPlayManager.php now emit the dotted
  registry twins — `syncplay.create_failed` at srv SyncPlayManager.php:1588,
  `syncplay.join_failed` at srv SyncPlayManager.php:1627 and
  `syncplay.leave_failed` (direct) at srv SyncPlayManager.php:1659 — all
  re-read from a read-only server checkout before writing. The doc-side flip
  follows the code: header CONTENTS #3 and the syncplay domain docblock now
  state ALL SEVEN twin rows LIVE with the new evidence coordinates (+2/+4/+7
  line drift from the blessed pre-flip cites, stamped honestly in the
  COORDINATE CURRENCY header); `SYNCPLAY_ERROR_CODE_TWINS` status updated
  accordingly.
- **Legacy SCREAMING trio marked with honest status.** `CREATE_FAILED`/
  `JOIN_FAILED`/`LEAVE_FAILED` remain REGISTERED — wire history: older
  servers and in-flight frames still speak them and every client resolves
  either shape (console #167 + roku #90). Their entries now read "retired
  from current server emit at srv #798; still resolved client-side for
  old-server compatibility" instead of "coarse carrier". Header CONTENTS #2
  and the `legacy` block docblock got the same truth.
- **Zero wire/registry movement.** The flip is docblock-only (server #798
  changed emit literals that were already registered here; no code added,
  renamed or removed — census holds at 202 codes / 37 domains).
  `dist/error-codes.json` byte-frozen — md5
  `b919685d3816940fc76f2f67c9b9eee2` proven pre/post regen; committed
  `errors.d.ts`/sourcemaps regenerated from the docblocks only (diff is
  100% comment lines). `npm run verify:cites` exits 0 against server
  `9b2394ee` + hub `7915fdf9` (415 cites, 0 problems). **No new tag** —
  nothing consumers pin has changed (#84 precedent).

## [0.5.3] - 2026-10-01

### Added — registry +2 RESERVED mints (202 → 204 codes) + route-manifest regen #35 (410 → 412 tuples) + cite-currency sweeps — first tag since `v0.5.1` to ship new registry bytes

- **Two new RESERVED codes minted (`7fc864c`):**
  `leaf_hub_id_already_bound` (federation 409 — the three hub sites that
  today answer bare `conflict`/400 flip to this code in the next coordinated
  leg) and `syncplay.queue_limit_exceeded` (playback queue-cap, the eighth
  row of the syncplay family table). Both are declared, not yet emitted —
  census **204 codes / 37 domains**.
- **Registry bytes move for the first time since #78 (`v0.5.1`).**
  `dist/error-codes.json` md5 `b919685d…` →
  **`40c1da48787f37d00a6fc9af6c64a1ac`**. Unlike `v0.5.2` (byte-identical),
  this tag REQUIRES the downstream PHP registry-JSON fixture pins
  (phlix-server, phlix-hub) to rotate when they re-pin to it.
- **Route-manifest regen #35 (`e2f2d53`):** the server's M-6 book-progress
  rails add `GET|POST /api/v1/books/{id}/progress` at server `758f9149` —
  union 410 → **412 tuples**, exactly those two additions, zero removals.
  `dist/server-route-manifest.json` md5 `915796837d38a77733c169996d97640c`.
  Consumers still read v0.5.2-era vendored bytes (md5 `06ce7ec9…`) until
  they re-pin to this tag — this release opens that coordinated re-vendor
  leg (hub S280 parity fixtures, ui/tizen gates, mobile/roku vendored JSON).
- **Cite-currency sweeps of `src/errors.ts` docblocks** — `5b8305a`
  re-anchored 82 drifted spans at hub `14a8a55` / srv `9d3e92b2`; `480ba9f`
  re-anchored 25 FederationController spans at hub `f30e8a7`; `cf17cab`
  corrected the `:274` cite's enclosing method to `createPeer`; `bc4d62e`
  re-anchored 5 spans at srv `b3aece4e`. `npm run verify:cites` is green AT
  TAG: **431 cites / 0 problems** against sibling tips hub `c9d2900` /
  server `fa3a15ff`.
- **Docblock status truth, zero wire effect** (`0f248e0`/`72cb28d` #84,
  `02a306e`/`fe9b9ef` #85): syncplay twin docblocks made forensic; the
  `_failed` trio flipped RESERVED → LIVE at srv `9b2394ee`.
- **Additive only.** The entire `src/` delta since `v0.5.2` is `errors.ts`
  (additive entries + docblocks) and `routeManifest.generated.ts`; no DTO,
  route-shape, or scope change. `dist/mcp-scopes.json` ships byte-stable
  (4 scopes). Third-position bump per the repo's own additive-registry
  precedent `v0.5.1` (the +55-code #78 expansion also took the last
  position).
- **Gate evidence (at this prep commit):** `npm run build` re-derived
  `dist/` byte-identically (post-build `git status` empty); census re-emitted
  204 codes; `test:run` **171/171**; `lint` clean; `verify:cites` 431/0.

## [0.5.3] — carried-forward notes
> Renamed 2026-10-30 (W-min25) from a duplicated `[Unreleased]` header —
> this body shipped in `v0.5.3` (its syncplay-twin forensic pass is named in
> the tag section). Entries kept verbatim per the house history rule.

### Changed — docblock wording only: syncplay twin wire-status made forensic

- **`src/errors.ts` syncplay twin docblocks corrected.** The prior wording
  ("create/join now emit the twin") overstated the server state: re-reading
  the read-only server origin at `1113c67d` (SyncPlayManager.php unchanged
  since the `e0e010b` cite sweep) shows only the FOUR inner-path
  specializations are LIVE on the wire today —
  `syncplay.group_limit_reached` (:621), `syncplay.group_not_found` (:702),
  `syncplay.invalid_password` (:741), `syncplay.group_full` (:745) —
  forwarded through the `??` wrap sites (:1586/:1623). The `_failed` trio
  (`syncplay.create_failed`/`join_failed`/`leave_failed`) stays RESERVED and
  un-emitted: the wrap sites still fall back to SCREAMING `CREATE_FAILED`/
  `JOIN_FAILED` and :1652 still emits raw `LEAVE_FAILED` — the trio remains
  canonical for those shapes. Recorded the flip-unblocking fact: console
  #167 + roku #90 prove both clients already resolve either shape — clients
  prepped, flip ready. Header currency stamp extended honestly to
  `1113c67d`; `SYNCPLAY_ERROR_CODE_TWINS` docblock status sharpened.
- **Zero wire/registry movement.** `dist/error-codes.json` byte-frozen (md5
  `b919685d3816940fc76f2f67c9b9eee2` proven pre/post); committed
  `errors.d.ts`/maps regenerated from the docblocks only. `npm run
  verify:cites` exits 0. No new tag — nothing consumers pin has changed.

## [0.5.2] - 2026-09-25

### Changed — version-field alignment ONLY (`0.4.7` → `0.5.2`) — registry content untouched

- **This release kills a documented version skew at the source.** The
  `v0.5.0` and `v0.5.1` tags shipped ahead of the `package.json` `version`
  field, which still read `0.4.7` in both tagged trees — so tag-pinned
  consumers (`github:detain/phlix-contracts#<tag>`) installed metadata that
  disagreed with the tag they pinned. This release aligns the field to the
  published tag line: **`version` `0.4.7` → `0.5.2`, and nothing else is
  semantic** — no wire shape, error code, scope or DTO changed.
- **Registry content unchanged since `v0.5.1` (#78, the W1b expansion).**
  Everything merged since (#79 CI freshness gates + honest test claims,
  #80 `server.not_found` reuse-target docblock, #81 the third `src/errors.ts`
  coordinate re-sweep + `npm run verify:cites` tripwire, plus #82's
  `.gitattributes` LF shield) is tooling, docblock and CI work only.
  Census holds at **202 codes / 37 domains**.
- **Artifact byte-identity pin.** `dist/error-codes.json` is byte-identical
  before/after the release rebuild — md5
  `b919685d3816940fc76f2f67c9b9eee2` (proven pre/post in the release PR; the
  CI committed-freshness `git diff --exit-code` gates re-prove it on every
  push). The committed bundles embed **no** version string, so the entire
  `dist/` tree ships unchanged; downstream PHP fixture pins of the registry
  JSON (phlix-server, phlix-hub) stay valid across this tag.

## [0.5.2] — carried-forward notes
> Renamed 2026-10-30 (W-min25) from a duplicated `[Unreleased]` header —
> the 2026-09-24 artifact-freshness/CI-gates/coordinate work shipped in
> `v0.5.2`; the 2026-09-23 W1b expansion it annotates shipped earlier as
> `v0.5.1` (#78). Entries kept verbatim per the house history rule.

### Fixed — registry tickets: honest artifact-freshness claims + CI gates, docblock coordinate currency — 2026-09-24

- **Committed-artifact staleness claims corrected (R2 carry-forward of #77's
  error-codes fix).** `test/mcp.test.ts` and `test/routeManifest.test.ts` (plus
  the `emit-mcp-scopes.mjs` / `emit-server-route-manifest.mjs` headers) claimed
  their tests detect a stale *committed* dist JSON. They do not: the tests read
  working-copy bytes and CI's `npm run build` heals them before the suite runs.
  The comments now state the real scope (working-copy only, reddening a
  forgotten regen locally) and name the actual committed-freshness gate.
- **CI gained the missing gates**: `git diff --exit-code --
  dist/mcp-scopes.json` and `git diff --exit-code -- dist/server-route-manifest.json`
  immediately after `npm run build`, mirroring the #77 `dist/error-codes.json`
  step exactly. Red-proofed in a throwaway clone: a stale committed artifact
  turns the step non-zero.
- **`src/errors.ts` docblock coordinate currency**: ~30 stale file:line cites
  re-synced against phlix-server `e0e010b0` / phlix-hub `f92669a` (the only
  drift universe is the files the server-W2 / hub-W3 emit-waves touched after
  the W1b re-verification base `838da686`/`c023a341`). Notably the syncplay
  twins moved `:1580/:1615/:1644` → `:1586/:1623/:1652`, hub claim/auth/hub
  entries now document W3's dual placement (dotted on `code`, SCREAMING parked
  in `error` TEXT), and server-W2 promotions (stream/access/profile.not_found)
  are rewritten from "landing" to landed prose. **Docblock-only: zero wire
  changes — `dist/error-codes.json` and `dist/mcp-scopes.json` are
  byte-identical before/after (md5-proven), so no tag is cut; the next natural
  tag carries this.**

## [0.5.1] - 2026-09-23

### Added — W1b (errors): registry expansion — the complete emit-wave vocabulary — 2026-09-23

- **`src/errors.ts` grows from 147 codes / 31 domains to 202 codes / 37
  domains — strictly additive** (no code removed, renamed, or re-parented).
  Every former Wave-2 triage family now has its dotted vocabulary registered so
  the server/hub emit-waves can ship without further registry changes. All 55
  new entries re-verified file:line against phlix-server `838da686` and
  phlix-hub `c023a341`:
  - `auth` +5: `auth.unauthenticated` / `auth.enrollment_expired` (dotted
    forward twins of the SCREAMING values that already ride the hub `code`
    channel today — `ServerClaimController.php:103`,
    `EnrollmentJwtMiddleware.php:46,51,56`), `auth.server_mismatch` (← hub
    `AUTHORIZATION_FAILED` text, `ServerController.php:73,131,164,195`),
    `auth.missing_credentials` / `auth.invalid_credentials` (← srv
    `AccountLinkController.php:295,332` text).
  - `hub` +2: `hub.protocol_unsupported`, `hub.internal_error` (← text-field
    pseudo-codes on `ServerClaimController`/`ServerController`/
    `HubProtocolMiddleware` refusals and mapError defaults).
  - `claim` NEW (3): `claim.code_not_found` / `code_expired` /
    `code_already_claimed` (← hub `CLAIM_CODE_*` text traps,
    `ServerClaimController.php:133-142` ← `ClaimRequestHandler` throws).
  - `server` +1: `server.key_invalid` (← hub `SERVER_KEY_INVALID` text,
    `ServerClaimController.php:149-150`).
  - `alexa` +14: dotted twins for every `ALEXA_*` value
    `AlexaSignatureMiddleware::reject()` places on `code` (header gate, cert
    chain, signature, timestamp families).
  - `stream` +1 / `access` NEW (1) / `profile` +1: `stream.limit_exceeded`,
    `access.scheduled`, `profile.not_found` (← srv CamelCase `error`-text
    pseudo-codes and `denial_type` machine values in `StreamLimitMiddleware`,
    `AccessScheduleMiddleware`, `PreRouterFastPaths`). The
    `CastingEnabledMiddleware` ucfirst-interpolated site already emits the
    registered `casting.disabled` on `code` — no new code needed, documented
    in the module header.
  - `identity` NEW (7), `provider` NEW (7), `oauth` NEW (6), `ldap` NEW (7):
    the server text-snake family promoted from the Wave-2 triage list —
    AccountLink/AuthProvider/OIDC/GitHub-callback/LDAP surfaces, mapped 1:1 to
    the emitted snake words (with `provider.not_configured` unifying today's
    `not_configured`/`provider_not_configured` spellings). These are
    estate-chosen words, distinct from the hub's RFC-6749/6750-mandated OAuth
    `error` values, which stay excluded.
- **Field-placement caveats.** Every domain that gained text-field (or
  `denial_type`) codes carries a caveat docblock modeled on the Wave-1
  `profile.*` precedent: "rides the error TEXT field today; Wave 2 promotes to
  the `code` channel; clients match in `error` text until then." The module
  header's triage inventory was rewritten accordingly: relay-handshake worker
  diagnostics, RFC OAuth values, JSON-RPC/SOAP numerics, and never-emitted
  constants stay excluded with reasoning; hub text words that are display
  aliases of registered codes (`SERVER_NOT_FOUND`, `MISSING_SERVER_ID`,
  `UNAUTHORIZED`, `UPGRADE_REQUIRED`, `NOT_IMPLEMENTED*`) are documented as
  reuse targets, not new vocabulary.
- **SyncPlay twin flip.** The seven `syncplay.*` codes are no longer marked
  "RESERVED, servers do not emit" — the server emit-wave is landing; the
  `SYNCPLAY_ERROR_CODE_TWINS` migration table and all structural test laws
  (ordered pins, legacy-only SCREAMING, byte-frozen artifact) are unchanged.
- **Gates:** `npm run typecheck`, `npm run lint`, `npm run test:run` (repo
  suite 171 passed; `errors.test.ts` 34 passed — five new per-domain pin
  blocks added), `npm run build` + double-emit md5 idempotency of
  `dist/error-codes.json`, clean `git status`.

## [0.5.0] - 2026-09-23

### Added — W1 (errors): estate error-code registry, Wave 1 of the error-code doctrine — 2026-09-23

- **`src/errors.ts` + `scripts/emit-error-codes.mjs` + `dist/error-codes.json`.**
  The owner-approved doctrine: the stable machine error code on the wire is the
  SSOT for *what went wrong*; clients localize by code, the server's English
  message text is a debug fallback, and there is no server-side i18n and no
  protocol locale negotiation. This registry is the vocabulary that doctrine
  needs, derived code-first from the emitting sources rather than transcribed
  from any prior inventory: every dotted and bare-snake code actually placed on
  the wire today by `phlix-server` or `phlix-hub` is listed VERBATIM (each entry
  carries its source file:line refs in the docblock), 147 codes across 31
  domain namespaces. The SyncPlay WebSocket's 12 SCREAMING_SNAKE `error_code`
  literals are pinned under `legacy` exactly as emitted (the test restates the
  set independently of the registry and asserts it is the registry's *only*
  uppercase content); Wave 2 will introduce their dotted twins server-side
  without touching today's wire.
- **Reserved dotted twins.** Seven new `syncplay.*` codes pre-register the
  coarse prose-carrier families — the `CREATE_FAILED`/`JOIN_FAILED`/
  `LEAVE_FAILED` arms that today wrap distinct failures ('Maximum group limit
  reached', 'Group not found', 'Invalid password', 'Group is full') inside
  English message text — with `SYNCPLAY_ERROR_CODE_TWINS` as the explicit
  migration map (twin → legacy original). Clients may localize the twins now so
  the Wave-2 server cutover is wire-only, needing no client release.
- **Wave-2 triage is documented, not registered.** Hub SCREAMING families
  (`ALEXA_*`, `CLAIM_*`, `HUB_*`), server CamelCase pseudo-codes in the `error`
  text field (`StreamLimitExceeded`, `AccessScheduled`), the RFC-6749/6750
  OAuth `error` values (frozen by the RFC, not estate codes), JSON-RPC and
  SOAP numeric codes, and defined-but-never-emitted constants
  (`profile.not_owned`) are enumerated in the module header as known-but-
  unregistered, so the SCREAMING-pin invariant stays exactly true.
- **Emit pipeline mirrors the mcp-scopes precedent end to end**: generated from
  the built bundle (cannot drift from `src/errors.ts`), plain ordered string
  array plus a `$comment` provenance marker for the Node-less PHP consumers,
  fail-fast guard against emitting an empty vocabulary, wired as the last step
  of `npm run build`, and COMMITTED under `dist/` like its siblings.
  `test/errors.test.ts` (29 tests) restates every domain's ordered vocabulary
  from the PHP sources, pins the exact 147-code census, enforces the wire-shape
  regex (lowercase dotted/snake, uppercase only inside `legacy`), verifies the
  twin map's totality over pinned legacy members, and byte-freezes the
  committed artifact against a fresh deterministic emit.

### Changed — W111 (cs47): CONTENT manifest regen (404→410 tuples — S518 adds six quick-connect/telemetry routes) — 2026-09-16

- **cs#47 currency cascade (lane cs47a).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. This is a CONTENT regen: the server
  span since the previous pin is S518's quick-connect device-pairing surface
  (initiate, status, token exchange, and session-identity approve rails) plus
  the consent-gated client telemetry pair (public heartbeat and its
  admin-side clients listing) — six new routes, all registered by the
  Application router, which lifts that guard constant's inventory from 367 to
  373 while the WebPortal table is byte-identical across the span and the
  shared overlap holds at 11, so the union grows from 404 to 410 `[method,
  path]` tuples (373 + 48 − 11). Because the route bytes genuinely moved, the
  provenance-stripped route-content digest and the sorted-tuple fence digest
  both shift this wave — the hub-side fence is re-derived, never transcribed.
  The `test/routeManifest.test.ts` sha-, count-, and byte-freeze-md5 pins
  follow in the same commit and the lane survival token rotates to this
  wave's value (two code homes only, as ever). Consumers re-vendor the new
  bytes from master in their cs47 legs, hub last.
  **UN-TAGGED regen — thirty-fourth by design**: the `v0.4.7` tag stays put.

### Changed — W89 (S495): PROVENANCE-ONLY manifest regen (404 tuples — route bytes unmoved) — 2026-09-15

- **S495 provenance regen (lane s495hub; batch44-P1 plan-gap amendment).**
  Re-pinned and regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against the then-current phlix-server
  master tip. The server span since the cs45 pin is two provenance-only
  dependency-bump merges (#783 bundle rebuild, #784 tokens tag-archive dist
  form) — nothing under `include/`, `src/`, or `public/` moved and both
  `ROUTE_MANIFEST` guard-test sources are byte-identical across the span, so
  this is a pure provenance regen: the `[method, path]` tuples are
  byte-for-byte identical, `total` holds at 404 (union of 367 + 48 − 11
  shared), the sorted-tuple content fence holds at its then-current value,
  and the hub-side
  S332 digest therefore holds unchanged. Only the embedded provenance moves —
  the source sha and generation timestamp — which rotates the export md5 and
  every downstream vendored copy,
  while the route surface they describe is the same set. The
  `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins follow in the
  same commit. The lane survival token is deliberately NOT rotated: this is
  a step lane (S495), not a currency-sync cs wave, and the cs45 token lives
  as a matched pair (one const here, one in the hub parity test) which the
  hub-side AC4 protects verbatim — rotating one side would orphan the pair.
  Consumers re-vendor the new bytes from master; hub lands its three-file
  currency commit against them. **UN-TAGGED regen — thirty-third by
  design**: the `v0.4.7` tag stays put; master drifts provenance-only ahead,
  accepted estate posture.

### Changed — W85 (cs45): PROVENANCE-ONLY manifest regen (404 tuples — route bytes unmoved) — 2026-09-13

- **cs#45 currency cascade (lane cs45).** Re-pinned and regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. The server span since the previous pin
  is a web-ui dependency bump only — not even a bundle rebuild: the committed
  front-end output came through byte-identical, and nothing under `include/`,
  `src/`, or `public/` moved — so this is a pure provenance regen: the
  `[method, path]` tuples are byte-for-byte identical to the prior era, `total`
  holds at 404 (union of 367 + 48 − 11 shared), the provenance-stripped
  route-content digest is unmoved, and the hub-side sorted-tuple fence
  therefore holds unchanged. Only the embedded provenance moves — the source
  sha and generation timestamp — which is enough to rotate the export md5 and
  every downstream vendored copy, while the route surface they describe is the
  same set. The `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins
  follow in the same commit and the lane survival token rotates to this wave's
  value (two code homes only, as ever). Consumers re-vendor the new bytes from
  master in their cs45 legs, hub last.
  **UN-TAGGED regen — thirty-second by design**: the `v0.4.7` tag stays put.

## [0.4.7] - 2026-09-13

### Changed — W83 (cs44): PROVENANCE-ONLY manifest regen (404 tuples — route bytes unmoved) — 2026-09-13

- **cs#44 currency cascade (lane cs44).** Re-pinned and regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Unlike the previous wave's content
  regen, the server span since that pin is bundle-only — no route-registration
  file and nothing under `include/` or `src/` moved — so this is a provenance
  regen: the `[method, path]` tuples are byte-for-byte identical to the prior
  era, `total` holds at 404 (union of 367 + 48 − 11 shared), the
  provenance-stripped route-content digest is unmoved, and the hub-side
  sorted-tuple fence therefore holds unchanged. Only the embedded provenance
  moves — the source sha and generation timestamp — which is enough to rotate
  the export md5 and every downstream vendored copy, while the route surface
  they describe is the same set. The `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs44 legs, hub last.
  **UN-TAGGED regen — thirty-first by design**: the `v0.4.6` tag stays put.

### Changed — W81 (cs43): CONTENT manifest regen (404 tuples — S240 adds two music query-param GET routes) — 2026-09-12

- **cs#43 currency cascade (lane cs43).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Unlike the pure re-pin waves, this is a
  CONTENT regen: the server span since the previous pin is S240's additive
  music lookup-by-name surface (a `GET /api/v1/music/artist` and a
  `GET /api/v1/music/album` query-param pair, alongside the existing mbid-path
  routes) plus a following policy commit. Both new rails are registered by the
  Application router, so the Application guard-constant count rises by two and
  the union grows from 402 to 404 `[method, path]` tuples. Because the route
  bytes genuinely moved, the provenance-stripped route-content digest and the
  sorted-tuple fence digest both shift this wave — the hub-side fence is
  re-derived, never transcribed. The `test/routeManifest.test.ts` sha-,
  count-, and byte-freeze-md5 pins follow in the same commit and the lane
  survival token rotates to this wave's value (two code homes only, as ever).
  Consumers re-vendor the new bytes from master in their cs43 legs, hub last.
  **UN-TAGGED regen — thirtieth by design**: the `v0.4.6` tag stays put.

### Changed — W79 (cs42): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-12

- **cs#42 currency re-pin cascade (lane cs42).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is four commits of
  SyncPlay bridge/worker, catalog-pin and documentation work touching no
  route-registration file — the scoped span probe on the two guard-constant
  files measures empty and the span shows zero files under the route-bearing
  public and include directories — so the 402 `[method, path]` tuples are
  byte-for-byte unchanged. The provenance-stripped route-content digest and the
  sorted-tuple fence digest measure equal old-vs-new and the source counts hold.
  Only serverSha + generatedAt move; the `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs42 legs, hub last.
  **UN-TAGGED regen — twenty-ninth by design**: the `v0.4.6` tag stays put.

### Changed — W75 (cs41): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-12

- **cs#41 currency re-pin cascade (lane cs41).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is one
  parallel-test-harness determinism merge (junit-merge output-shape guard tests
  and its emitter note, plus the release-journal entry) touching no
  route-registration file — the scoped span probe under the server's
  route-bearing source directories measures empty — so the 402 `[method, path]`
  tuples are byte-for-byte unchanged. The provenance-stripped route-content
  digest and the sorted-tuple fence digest measure equal old-vs-new and the
  source counts hold. Only serverSha + generatedAt move; the
  `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins follow in the same
  commit and the lane survival token rotates to this wave's value (two code
  homes only, as ever). Consumers re-vendor the new bytes from master in their
  cs41 legs, hub last. **UN-TAGGED regen — twenty-eighth by design**: the
  `v0.4.6` tag stays put.

### Changed — W72 (cs40): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-12

- **cs#40 currency re-pin cascade (lane cs40).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is three merges of
  parallel-harness plumbing and release-journal bookkeeping (suite runner
  dispatch tweaks, ignore-rule tidy, changelog entries) touching no
  route-registration file — the scoped span probe under the server's
  route-bearing source directories measures empty — so the 402 `[method, path]`
  tuples are byte-for-byte unchanged. The provenance-stripped route-content
  digest and the sorted-tuple fence digest measure equal old-vs-new and the
  source counts hold. Only serverSha + generatedAt move; the
  `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins follow in the same
  commit and the lane survival token rotates to this wave's value (two code
  homes only, as ever). Consumers re-vendor the new bytes from master in their
  cs40 legs, hub last. **UN-TAGGED regen — twenty-seventh by design**: the
  `v0.4.6` tag stays put.

### Changed — W70 (cs39): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-11

- **cs#39 currency re-pin cascade (lane cs39).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is one
  packaging-and-installation merge (third-party clone pin updates demanded by
  the install script, plus a folded release-process journal section) touching no
  route-registration file — the scoped span probe under the server's
  route-bearing source directories measures empty — so the 402 `[method, path]`
  tuples are byte-for-byte unchanged. The provenance-stripped route-content
  digest and the sorted-tuple fence digest measure equal old-vs-new and the
  source counts hold. Only serverSha + generatedAt move; the
  `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins follow in the same
  commit and the lane survival token rotates to this wave's value (two code
  homes only, as ever). Consumers re-vendor the new bytes from master in their
  cs39 legs, hub last. **UN-TAGGED regen — twenty-sixth by design**: the
  `v0.4.6` tag stays put.

### Changed — W67 (cs38): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-11

- **cs#38 currency re-pin cascade (lane cs38).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is two packaging-and-
  operations merges (immutable sha-suffixed tags published for all server
  runtime images, then helm charts and docker examples demanding those
  immutable image pins — loud over silent) touching no route-registration
  file; the scoped span probe under the server's route-bearing source
  directories measures empty — so the 402 `[method, path]` tuples are
  byte-for-byte unchanged. The provenance-stripped route-content digest and
  the sorted-tuple fence digest measure equal old-vs-new and the source counts
  hold. Only serverSha + generatedAt move; the `test/routeManifest.test.ts`
  sha- and byte-freeze-md5 pins follow in the same commit and the lane survival
  token rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs38 legs, hub last.
  **UN-TAGGED regen — twenty-fifth by design**: the `v0.4.6` tag stays put.

### Changed — W63 (cs37): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-11

- **cs#37 currency re-pin cascade (lane cs37).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is two test-and-CI-only
  merges (a pooled-connection concurrency test, a request dynamic-property
  census executable test, a third-party clone pin guard test, plus two CI
  workflow files and the browser-e2e prerequisite helper) touching no
  route-registration file — so the 402 `[method, path]` tuples are byte-for-byte
  unchanged. The provenance-stripped route-content digest and the sorted-tuple
  fence digest measure equal old-vs-new and the 365+48−11 source counts hold.
  Only serverSha + generatedAt move; the `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs37 legs, hub last.
  **UN-TAGGED regen — twenty-fourth by design**: the `v0.4.6` tag stays put.

### Changed — W61 (cs36): PURE manifest provenance re-pin (402 tuples unchanged) — 2026-09-11

- **cs#36 currency re-pin cascade (lane cs36).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and the server span since the previous pin is a single test-only
  change (a transcoding test race fix plus changelog prose) touching no
  route-registration file — so the 402 `[method, path]` tuples are byte-for-byte
  unchanged. The provenance-stripped route-content digest and the sorted-tuple
  fence digest measure equal old-vs-new and the 365+48−11 source counts hold.
  Only serverSha + generatedAt move; the `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs36 legs, hub last.
  **UN-TAGGED regen — twenty-third by design**: the `v0.4.6` tag stays put.

### Changed — W59 (cs35): manifest regen with a route add (402 tuples) — 2026-09-11

- **cs#35 currency re-pin cascade (lane cs35).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Unlike the previous pure provenance
  waves, this span is a genuine route change: server change S73 registers a new
  WebPortal read for a person's photo, so the WebPortal router-wire guard grows
  by one entry and the manifest total moves from 401 to 402 tuples (365
  Application + 48 WebPortal − 11 shared). The Application router count holds at
  365 and the shared count at 11; only the WebPortal count and total shift, and
  the added `[method, path]` tuple is the single person-photo read. Because the
  tuple set itself changed, the provenance-stripped route-content digest, the
  sorted-tuple fence digest, and the full-file export md5 all move as intended —
  there is nothing here to hold equal, and the byte-freeze pin in
  `test/routeManifest.test.ts` re-pins to the new export in the same commit
  alongside the updated source and total counts. The lane survival token rotates
  to this wave's value (two code homes only, as ever). Consumers re-vendor the
  new bytes from master in their cs35 legs, hub last. **UN-TAGGED regen —
  twenty-second by design**: the `v0.4.6` tag stays put.



- **cs#34 currency re-pin cascade (lane cs34).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the manifest is derived ONLY from the two router-wire guard
  constants, and both generator-input guard blobs hash identically at the
  previous pin and the new target, so the 401 `[method, path]` tuples are
  byte-for-byte unchanged — the provenance-stripped route-content md5 and the
  sorted-tuple fence digest measure equal old-vs-new and the 365+47−11 source
  counts hold. The server-side deltas between the two pins (S256 static-analysis
  work under scripts/config/tests and the S72 person-keyed shared artwork cache
  under Media/Metadata and Media/Library, plus CI workflow definitions and
  changelog prose) touch no route-registration file. Only serverSha +
  generatedAt move; the `test/routeManifest.test.ts` sha- and byte-freeze-md5
  pins follow in the same commit and the lane survival token rotates to this
  wave's value (two code homes only, as ever). Consumers re-vendor the new bytes
  from master in their cs34 legs, hub last. **UN-TAGGED regen — twenty-first by
  design**: the `v0.4.6` tag stays put.

### Changed — W57 (cs33): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-10

- **cs#33 currency re-pin cascade (lane cs33).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the routing surface from the previous pin to the new target is
  byte-for-byte unchanged (the only server-side deltas since the previous pin sit
  in CI workflow definitions, changelog prose and test-support scripts, no
  route-registration files), and both generator-input guard blobs hash
  identically at both ends — so the 401 `[method, path]` tuples are unchanged,
  the provenance-stripped route-content md5 and the sorted-tuple fence digest
  measure equal old-vs-new, and the 365+47−11 source counts hold. Only
  serverSha + generatedAt move; the `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs33 legs, hub last.
  **UN-TAGGED regen — twentieth by design**: the `v0.4.6` tag stays put.

### Changed — W55 (cs32): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-10

- **cs#32 currency re-pin cascade (lane cs32).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the routing surface from the previous pin to the new target is
  byte-for-byte unchanged (the only server-side deltas since the previous pin sit
  in media storage + the rebuilt asset bundle, no route-registration files), and
  both generator-input guard blobs hash identically at both ends — so the 401
  `[method, path]` tuples are unchanged, the provenance-stripped route-content
  md5 measures equal old-vs-new, and the 365+47−11 source counts hold. Only
  serverSha + generatedAt move; the `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow in the same commit and the lane survival token
  rotates to this wave's value (two code homes only, as ever). Consumers
  re-vendor the new bytes from master in their cs32 legs, hub last.
  **UN-TAGGED regen — nineteenth by design**: the `v0.4.6` tag stays put.

### Changed — W53 (cs31): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-10

- **cs#31 currency re-pin cascade (lane cs31).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  the current phlix-server master tip. Route purity re-proven before
  regenerating: the `include` + `src` + `public` span from the previous pin to
  the new target is empty, and both generator-input guard blobs hash
  identically at both ends — so the 401 `[method, path]` tuples are unchanged,
  the provenance-stripped route-content md5 measures equal old-vs-new, and the
  365+47−11 source counts hold. Only serverSha + generatedAt move; the
  `test/routeManifest.test.ts` sha- and byte-freeze-md5 pins follow in the same
  commit and the lane survival token rotates to this wave's value (two
  code homes only, as ever). Consumers re-vendor the new bytes from master in
  their cs31 legs, hub last. **UN-TAGGED regen — eighteenth by design**: the
  `v0.4.6` tag stays put.

### Changed — W50 (cs30 era-2): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-09

- **cs#30 re-cascade (server moved mid-wave).** phlix-server master advanced one merge
  (`32183f5b` → `5986b61d`, S210 #749 — docker boot-gate bounds only: workflows +
  `scripts/docker-boot-smoke.sh` + guard test). Re-proven route-zero before regenerating:
  `Router.php`, `Application.php`, both wire-path guard tests, and the whole `Routes/` +
  `FastPath/` trees are byte-identical across the span; zero route-wiring hunks. Manifest
  regenerated from the live server checkout — counts hold at 365 + 47 − 11 = **401**, the
  stripped route-content md5 **holds exactly** (`508a…`); only provenance lines move, so the
  full-file md5 advances. Test pins (`sourceSha`, manifest md5, title cite) follow in the
  same commit; lane ritual token unchanged; consumers re-vendor in their own cs30b PRs.

### Changed — W49 (cs30): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-09

- **cs#30 currency re-pin cascade (lane cs30a).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `32183f5b`. The span `e15d9543` → `32183f5b` is two merges
  (S266 #747 deterministic Timer-probe outcomes for the six LiveTv/Relay
  cases, S171 #748 resolve the unserved `public/index.php` front controller),
  both route-zero: the full route-authority set — both generator-source
  guard tests, `Router.php`, and the `Routes/` + `FastPath/` trees — is
  blob- and tree-identical across it, `WebPortalRouter.php` moves only in
  comments (its strip-whitespace md5 is equal at both ends), and the deleted
  front controller carried zero route-wiring hits, so the 401 `[method,
  path]` tuples are unchanged — the provenance-stripped route-content md5
  measures equal old-vs-new and the 365+47−11 source counts hold. Only
  serverSha + generatedAt move; `test/routeManifest.test.ts` sha- and
  byte-freeze-md5 pins follow. **UN-TAGGED regen — seventeenth by
  design**: the `v0.4.6` tag stays put; consumers vendor the JSON bytes from
  master and re-vendor in lock-step.

### Changed — W48 (cs29): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-09

- **cs#29 currency re-pin cascade (lane cs29a).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `e15d9543`. The span `a5cde27e` → `e15d9543` is two merges
  (S211 #745 absolute config-dir resolution, S114 #746 stats_storage unique
  key), both route-zero: the full route-authority set — both generator-source
  guard tests, `Router.php`, `WebPortalRouter.php`, and the `Routes/` +
  `FastPath/` trees — is blob- and tree-identical across it, and
  `Application.php` (moved by S211) carries zero route-wiring hunks, so the
  401 `[method, path]` tuples are unchanged — the provenance-stripped
  route-content md5 measures equal old-vs-new and the 365+47−11 source counts
  hold. Only serverSha + generatedAt move; `test/routeManifest.test.ts`
  sha- and byte-freeze-md5 pins follow. **UN-TAGGED regen — sixteenth by
  design**: the `v0.4.6` tag stays put; consumers vendor the JSON bytes from
  master and re-vendor in lock-step.

### Changed — W47 (cs28): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-09

- **cs#28 currency re-pin cascade (lane cs28a).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `a5cde27e`. The span `afe54c7c` → `a5cde27e` is one merge
  (S187 unused-import reflow, route-zero): all five route-authority files
  (both generator-source guard tests + the three router bootstraps) are
  byte-identical across it, so the 401 `[method, path]` tuples are unchanged —
  the provenance-stripped route-content md5 measures equal old-vs-new and the
  365+47−11 source counts hold. Only serverSha + generatedAt move; `test/routeManifest.test.ts`
  sha- and byte-freeze-md5 pins follow. **UN-TAGGED regen — fifteenth by
  design**: the `v0.4.6` tag stays put; consumers vendor the JSON bytes from
  master and re-vendor in lock-step.

### Changed — W46 (cs27): PURE manifest provenance re-pin (401 tuples unchanged) — 2026-09-09

- **cs#27 currency re-pin cascade (lane cs27a).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `afe54c7c`. The span `1e14b539` → `afe54c7c` covers seven
  merges (`d91ae83e` S155, `5fd2f62d` S87, `f5c7b6a4` S322+S130, `148fe3ce`
  S88, `798adc46` S154, `ff8cac9c` S61, `afe54c7c` S89), all route-zero: both
  generator-source guard-test files are byte-identical across the span
  (measured, not assumed), so the 401 `[method, path]` tuples are unchanged
  (provenance-stripped route-set md5 equal old-vs-new). Only serverSha +
  generatedAt move; the 365+47−11 source counts hold. `test/routeManifest.test.ts`
  sha- and byte-freeze-md5 pins follow. **UN-TAGGED regen — fourteenth by
  design**: the `v0.4.6` tag stays put; consumers vendor the JSON bytes from
  master and re-vendor in lock-step.

### Changed — W43 (cs26): manifest regen — REAL route add (non-pure, 401 tuples) — 2026-09-08

- **cs#26 currency cascade (lane s273b).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `1e14b539` (spanning S449 `e450f0b8` — artwork URLs re-minted
  only from raw query bytes, decode-reemit breakout closed —, S132 `9206faff`
  — doc-only rescope — and S273 `1e14b539` — `POST /api/v1/admin/updates/check`,
  the cached status-refresh trigger endpoint). UNLIKE cs#23–25 this regen is
  NON-PURE: the Application-router guard file gained the 365th tuple
  (WebPortal stays 47, shared stays 11 → union 400 → **401**). The new
  `['POST', '/api/v1/admin/updates/check']` tuple is the only route-set delta;
  provenance `serverSha`/`generatedAt` and the byte-freeze md5 move with it.
  `test/routeManifest.test.ts` short- and full-sha pins, source count 365,
  length 401 + md5 gate follow. **UN-TAGGED regen — thirteenth by design**:
  consumers vendor the JSON bytes from master, not a tag; the six downstream
  re-vendor in lock-step.

### Changed — W39 (cs25): manifest provenance re-pin (no route change) — 2026-09-08

- **cs#25 currency cascade (lane cs25a re-pin).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `2746677e` (spanning S166 `a15fd786` — plugin composer
  ClassLoader unregistered on disable/uninstall, leak closed — and S112
  `2746677e` — the five MediaItemShaper URL surfaces validated at emission).
  Both generator-source guard-test files are byte-identical across
  `df6aa8e5` → `2746677e`, so the 400 `[method, path]` tuples are
  byte-identical (provenance-stripped deep-equal, added=[] removed=[]);
  only serverSha + generatedAt move. `test/routeManifest.test.ts` short- and
  full-sha pins + byte-freeze md5 gate follow; vector-authority `01340633`
  fixture pins deliberately untouched. **UN-TAGGED regen — twelfth by design**:
  consumers vendor the JSON bytes from master, not a tag; the six downstream
  re-vendor in lock-step.

### Changed — W38 (cs24): manifest provenance re-pin (no route change) — 2026-09-07

- **cs#24 currency cascade (lane cs24a re-pin).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `df6aa8e5` (spanning S306 `bcf47cd0` — tests/ under Psalm at
  measured L5 via `psalm-tests.xml` + CI scope gate —, S161 `614cf766` —
  migrations 096/097 + `Deduper` detect UNIQUE index by SHAPE, not just name —,
  and S227 `df6aa8e5` — ThemeRegistry dead-island deletion, the second fake
  theming subsystem beside the real one). Both generator-source guard-test files
  are byte-identical across `bab33ff2` → `df6aa8e5`, so the 400 `[method, path]`
  tuples are byte-identical (provenance-stripped deep-equal, added=[] removed=[]);
  only serverSha + generatedAt move. `test/routeManifest.test.ts` short- and
  full-sha pins + byte-freeze md5 gate follow; vector-authority `01340633`
  fixture pins deliberately untouched. **UN-TAGGED regen — eleventh by design**:
  consumers vendor the JSON bytes from master, not a tag; the six downstream
  re-vendor in lock-step.

### Changed — W38 (cs23): manifest provenance re-pin (no route change) — 2026-09-06

- **cs#23 currency cascade (lane cs23a re-pin).** Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` against
  server master `bab33ff2` (spanning S289 `4555dce3` — one SyncPlay identity
  across REST and WS —, S291 `de32575f` — reported-position semantics —, and
  S443 `bab33ff2` — `Uuid::v4` CSPRNG entropy + order-seed fuzz / real-DB
  dup-PK proof). Both generator-source guard-test files are byte-identical
  across `8a90e20e` → `bab33ff2`, so the 400 `[method, path]` tuples are
  byte-identical (provenance-stripped deep-equal, added=[] removed=[]); only
  serverSha + generatedAt move. `test/routeManifest.test.ts` short- and full-sha
  pins + byte-freeze md5 gate follow; vector-authority `01340633` fixture pins
  deliberately untouched. **UN-TAGGED regen — tenth by design**: consumers vendor
  the JSON bytes from master, not a tag; the six downstream re-vendor in lock-step.

### Changed — W38 (cs22): manifest provenance re-pin (no route change) — 2026-09-06

- **cs#22 currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `e4853f0f` (previous
  provenance `e729d48a` → `e4853f0f`, spanning S438 `f17cafe6` — markWatched
  finalize path + real-DB finish tests — and S439 `e4853f0f` — test-suite
  zero-residue close-out). S439 touched one generator-source file,
  `ApplicationRouterWirePathGuardTest.php`, but only its `tearDown()` residue
  sweep — zero `ROUTE_MANIFEST` entries added or removed; S438 touched no guard
  test. All 400 `[method, path]` tuples are byte-identical (provenance-stripped
  deep-equal, added=[] removed=[], order-preserving list equality); only
  provenance (serverSha + generatedAt) moves. New manifest md5
  `791235d4b9dde49dfc3b85853238446a` (was `7accd31d1d4d180c5c1c59ea87cbcc96`).
  `test/routeManifest.test.ts` short- and full-sha pins follow; vector-authority
  `01340633` fixture pins deliberately untouched (cs21b precedent). **UN-TAGGED
  regen — eighth by design**: consumers vendor the JSON bytes from master, not a
  tag; the six downstream re-vendor in lock-step.
- **cs#22 continuation (lane cs22f re-pin).** Same regen re-run at server master
  `8a90e20e` (spanning S215 `1ff724a7` — auto-collection sync enqueue — and
  S252+S220 `8a90e20e` — badge live/enabled signals). Both generator-source
  guard-test files are byte-identical across `e4853f0f` → `8a90e20e`, so the
  400 `[method, path]` tuples are byte-identical (provenance-stripped
  deep-equal, added=[] removed=[]); only serverSha + generatedAt move.
  `test/routeManifest.test.ts` sha pins + byte-freeze md5 gate follow;
  vector-authority `01340633` fixture pins untouched. **UN-TAGGED regen —
  ninth by design.**

### Changed — W37 (cs21): manifest provenance re-pin (no route change) — 2026-09-05

- **cs#21 currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `55625dd4` (previous
  provenance `f35a5742` → `55625dd4`, spanning S433–S437). The only route-surface
  change in that span is S437's `[] → [AuthMiddleware]` pin on the two health
  routes: it lands in the ROUTE column of the guard test, which
  `generate-server-route-manifest.mjs` strips, so the `[method, path]` tuple set
  is untouched. All 400 tuples are byte-identical; only provenance (serverSha +
  generatedAt) moves. `test/routeManifest.test.ts` sha pins follow.
  **UN-TAGGED regen — sixth by design**: consumers vendor the JSON bytes from
  master, not a tag; the six downstream re-vendor in lock-step.
- **cs#21b micro-re-pin to server `e729d48a` (caliber-sync tip; routes byte-identical,
  400 tuples).** A direct-to-master owner-authorized Caliber doc-sync commit moved server
  master from `55625dd4` to `e729d48a`; the delta is doc/mirror `.md` files only — zero
  route, generator or guard-test change. Hub currency compares the fixture `source_sha`
  against server tip, so the whole cascade follows `e729d48a`. Regenerated
  `src/routeManifest.generated.ts` + `dist/server-route-manifest.json` at that tip; all
  400 `[method, path]` tuples are byte-identical (provenance-stripped deep-equal, added/removed
  empty), only provenance (serverSha + generatedAt) moves. `test/routeManifest.test.ts`
  short- and full-sha pins follow. **UN-TAGGED regen — seventh by design**: consumers vendor
  the JSON bytes from master, not a tag; the six downstream re-vendor in lock-step.

### Changed — W34 (cs20retag): manifest provenance re-pin (no route change) — 2026-09-05

- **cs#20 combined re-tag + currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `f35a5742` (one commit above the previous
  provenance `3a253991` — the web-ui `@phlix/ui` v0.99.0→v0.99.1 re-pin: package.json + lockfile +
  CHANGELOG only, zero PHP, zero route hunks). All 400 tuples are byte-identical; only provenance
  (serverSha + generatedAt) moves. `test/routeManifest.test.ts` sha pins follow.
  **UN-TAGGED regen — fifth by design**: consumers vendor the JSON bytes from master, not a tag;
  the six downstream copies re-vendor in lock-step.

### Changed — W33 (cs19): manifest provenance re-pin (no route change) — 2026-09-05

- **cs#19 currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `3a253991` (one
  commit above the previous provenance `e74cdc88` — S431 executable Request
  dynamic-property census, touching CHANGELOG + one census test only: no
  `src/`, neither generator-source guard test, zero route hunks). All 400
  tuples are byte-identical; only provenance (serverSha + generatedAt) moves.
  `test/routeManifest.test.ts` sha pins follow.
  **UN-TAGGED regen — `v0.4.6` is unchanged**: consumers vendor the JSON bytes
  from master, not a tag; the six downstream re-vendored in lock-step.

### Changed — W31 (cs18): manifest provenance re-pin (no route change) — 2026-09-05

- **cs#18 currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `e74cdc88` (two
  commits above the previous provenance `4b620f59` — S427 `__get`/`__isset`
  reachability guard and S228 colors.css parity guard, neither moving a route
  tuple). All 400 tuples are byte-identical; only provenance (serverSha +
  generatedAt) moves. `test/routeManifest.test.ts` sha pins follow.
  **UN-TAGGED regen — `v0.4.6` is unchanged**: consumers vendor the JSON bytes
  from master, not a tag; the six downstream re-vendored in lock-step.

### Changed — W29 (cs17): manifest provenance re-pin (no route change) — 2026-09-04

- **cs#17 currency cascade.** Regenerated `src/routeManifest.generated.ts` +
  `dist/server-route-manifest.json` against server master `4b620f59` (two
  commits above the previous provenance `888a42b2` — S423 auth-posture and
  S271 `jsonBody` adoption, neither moving a route tuple). All 400 tuples are
  byte-identical; only provenance (serverSha + generatedAt) moves.
  `test/routeManifest.test.ts` sha pins follow. **UN-TAGGED regen — `v0.4.6`
  is unchanged**: no consumer takes a tag this wave; the seven consumers
  re-vendored the JSON copy from master in lock-step.

### Changed — W26 (cs16): manifest provenance re-pin (no route change)

- Regenerated `src/routeManifest.generated.ts` + `dist/server-route-manifest.json`
  against server master `888a42b2` (one commit above the previous provenance
  `01340633` — S415 touched SyncPlay envelope sources only, zero route sources).
  All 400 tuples are byte-identical; only provenance (serverSha + generatedAt)
  moves. `test/routeManifest.test.ts` sha pins follow. The stream-track and
  syncplay-envelope vector-authority pins deliberately stay at `01340633` —
  that is when their vectors were dumped, and their sources are unchanged.

### Changed — W22: manifest provenance re-pin (no route change)

- Regenerated `src/routeManifest.generated.ts` + `dist/server-route-manifest.json`
  against server master `01340633` (one CI-only commit above the previous
  provenance `8f72faec`). All 400 tuples are byte-identical; only provenance
  (serverSha + generatedAt) moves. `test/routeManifest.test.ts` sha pins follow.

### Added — S280: the canonical server route manifest export

- `scripts/generate-server-route-manifest.mjs` derives the UNION of the two
  phlix-server `ROUTE_MANIFEST` constants (`Application` 364 + `WebPortal` 47,
  11 shared) — **400 `[method, pathTemplate]` tuples at server commit
  `8f72faec`** — into the checked-in `src/routeManifest.generated.ts`
  (`SERVER_ROUTE_MANIFEST`, `SERVER_ROUTE_MANIFEST_PROVENANCE`). The manifest
  is derived from the SERVER, never from any client it checks. Generalises the
  phlix-ui s280ui prototype (`phlix-ui/scripts/generate-server-route-manifest.mjs`).
- `scripts/emit-server-route-manifest.mjs` (wired into `npm run build`) emits
  `dist/server-route-manifest.json`, the JSON projection non-TS clients vendor
  — same staleness-test pattern as `dist/mcp-scopes.json` (S249).
- `test/routeManifest.test.ts` pins the count, provenance sha, structural
  invariants, the known-unserved syncplay/rooms + notifications negatives, the
  hub-addressed negatives, and TS↔JSON agreement.
- **No tag in this wave** (coordinator decision): clients vendor the JSON copy
  from master; their manifest-vending and gates ship in the same wave
  (mobile, roku); tizen/console gates + hub manifest gate follow in W19.

## [0.4.6] - 2026-09-01

SyncPlay type-truth release (S415, part of the S279 collapse). **Breaking for
type consumers**: `SyncPlayGroup` changed vocabulary to the server's real
group-state emission and seven never-emitted types were retired. The only
estate consumer of any of these names is phlix-tizen-client's sync-play store
(enumerated estate-wide at the tips — ui/mobile/roku/console import none);
it retypes in the same wave, pinned to this tag. `dist/` is rebuilt and
committed; `dist/server-route-manifest.json` is byte-identical to 0.4.5 — the
route-manifest generator did NOT run (its regen remains its own wave).

### Fixed (S415 — SyncPlay.ts := the honest wire, ruling at server `01340633`)

- `SyncPlayGroup` now declares EXACTLY the twelve keys
  `GroupState::getState()` emits, in emission order: `group_id, group_name,
  member_count, members (DICTIONARY keyed by member id — not an array),
  host_id (nullable), current_media_id (nullable), current_media_duration,
  playback_position, playback_state, queue, created_at, last_activity_at`.
  The pre-fix type extended the LIST-ROW interface and claimed
  `id/name/has_password/current_media/is_playing` + array members on the full
  state — keys the server emits on list rows only (and `has_password` exists
  NOWHERE on the state rail). `members` values are `{id, name, is_host,
  joined_at}`; queue entries are `{media_id, media_info, added_at, added_by}`
  (new `SyncPlayQueueItem`).
- `SyncPlayGroupListItem` keeps the list-row vocabulary — verified exact —
  and is now the ONLY type carrying `id/name/has_password/current_media/
  is_playing`.
- New wrapper types for the five REST envelopes + the error arm, per
  `SyncPlayController`: `SyncPlayListGroupsResponse` (`{groups}`),
  `SyncPlayCreateGroupResponse` / `SyncPlayJoinGroupResponse`
  (`{success:true, group}`), `SyncPlayGetGroupResponse` (`{group}` — NO
  success key on that rail), `SyncPlayLeaveGroupResponse`
  (`{success:true, message}` — message ALWAYS present, nullable), and
  `SyncPlayErrorResponse` (`{error}` @400/@404).
- New exported ordered key-list consts for every type above plus
  compile-time interface↔const ties — a rename on one side without the
  other is a `tsc` error.
- New cross-language golden-vector gate:
  `scripts/dump-server-syncplay-vectors.php` drives the REAL server
  controller + manager + snapshot service (reads exercised against a real
  MySQL scratch DB seeded from the server's own migration; the script
  refuses to run at any server sha other than the ruling commit) and the
  REAL `getState()`; the capture is
  `test/fixtures/syncplay-envelope-vectors.json`;
  `test/syncPlayShapeParity.test.ts` asserts every vector's key list equals
  the TS consts — exact, ordered, never substring. Mutation-verified in
  both directions at ship time.
- **RETIRING THE GHOSTS (S415)** — these exported interfaces described
  shapes the live server never emits (each verified by field-shape grep at
  `01340633`; the only historical hosts were two dead classes,
  `src/Server/WebSocket/SyncPlay/SyncPlayRoom.php` and `.../Protocol.php`,
  which have zero live callers — re-enumerated at this release):
  - `SyncPlaySession` — no live emitter; the group state supersedes it.
  - `SyncPlayUser` — no live emitter; `SyncPlayMember` is the emitted
    participant shape.
  - `SyncPlayParticipant` — no live emitter; superseded by `SyncPlayMember`.
  - `SyncPlayChatMessage` — chat rows are internal to `GroupState` and are
    NOT part of `getState()`; no REST rail emits them.
  - `SyncPlayMessage` — no live emitter; the WS frame vocabulary is owned by
    the `@phlix/syncplay` lib's SPEC, not by phantom shapes here.
  - `SyncPlayStateUpdate` — no live emitter (`session_id` appears only in
    the dead Protocol class).
  - `SyncPlayPlaybackCommand` — no live emitter on any REST rail; the
    server's inbound WS command vocabulary is validated by
    `Messages.php`, whose shapes differ entirely.
  All seven had ZERO estate importers outside tizen's store (which drops
  them in the paired cascade); `@deprecated` shims were rejected as
  roadkill-fuel — delete, and let the compiler find anyone who ever
  materializes a live emitter.
- `SyncPlayRole` / `SyncPlayPermission` are KEPT unchanged (WS-side
  vocabulary; no wire claim made for them). `SyncPlayRoom` remains a
  `@deprecated` alias of `SyncPlayGroup`.

## [0.4.5] - 2026-08-31

Track-shape authority release (S404). **Consumers must bump deliberately**:
the playback-info track pair changed shape (a type-level correction of a
long-standing fiction), so tizen/mobile/ui pins move to this tag in the same
wave. `dist/` is rebuilt and committed; `dist/server-route-manifest.json` is
byte-identical to 0.4.4 (the S280 export was NOT regenerated here).

### Fixed (S404 — playback.ts track shapes := the honest wire)

- `AudioTrack` (src/playback.ts) now declares exactly what
  `Phlix\Media\Library\StreamTrackShaper::audioTracks()` emits at server
  `01340633`: `id, index, stream_index, codec, language, channels,
  bitrate (ALWAYS present, nullable), title (nullable), default (stored
  disposition else first-track promotion)`. The pre-fix declaration carried
  a REQUIRED `display_title` and an optional `url` — no server endpoint has
  ever emitted either (`display_title`: zero hits in phlix-server `src/`).
- `SubtitleTrack` now declares the shaper's emission: `id, index,
  stream_index, language, label (= title ?? language ?? 'Subtitle N'),
  codec, source, hearing_impaired, url (signed path, null without an
  itemId)`. `display_title` gone; the display string is the server-derived
  `label`.
- `pickDefaultAudio` (src/Audio.ts) retyped from the `StreamAudioTrack` DB
  mirror to the wire `AudioTrack` — its docblock always said "tracks from
  playback-info" while the signature lied. No estate caller exists
  (grep-verified), so the retype strands nobody.
- New exported ordered key-list consts `AUDIO_TRACK_KEYS` /
  `SUBTITLE_TRACK_KEYS` plus a compile-time interface↔const tie — a rename
  on one side without the other is a `tsc` error.
- New cross-language golden-vector gate:
  `scripts/dump-server-track-vectors.php` captures the REAL server shaper's
  output (fixture provenance records the server sha; minted subtitle URLs
  are asserted to the signed shape then stored path-only),
  `test/fixtures/stream-track-vectors.json` is that capture, and
  `test/trackShapeParity.test.ts` asserts every vector's key set equals the
  TS consts — exact, ordered, never substring. The gate was
  mutation-verified in both directions: a fixture `title`→`display_title`
  rename turns the suite red; an interface rename turns `tsc` red.
- `StreamAudioTrack`/`StreamSubtitleTrack` (AudioTrack.ts / SubtitleTrack.ts)
  are KEPT — they are `media_streams` DATABASE mirrors, not wire shapes —
  with docblocks now stating the two-vocabulary split explicitly.

## [0.4.4] - 2026-08-28

Wire-shape correction release (S234 + the S325 half of the coordinated
contracts release). **Consumers must bump deliberately**: the mobile client
bumps in this step (S234); the ui/tizen/console bumps for the S325 half are
the named W18 follow-up. `dist/` is rebuilt and committed.

### Changed (S234 — parental-controls create shapes)

- `ProfileTag`: the tag-type wire key is now `tag_type` (the server's
  snake_case emission, `Phlix\Access\ProfileTag::toArray()`, and the DB
  column name). The previous `tagType` declaration mirrored the mobile/roku
  create bodies instead of the server, so every create those clients posted
  400'd (accepted by neither S233 spelling). The server has accepted
  `tagType` additively since S234 so shipped clients keep working, but the
  declared shape is the server's. `tagType` is gone from the interface;
  re-adding it reddens `test/profiletag.test.ts`.
- `ProfileTag.profileId` / `AccessSchedule.profileId`: `number` → `string`
  (CHAR(36) `user_profiles.id` UUID; an `(int)` cast of a UUID is 0 or a
  leading digit-run).
- `AccessSchedule`: the schedule keys are now snake_case (`start_time`,
  `end_time`, `days_of_week`, `is_active`), matching the server's
  `AccessSchedule::toArray()` emission. The camelCase spellings
  (`startTime`/`endTime`/`daysOfWeek`/`isActive`) that mobile/roku posted
  are accepted additively by the server since S234 but are not the declared
  shape; re-adding them reddens `test/profiletag.test.ts`.

### Changed (S325 — `dash_url` on the transcode shapes)

- `TranscodeStartResponse` / `TranscodeStatusResponse`: `dash_url:
  string | null` is now declared on both (always present, null when the job
  published no `manifest.mpd`). phlix-server S59 restored what S11 removed;
  the previous absence pin was itself the regression. The presence and
  null-admittance are pinned by `test/renditions.test.ts` ("declares
  dash_url on both transcode shapes, absent on Rendition (S325)") — the test
  fails on the pre-fix shape. `Rendition` still declares no `dash_url` (a
  ladder rung is never a DASH endpoint).

## [0.4.3] - 2026-08-07

Changelog-accuracy release. **Zero runtime change**: nothing under `src/`
changed, and the built `dist/` is byte-identical to `v0.4.2` (verified —
`git diff --stat v0.4.2 HEAD -- dist` is empty). The only tracked changes are
this file and the `version` field in `package.json`. Consumers gain nothing by
bumping their pin from `v0.4.2`, and lose nothing by staying on it.

### Fixed

- `CHANGELOG.md`: the `[Unreleased]` section described **six changes that had
  already shipped** — the oldest of them (`poster_srcset`, commit `4b7ffd2`) in
  `v0.3.12`, four tags before `v0.4.2` — while four
  published tags (`v0.3.12`, `v0.3.13`, `v0.4.0`, `v0.4.1`) had no section at
  all. Every bullet has been moved to the release that actually contains it.
  The attribution was derived per bullet from `git log -S'<string>' -- src` for
  the introducing commit, then `git tag --contains <sha>` combined with each
  tag's own creation date (`%(taggerdate)`) for the first release that carried
  it — not from the bullet's position in the file or from commit dates alone,
  which disagree here because `v0.3.13` was tagged after `v0.4.0`.
- `CHANGELOG.md`: two "impact today" assessments that were accurate when written
  in early August had since gone stale — `phlix-mobile-client`'s local copy has
  dropped `dash_url` of its own accord, and `phlix-windows-client` both moved
  its pin to `v0.4.1` and deleted the two music fixtures named. Corrected in
  place, with each correction dated — see the ⚠ follow-ups under `0.4.0`.
- `CHANGELOG.md`: the `[…]` compare links at the foot of the file were missing
  for eight versions with a section (`0.4.1`, `0.3.13`, `0.4.0`, `0.3.12`,
  `0.3.11`, `0.3.10`, `0.3.8`, `0.2.1`); links are now present for all of them
  except `0.3.10`, which has no tag to link to.
  - ⚠ Two numbering anomalies are left as-is because fixing either would mean
    moving a published tag: there is **no `v0.3.10` tag** even though this file
    has a `## [0.3.10]` section (that work is inside the `v0.3.11` tag), and
    there is a **`v0.3.9` tag with no section**. `0.3.10` therefore gets no
    compare link rather than a link that would 404.

## [0.4.2] - 2026-08-07

### Added

- `mcp`: **new module** — the MCP personal-access-token vocabulary, so the hub
  and the JS clients can pin against a shared third party instead of against
  each other's working trees. Exports `MCP_SCOPE` (the four constants, keyed by
  the hub's PHP constant names), `MCP_SCOPES` (the full list in
  `McpScopes::all()` order), the `McpScope` union, and `MCP_TOKEN_PREFIX`.
  - Authored **from** `phlix-hub/src/Mcp/McpScopes.php` and
    `McpTokenService.php`, which remain the source of truth. It is deliberately
    NOT generated from any client's copy — a vocabulary derived from its own
    consumer can never disagree with that consumer.
  - Includes **`mcp:playback:control`** (hub S63), the write scope, which
    phlix-ui's local copy did not carry.
  - **Why (phlix-ui S249):** phlix-ui pinned its `MCP_SCOPES` by reading the
    hub's PHP file off the filesystem under
    `it.runIf(existsSync(<sibling phlix-hub path>))`. CI has no `phlix-hub`
    checkout, so the assertion never ran and reported as **passing** — while on
    a developer box it went red whenever the sibling tree moved. Measured on
    phlix-ui `6efe3588`: with the sibling present the suite is `1 failed |
    5101 passed | 10 skipped`; with it absent (CI's situation, same commit,
    same live drift) it is `259 files passed, 5100 passed | 12 skipped` — fully
    green.
  - ⚠ Consumers must compare the whole list **exactly and in order**.
    `'mcp:playback'` is a prefix of `'mcp:playback:control'`, so any
    `includes` / `startsWith` check silently accepts a rename. The order is
    part of the stored representation (`McpScopes::parse()` emits in this order
    into `mcp_tokens.scopes`), so appending is safe and reordering is not.
  - ⚠ Anti-vacuity: an equality check against an export that resolves to
    `undefined` or `[]` passes trivially. Assert a floor on the length;
    `test/mcp.test.ts` pins `MCP_SCOPES.length >= 4`.

- `dist/mcp-scopes.json` — the same vocabulary as plain JSON, emitted by
  `scripts/emit-mcp-scopes.mjs` during `npm run build`. **phlix-hub is PHP with
  no `package.json` and no npm step in its CI**, so it cannot import this
  package the way the JS clients do; it can `json_decode()` a file. Generated
  from the built bundle rather than hand-maintained, and `test/mcp.test.ts`
  asserts the committed artifact still equals `MCP_SCOPES` — so a stale file
  (someone edited `src/mcp.ts` and skipped the build) is a RED, not a wrong
  vocabulary the hub then gates against.

## [0.4.1] - 2026-08-04

Commit `8b355ce`, tag published 2026-08-05. Byte-identical to `v0.3.13` — see
the next section for why the same commit carries two tags.

### Changed

- **syncplay**: Rename `SyncPlayRoom` → `SyncPlayGroup`, keeping `SyncPlayRoom`
  as a `@deprecated` alias (`src/SyncPlay.ts`). Field names aligned with the
  server's actual `/syncplay/groups` routes — `member_count`, `has_password`,
  `current_media`, `is_playing`, `playback_position` — and a five-route comment
  block added. (C1.0)
  - ⚠ `package.json` at this commit still reads `0.4.0`: the version field was
    not bumped for either `v0.3.13` or `v0.4.1`, so an install from either tag
    self-reports `0.4.0`. Corrected from `v0.4.2` onward; not retro-fixable
    without moving a published tag.

## [0.3.13] - 2026-08-04

**Superseded numbering — not a distinct release.** This tag points at the exact
same commit as `v0.4.1` (`8b355ce`) and ships identical bytes. It contains
nothing that `v0.4.1` does not.

It was tagged 2026-08-04, *after* `v0.4.0` had been published on 2026-08-02, so
its number sorts below a release whose entire content it contains — a consumer
resolving "latest" by version order would have gone backwards. The same commit
was therefore re-published unchanged as `v0.4.1` on 2026-08-05.

Both tags stay on the remote deliberately. The clients pin this package by git
tag (`github:detain/phlix-contracts#<tag>`), so deleting or re-pointing a
published tag breaks their installs and lockfiles. **Do not "fix" this by
retagging or by deleting `v0.3.13`.** New pins should use `v0.4.1` or later.

## [0.4.0] - 2026-08-02

Two breaking type corrections. Both are type-level only — the server payloads
were already what these types now say.

### Added

- The missing MIT `LICENSE` file at the repo root. `package.json` had declared
  `"license": "MIT"` since `v0.1.0` with no license text in the tree.

### Removed

- 🔴 **BREAKING** — `playback`: `dash_url` is gone from both
  `TranscodeStartResponse` and `TranscodeStatusResponse`. It was declared
  **required** (`dash_url: string`) on both, but the server has never sent it
  since phlix-server **S11** — real DASH is unbuilt (tracked as S56-S60), so the
  advertised `/dash/{job}/manifest.mpd` always 404'd.
  - Declaring it was strictly worse than omitting it: a consumer trusting the
    type got a compile-time guarantee of a field that is `undefined` at runtime,
    with no `strictNullChecks` warning to catch the difference.
  - Removed outright rather than relaxed to `dash_url?: string`. An optional
    member invites every consumer to keep testing for a key that is never
    emitted. When DASH actually ships it returns as a required field, in
    lockstep with the server payload.
  - The absence is pinned at the type level in `test/renditions.test.ts`
    ("declares no dash_url on either transcode shape") using the same
    `Exact<A, B>` invariant helper as `test/music.test.ts`, via
    `Exact<HasKey<T, 'dash_url'>, false>`. Because `keyof` includes optional
    members, re-adding `dash_url?: string` is just as RED as re-adding it
    required. ⚠ The killing gate is `tsc --noEmit` (`npm run typecheck`, and
    again inside `npm run build`) — vitest transpiles without type-checking and
    stays green on the mutant.
  - **Impact today: none observed.** Repo-wide greps found no reader of
    `dash_url` in `phlix-ui`, `phlix-windows-client` or `phlix-console-client`.
    `phlix-mobile-client` keeps its own local copy of these shapes plus a
    fixture that sets the key; it does not import them from here yet, so it is
    unaffected until it switches over. The clients pin `@phlix/contracts` by
    **git tag**, so this change is inert for each of them until that pin is
    deliberately bumped.
  - ⚠ **Follow-up, verified 2026-08-07** (correction filed in `0.4.3`): the
    mobile-client sentence above is now out of date. `phlix-mobile-client` has
    since removed `dash_url` from its own `src/types/playback.ts` and pins the
    absence in `src/types/__tests__/playback.test.ts` ("declares no dash_url on
    either transcode shape"), matching this package. Re-grepped for the literal
    `dash_url` across the five sibling client checkouts under `/home/sites/phlix`
    (`phlix-ui`, `phlix-windows-client`, `phlix-console-client`,
    `phlix-mobile-client`, `phlix-tizen-client`, excluding
    `node_modules`/`.git`/`dist`): the only hits are those mobile-client
    comments and absence-pins. No repo reads the field.

### Changed

- 🔴 **BREAKING** — `music`: `MusicArtist.mediaItemId`, `MusicAlbum.mediaItemId`
  and `MusicTrack.mediaItemId` are now `string | null`. They were
  `number | null`, `number | null` and `number` respectively. The column is
  `media_items.id`, a **`CHAR(36)` UUID** — it was never a number.
  - This is the type-level half of phlix-server **S121**, where the same wrong
    assumption was encoded as an `is_numeric()` test against a UUID. That test
    can never pass, so the field was silently `null` on `MusicArtist` /
    `MusicAlbum` and silently `0` on `MusicTrack` for the whole life of the bug.
    phlix-server corrected all three PHP DTOs to `?string`; this aligns the
    contract to them.
  - `MusicTrack.mediaItemId` additionally becomes **nullable**. `0` was never a
    real id — it was the coercion's fallback masquerading as one — so consumers
    must now handle the absent case explicitly rather than reading a plausible
    integer.
  - `id`, `artistId` and `albumId` are unchanged and remain `number`: those are
    the music tables' own AUTO_INCREMENT keys, a genuinely different key space
    from the `media_items` UUID.
  - **Impact today: none observed.** No client in the estate reads
    `mediaItemId` off these three interfaces, and the server does not emit the
    field in these payloads (S121 shipped zero payload change deliberately).
    The risk this closes is the first consumer to read it inheriting a wrong
    type. `phlix-windows-client` imports `MusicArtist` / `MusicAlbum` but pins
    `@phlix/contracts` to the `v0.3.12` tag, so it is unaffected until that pin
    is deliberately bumped — at which point its two music test fixtures
    (`tests/unit/MusicAlbumCard.test.tsx:15` `mediaItemId: 100` and `:55`, and
    `tests/unit/MusicArtistCard.test.tsx:15` `mediaItemId: null`) need the
    numeric literal replaced with a UUID string. `phlix-ui` does not use these
    interfaces at all.
  - ⚠ **Follow-up, verified 2026-08-07** (correction filed in `0.4.3`): the
    windows-client sentence above is now out of date and its action item is
    moot. `phlix-windows-client` has moved its pin to `v0.4.1` (which contains
    this change) and separately deleted both named fixtures along with the local
    `MusicAlbumCard`/`MusicArtistCard` components in favour of `@phlix/ui`
    (commit `8e52a08`). A repo-wide grep for `mediaItemId` in
    `phlix-windows-client` now returns **zero** hits. Current pins across the
    four sibling repos that declare a `@phlix/contracts` dependency in
    `package.json`: `phlix-ui` `v0.4.2`, `phlix-windows-client` `v0.4.1`,
    `phlix-mobile-client` `v0.4.0`, `phlix-tizen-client` `v0.3.12` — so only
    tizen still predates this change.

## [0.3.12] - 2026-07-20

⚠ Numbered as a patch, but the `MediaType` change below is **breaking** for any
consumer that had exhaustively switched on the old six-member union. The number
understates it; it is not retro-fixable without moving a published tag.

### Added

- `media`: `MediaType` widened from a stale six members to the **full 13-member
  `media_items.type` column ENUM, in schema order** — `movie`, `series`,
  `season`, `episode`, `track`, `music`, `album`, `artist`, `video`, `audio`,
  `book`, `photo`, `audiobook`. Eight members were missing (`track`, `music`,
  `album`, `artist`, `video`, `book`, `photo`, `audiobook`). The authoritative
  sources this must track verbatim are the server migrations (001 → 011 → 034),
  `MediaItemShaper::VALID_TYPES`, and the `type` enum in
  `phlix-shared/schemas/media-item.schema.json`.
- `media`: new `OtherMediaItem` interface — any item whose `type` has no
  dedicated interface, i.e. everything outside the
  `movie`/`series`/`season`/`episode` video hierarchy. Its discriminant is
  **derived** as `Exclude<MediaType, 'movie'|'series'|'season'|'episode'>`
  rather than listed by hand, so a future `MediaType` member lands here
  automatically and cannot silently escape the union.
- `media`: Phase C metadata sync. `ContentRating` now covers the US TV Parental
  Guidelines scale (`TV-Y`, `TV-Y7`, `TV-G`, `TV-PG`, `TV-14`, `TV-MA`) alongside
  the existing MPAA film scale — matching the server's expanded `ContentRating`
  vocabulary and the `rating`/`ratings[]` enums in phlix-shared. `NR` is
  normalized to `UNRATED` server-side and is deliberately absent. Purely additive.
- `media`: four new OPTIONAL, nullable detail-only fields on `MediaItem`
  (`trailer_url`, `trailer_key`, `trailer_site`, `logo_url`) plus `still_url`
  (episodes only, on `Episode`). These appear on `GET /api/v1/media/{id}` and are
  absent from the lean list shape; null when unavailable. Regenerated
  `dist/media.d.ts`. Backward-compatible — existing consumers are unaffected.

### Changed

- 🔴 **BREAKING** — `media`: `AnyMediaItem` is now
  `Movie | Series | Season | Episode | OtherMediaItem` and is **total**. It
  previously covered only the four hierarchy discriminants while the wire could
  carry `photo`/`book`/`track` rows, so the old docblock's advice to
  `switch (item.type)` with a `default` branch typed `never` was a lie about the
  runtime data — it just could not say so while `MediaType` omitted those
  members. A `default: never` over the widened union no longer compiles, which
  is the point: narrow `default` to `OtherMediaItem` and handle it, or switch on
  the specific discriminants you support and fall through for the rest.
- `media`: corrected the `MediaItem.poster_srcset` doc-comment (and the
  `test/types.test.ts` fixture) to describe the server's SV-3.4 local artwork
  cache. Once artwork is downloaded and resized on match, the server now emits
  a LOCAL sized-variant srcset pointing at its own
  `/api/v1/artwork/{id}?size=…` route (widths 185/342/500/780 + an `original`
  variant, served with cache headers), so offline/LAN installs get posters
  without reaching TMDB; the shaper only falls back to the `image.tmdb.org` CDN
  width-swap srcset (or `null`) when no local variant is cached. The
  `poster_srcset` TYPE is unchanged (`string | null`) — only the documented
  value shape and example fixture were stale (they described only the old TMDB
  CDN srcset). Producer-side sync point for the UI's responsive-poster support
  (U-N7).

### Removed

- 🔴 **BREAKING** — `media`: the bogus `'image'` member of `MediaType`. The
  photo kind is named **`photo`**; `image` is a scanner-side label keying the
  media scanner's file-extension set and is never emitted on the wire. The same
  stale list in `MediaItemShaper::VALID_TYPES` was silently relabelling real
  photo/book/audiobook/track rows as `"movie"` in API responses
  (phlix-server#527). These client-side unions are unchecked casts, so nothing
  failed at runtime — they were simply wrong. Do not reintroduce it. The same
  bogus member existed in the `phlix-ui` and `phlix-mobile-client` copies; this
  release was cut so they could repin and import from here instead of keeping a
  third and fourth divergent copy. Verified 2026-08-07: both now do
  (`phlix-ui/src/types/media-item.ts:19` and
  `phlix-mobile-client/src/types/media.ts:41` each
  `import type { MediaType } from '@phlix/contracts'`).

## [0.3.11] - 2026-07-10

### Added

- `events`: `WEBHOOK_EVENT.MEDIA_PLAYED: 'media.played'` for P9-S1 media.played webhook events.

## [0.3.10] - 2026-07-10

### Added

- `Audio`: `pickDefaultAudio` helper function to auto-select a audio track based on user's preferred BCP47 language tags.

## [0.3.8] - 2026-07-09

### Added

- `events`: `WEBHOOK_EVENT.MEDIA_ADDED: 'media.added'` for P9-S1 media.played/added webhook events.

## [0.3.7] - 2026-07-08

### Added

- `media`: `RatingValue` type for P1-S6 rating representation.
- `playback`: `ChapterInfo`, `TrickplayInfo`, and `MarkerTimeline` types for P2-S3 enhanced playback markers.

## [0.3.6] - 2026-07-08

### Added

- `library`: `MusicArtist`, `MusicAlbum`, `MusicTrack`, and `AudioPreferences` types for P7-S4 music library support.
- `playback`: `SyncPlay` group and session types for P8-S2 collaborative playback.

## [0.3.5] - 2026-07-08

### Added

- `media`: `AccessSchedule`, `ProfileTag`, and `StreamSession` types for P5-S4 access control and streaming sessions.

## [0.3.4] - 2026-07-08

### Added

- `media`: `SimilarItem`, `Recommendation`, and `Collection` types for P4-S4 recommendations.

## [0.3.3] - 2026-07-08

### Updated

- `playback`: `Chapter` and `Trickplay` types updated per P2-S3 spec.

## [0.3.2] - 2026-07-08

### Added

- `playback`: `AudioTrack` and `SubtitleTrack` types for P3B-S4.

## [0.3.1] - 2026-07-08

### Added

- `playback`: `Marker` and `PlayerPrefs` types for P3-S2.

## [0.3.0] - 2026-07-08

### Added

- `media`: `RatingSet` types, smart-rule `min_rating` filter, and manual-match types for P1-S6.

## [0.2.1] - 2026-07-08

### Fixed

- `playback`: `RenditionId` is no longer a strictly closed union. The server's
  `AbrLadder` emits a single source-sized fallback rung (`` `${height}p` ``,
  e.g. `'144p'`) for a source shorter than the 240p ladder floor — which the
  old fixed union could never represent, contradicting its own "the server
  emits exactly these" invariant. Split into `CanonicalRenditionId` (the
  documented canonical rungs) and `RenditionId = CanonicalRenditionId |
  `${number}p`` so the fallback id type-checks. Additive/widening only — no
  breaking removal; runtime values (`AUTO_QUALITY`, `pickDefaultRendition`) are
  unchanged (I1 cross-repo review finding).
- `playback`: corrected the endpoint attribution in the module + `PlaybackInfo`
  docblocks — the marker + `quality_ladder` shape is served by
  `GET /api/v1/media/{id}/playback-info` (`MediaItemController::getPlaybackInfo`),
  NOT `GET /api/v1/media/{id}/playback` (a distinct route returning a
  `{playback_info:{…media_sources…}}` wrapper). Docs-only (I1 finding).

## [0.2.0] - 2026-07-08

### Added

- `media`: new `MediaItemUserData` interface (`{ favorite: boolean; rating:
  number | null }`) plus a `user_data?: MediaItemUserData | null` field on
  `MediaItem`. The detail endpoint (`GET /api/v1/media/{id}`) attaches this
  per-user favorite/rating block via `WebPortalRouter::resolveUserData()`, which
  returns `array{favorite: bool, rating: int|null}|null` (`null` when
  unauthenticated or the favorites store is unwired). Optional + nullable models
  both "absent on list responses" and "null when unauthenticated". This is a
  DIFFERENT shape from the existing `UserData` (resume/watch ticks) and is a
  separate type by design (B2).
- `media`: new `LibrariesResponse` (`{ libraries: Library[] }`) and
  `LibraryResponse` (`{ library: Library }`) envelopes. Verified against the
  server: `WebPortalRouter::getLibraries()` / `LibraryController::index()` emit
  `{ libraries: [...] }`, and `WebPortalRouter::getLibrary()` emits
  `{ library: ... }` (the single library is WRAPPED, not bare) (B3).
- `media`: new `PagedMediaItemsResponse extends MediaItemsResponse` pinning
  `total`/`limit`/`offset` as required, for the `GET /api/v1/media`
  (`getMedia`) grid path which ALWAYS sends them. `MediaItemsResponse` keeps
  those counters optional and its docblock now explains why: the bare
  `GET /api/v1/libraries/{id}/items` (`getLibraryItems`) surface returns
  `{ items, limit, offset }` and OMITS `total`, so making `total` required on
  the base would break that consumer (B6).
- `media`: new `AnyMediaItem` discriminated union
  (`Movie | Series | Season | Episode`), narrowable on the `type` discriminant
  so consumers can `switch (item.type)` with compiler-enforced exhaustiveness
  (a `never`-typed default branch flags unhandled variants). All members inherit
  the base `MediaItem` fields, including the detail-only `user_data` block (F4).
- `playback`: contracts foundation for the multi-variant stream-quality / ABR
  feature — the client-side mirror of the server's ABR ladder types, verified
  field-for-field against `Phlix\Media\Streaming\Rendition::toArray()` and the
  `TranscodeController::start()`/`status()` responses. Consumed by the upcoming
  `phlix-ui` quality picker (E3) and native client rollouts (G1/G2/G3) (B1):
  - `Rendition` — one rung of the ladder (or the Original passthrough
    descriptor): snake_case wire shape `{id, label, width, height, bitrate,
    codecs, url, is_original, is_copy, video_bitrate}`. `url` is a signed
    per-variant media-playlist path, `null` in a playback-info preview (no job
    yet) and non-null on a real job's `variants[]`.
  - `RenditionId` — the 8 fixed lowercase rung ids (`'240p'` … `'2160p'`,
    `'original'`); `'original'` is a real rung (source passthrough), not a
    sentinel.
  - `AUTO_QUALITY` constant (`'auto'`) + `AutoQuality`/`QualitySelection`
    types — a UI-only "let ABR decide" sentinel kept provably distinct from a
    pinned `RenditionId` at the type level.
  - `TranscodeSubtitleTrack` — the transcode-job subtitle shape
    (`{index, language, label, default, url}`), distinct from the existing
    library `SubtitleTrack`.
  - `TranscodeStartResponse` (`POST /api/v1/media/{id}/transcode`) and
    `TranscodeStatusResponse` (`GET /api/v1/transcode/{jobId}/status`) — new
    interfaces mirroring the two transcode controller endpoints exactly, each
    carrying `variants: Rendition[] | null` (`null` only for a legacy pre-ABR
    job).
  - `PlaybackInfo.quality_ladder?: Rendition[] | null` — the pre-flight ABR
    ladder preview from `GET /api/v1/media/{id}/playback` (every entry's `url`
    is `null`; the whole field is `null` when the item lacks probed source
    metadata, and absent entirely on pre-A7 servers).
  - `pickDefaultRendition(variants, preferredId?)` — pure helper picking a
    sensible bootstrap rendition before ABR takes over: empty list →
    `undefined`; a matching `preferredId` → that rung; otherwise the median
    rung of the highest-first list (a conservative mid-tier default, and the
    sole rung when there is only one).

### Fixed

- `ticks`: `ticksToHms`, `formatRuntime`, and `formatDuration` now guard against
  non-finite (`NaN`/`Infinity`) and negative input — previously `ticksToHms(NaN)`
  yielded `"NaN:NaN"`. Such input is clamped to `0` and each function returns its
  existing zero-fallback (`"0:00"` / `"0 min"` / `""`). Valid-input output is
  unchanged (Q3).

- `README`: corrected the Usage example and Conventions note that wrongly
  treated `MediaItem.runtime` as **seconds** (a 60× error). `runtime` is TMDB
  **minutes** (per `MediaItemShaper::shape()` → `(int) metadata.runtime`);
  `duration` is the probed length in **seconds**. The example now prefers
  `item.duration` (seconds) and falls back to `item.runtime * 60` when deriving
  ticks. Docs-only; no code or type change.
- `playback`: corrected the server method name in the two `playback.ts`
  docblocks from `MediaItemController::playbackInfo()` to the real
  `MediaItemController::getPlaybackInfo()` (the shape was already correct).
  Docs-only; no code or type change.

### Changed

- `auth`: `JwtClaims` docblock now carries a prominent SECURITY warning — a
  *decoded* JWT is NOT a *verified* JWT. Never gate access or make
  authorization decisions client-side from decoded claims (`scope` / `sub` /
  `serverId`); treat them as display-only / hints, since only the server can
  verify the signature. Docs-only; no type change.
- `ticks`: `formatRuntime` and `formatDuration` docblocks now cross-reference
  each other (with `@see`), spelling out the differences — `"<n> min"` vs
  `"<m>m"` under an hour, and `"0 min"` vs `""` for zero/falsy input. Docs-only;
  no behavior change.

## [0.1.1] - 2026-06-26

### Added

- `media`: `MediaItem` now declares three fields the server emits on EVERY row
  (verified against `MediaItemShaper::shape()`): `sort_title?: string`
  (article-stripped sort title, `SortTitle::from($name)`),
  `poster_srcset?: string | null` (responsive TMDB poster `srcset`,
  `PosterSrcset::forPosterUrl()`; null for non-TMDB posters), and
  `duration?: number | null` (precise probed media length in SECONDS, distinct
  from `runtime` which is TMDB minutes; null until probed).

### Fixed

- `playback`: `ChapterMarker.title` changed from `title?: string` to
  `title: string | null` — `MediaItemController::getPlaybackInfo()` ALWAYS sets
  the `title` key but its value may be null, so the key is required and the
  value nullable (it was previously typed as an optional/absent key).
- `media`: corrected the `MediaItem.runtime` doc — it is TMDB MINUTES, not
  seconds (the seconds value is the new `duration` field). Confirmed the library
  item-count wire key is snake_case `item_count` (both
  `WebPortalRouter::getLibraries()` and `LibraryController::index()`).

## [0.1.0] - 2026-06-26

### Added

- Initial release: framework-agnostic TypeScript REST/wire DTO types + tiny
  pure helpers for Phlix, mirroring `detain/phlix-shared` and the server's JSON
  response shapes. No runtime framework dependencies.
- `media`: `MediaType`, `ContentRating`, `MediaItem` (full snake_case shape with
  detail-only `cast`/`crew`/`production_companies`/`studio`/`streams`/
  `stream_url`), `MediaPerson`, `ProductionCompany`, `MediaStream`, `UserData`,
  `Library`, `MediaItemsResponse`, `MediaItemResponse`, `Series`, `Movie`,
  `Season`, `Episode`.
- `playback`: `StreamInfo`, `MediaSource`, `SubtitleTrack`, `AudioTrack`,
  `DeviceProfile`, `WindowsDeviceProfile`, `SkipButtonSpec` (+ `SkipMarkers` /
  `PlaybackMarkers` aliases), `TimeMarker`, `ChapterMarker`, `PlaybackInfo`,
  `PlaybackBundle`, `PlaybackInfoResponse`, `PlaybackStartResponse`,
  `PlaybackProgress`, `PlaybackSession`.
- `auth`: `User`, `UserInfo`, `AuthResult`, `ProviderAuthResult`, `Session`,
  `JwtClaims`, and `JWT_ISS` / `JWT_AUD` / `JWT_TYPE` constants.
- `hub`: `HeartbeatDto`, `HeartbeatLibrary`, `ServerInfoDto`, `ClaimRequest`,
  `ClaimResponse`, `SERVER_STATUS` (camelCase payload keys, per the PHP
  `toPayload()`).
- `library`: `LibraryQuery`, `ServerSettings`, `SignupMode`.
- `events`: PSR-14 plugin event payload interfaces, webhook event interfaces,
  and `PLUGIN_EVENT` / `WEBHOOK_EVENT` / `WEBHOOK_EVENT_RESERVED` / `EVENT`
  name constants.
- `headers`: `X_PHLIX_DEVICE_ID` / `X_PHLIX_DEVICE_NAME` / `X_PHLIX_DEVICE_TYPE`
  / `X_PHLIX_SESSION_ID` constants, `DeviceType` union, and the pure
  `buildPhlixHeaders()` helper.
- `ticks`: `TICKS_PER_SECOND` / `_MINUTE` / `_HOUR`, `ticksToSeconds`,
  `secondsToTicks`, `ticksToMinutes`, `ticksToHms`, `formatRuntime`,
  `formatDuration` — all pure, matching the math in mobile `formatters.ts` and
  tizen `Helpers.js`.

[Unreleased]: https://github.com/detain/phlix-contracts/compare/v0.5.7...HEAD
[0.5.6]: https://github.com/detain/phlix-contracts/compare/v0.5.5...v0.5.6
[0.5.5]: https://github.com/detain/phlix-contracts/compare/v0.5.4...v0.5.5
[0.5.4]: https://github.com/detain/phlix-contracts/compare/v0.5.3...v0.5.4
[0.5.3]: https://github.com/detain/phlix-contracts/compare/v0.5.2...v0.5.3
[0.5.2]: https://github.com/detain/phlix-contracts/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/detain/phlix-contracts/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/detain/phlix-contracts/compare/v0.4.7...v0.5.0
[0.4.7]: https://github.com/detain/phlix-contracts/compare/v0.4.6...v0.4.7
[0.4.6]: https://github.com/detain/phlix-contracts/compare/v0.4.5...v0.4.6
[0.4.5]: https://github.com/detain/phlix-contracts/compare/v0.4.4...v0.4.5
[0.4.4]: https://github.com/detain/phlix-contracts/compare/v0.4.3...v0.4.4
[0.4.3]: https://github.com/detain/phlix-contracts/compare/v0.4.2...v0.4.3
[0.4.2]: https://github.com/detain/phlix-contracts/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/detain/phlix-contracts/compare/v0.4.0...v0.4.1
[0.3.13]: https://github.com/detain/phlix-contracts/compare/v0.4.0...v0.3.13
[0.4.0]: https://github.com/detain/phlix-contracts/compare/v0.3.12...v0.4.0
[0.3.12]: https://github.com/detain/phlix-contracts/compare/v0.3.11...v0.3.12
[0.3.11]: https://github.com/detain/phlix-contracts/compare/v0.3.8...v0.3.11
[0.3.8]: https://github.com/detain/phlix-contracts/compare/v0.3.7...v0.3.8
[0.3.7]: https://github.com/detain/phlix-contracts/compare/v0.3.6...v0.3.7
[0.3.6]: https://github.com/detain/phlix-contracts/compare/v0.3.5...v0.3.6
[0.3.5]: https://github.com/detain/phlix-contracts/compare/v0.3.4...v0.3.5
[0.3.4]: https://github.com/detain/phlix-contracts/compare/v0.3.3...v0.3.4
[0.3.3]: https://github.com/detain/phlix-contracts/compare/v0.3.2...v0.3.3
[0.3.2]: https://github.com/detain/phlix-contracts/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/detain/phlix-contracts/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/detain/phlix-contracts/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/detain/phlix-contracts/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/detain/phlix-contracts/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/detain/phlix-contracts/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/detain/phlix-contracts/releases/tag/v0.1.0
