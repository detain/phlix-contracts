---
description: Generated wire artifacts and cross-language golden-vector parity gates
globs:
  - src/routeManifest.generated.ts
  - src/mcp.ts
  - src/playback.ts
  - src/SyncPlay.ts
  - scripts/*.mjs
  - test/routeManifest.test.ts
  - test/*ShapeParity.test.ts
alwaysApply: false
---

# Generated wire artifacts & parity gates

- `src/routeManifest.generated.ts` is GENERATED — never hand-edit. Regenerate
  with `node scripts/generate-server-route-manifest.mjs <phlix-server-checkout>`
  (add `--server-sha <sha>` when the source is a pinned read-only export). It
  rewrites both `SERVER_ROUTE_MANIFEST` (436 `[method, pathTemplate]` tuples
  at this writing — `provenance.total` in `dist/server-route-manifest.json` is
  the live authority; `test/wireParityDocCurrency.test.ts` pins this figure
  against `provenance.total` so it cannot rot silently) and `SERVER_ROUTE_MANIFEST_PROVENANCE`; the sha pins AND
  the `CS22_MANIFEST_MD5` byte-freeze in `test/routeManifest.test.ts` must
  follow in the same commit (re-pin the md5 from the measured red, never guess).
  The generator is the SOLE writer of the table's shape: the const is emitted
  WITHOUT a type annotation so `as const` keeps the literal path union alive
  (phlix-contracts-005 — the widened readonly-array view is the separate
  `ServerRouteManifest` alias, never the const's annotation), `parseTuple`
  rejects any route character outside the emit-safe whitelist
  `[A-Za-z0-9{}/_.-]` at the boundary (phlix-contracts-020 — routes are
  interpolated into single-quoted TS literals, so the whitelist is what makes
  forged emit-time content impossible), and each source file's `count` plus the
  `shared` subtraction are computed over per-file DISTINCT tuples — an
  intra-file repeat is collapsed loudly (`console.warn`), never billed as
  cross-router sharing (phlix-contracts-021).
- `dist/error-codes.json`, `dist/mcp-scopes.json` and
  `dist/server-route-manifest.json` are emitted from the BUILT bundle by
  `scripts/emit-error-codes.mjs`, `scripts/emit-mcp-scopes.mjs` and
  `scripts/emit-server-route-manifest.mjs` (all three run inside
  `npm run build`), never hand-maintained — the non-JS consumers vendor those
  bytes.
- Wire shapes mirroring a server shaper carry an exported ordered key-list const
  (`AUDIO_TRACK_KEYS`, `SUBTITLE_TRACK_KEYS` in `src/playback.ts`;
  `SYNC_PLAY_*_KEYS` in `src/SyncPlay.ts`) plus a `WireKeysExact` tie
  (`TRACK_KEY_TIES`, `SYNC_PLAY_KEY_TIES`). The interface↔const tie is
  compile-time (`tsc`); the const↔fixture tie is runtime in
  `test/trackShapeParity.test.ts` / `test/syncPlayShapeParity.test.ts`. Renaming
  or adding a field means interface, const and fixture move together.
- Fixtures in `test/fixtures/stream-track-vectors.json` and
  `test/fixtures/syncplay-envelope-vectors.json` are CAPTURED from the real
  server by `scripts/dump-server-track-vectors.php` and
  `scripts/dump-server-syncplay-vectors.php` and record a provenance sha —
  re-dump them, do not edit them by hand.
