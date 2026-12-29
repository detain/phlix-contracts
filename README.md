# @phlix/contracts

[![CI](https://github.com/detain/phlix-contracts/actions/workflows/ci.yml/badge.svg)](https://github.com/detain/phlix-contracts/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/v/tag/detain/phlix-contracts?label=version&sort=semver)](https://github.com/detain/phlix-contracts/tags)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Framework-agnostic TypeScript REST/wire DTO types **plus** a handful of tiny
pure helpers for Phlix. This is the single source of truth for the
media / playback / auth / hub / library / event shapes, the estate error-code
registry, the server route manifest, and MCP scopes — the **wire SSOT and
parity oracle** for every Phlix client and both servers. Client *type
adoption* is partial, not universal: the registries and the shapes clients
already import are consumed directly, but ui keeps local media and hub graphs
rather than importing this package's DTOs, so a server shape change can rotate
here without ui's type-checker ever seeing it. The per-module truth — consumed,
parity-only, or unadopted — is the Consumer status table under Modules; the
"stop redeclaring divergent local types" outcome is the adoption duty, tracked
row by row there, not a present fact.

- **No runtime framework deps** — no Vue, React, axios, or Pinia. Types + pure
  functions only.
- Mirrors the PHP `detain/phlix-shared` package and the Phlix server's JSON
  response shapes.
- **SyncPlay WebSocket frame types are not here.** The live-socket message
  types and payload interfaces ship from `detain/phlix-syncplay` (the split
  `src/errors.ts:17-18` records); this package holds the REST-side SyncPlay
  shapes and the shared error-code vocabulary only.
- **REST/wire response types use the server's `snake_case` field names
  verbatim.** Deliberate `camelCase` exceptions include: `LibraryQuery`'s
  query params (`yearFrom`, `yearTo`, `libraryId`, `parentId`, `topLevel`)
  follow `library-query.schema.json`, and `JwtClaims.serverId` follows the PHP
  `JwtClaims::toPayload()` claim key; PHP-DTO mirrors (`UserInfo`,
  `ProviderAuthResult`) and PSR-14 event payloads also keep their PHP
  camelCase.
- **Hub DTOs use the `camelCase` payload keys** the PHP `toPayload()` emits.

## Install

`@phlix/contracts` is distributed as a **git-tagged dependency** (not published to
npm). Pin an exact tag — the pin below names it: `v0.5.10`, the newest release tag
as of the last currency pass over this figure (every tag-bound number in this
README re-states the tag it was measured from, so a reader can tell a stale
sentence from a wrong one). The
[tags page](https://github.com/detain/phlix-contracts/tags) is the authority
for the newest one, and `git ls-remote --tags origin` is the same answer from a
checkout:

```jsonc
// package.json
{
  "dependencies": {
    "@phlix/contracts": "github:detain/phlix-contracts#v0.5.10"
  }
}
```

```sh
npm install
```

Consumers pin the tag, never a branch or a bare commit sha — the hub S181
pin-skew gate rejects non-tag forms estate-wide. When a new tag is cut, the
rotation checklist (bump every consumer pin and carry its lockwalk/pin tests)
lives in `CONTRIBUTING.md`.

### Consuming the registries

The three machine-readable registries ship inside the tagged tarball as
prebuilt `dist/` artifacts — **reading them costs no build toolchain** (only
building this package does; see Development). The registry subpaths are
`./dist/error-codes.json`, `./dist/mcp-scopes.json`, and
`./dist/server-route-manifest.json` (the full `exports` map in `package.json`
also carries the root `.`, the typed `./routeManifest` subpath — see
Modules — and `./package.json`):

```ts
// ESM — JSON module import attribute (Node >=20.10, modern bundlers)
import errorCodes from '@phlix/contracts/dist/error-codes.json' with { type: 'json' };
```

```js
// CommonJS — plain require works straight from the tarball
const errorCodes = require('@phlix/contracts/dist/error-codes.json');
```

- **TypeScript consumers** usually skip the JSON subpaths entirely: the same
  data is typed at the root export (`ERROR_CODES`, per-domain unions, and
  `SERVER_ROUTE_MANIFEST` plus the `isServedRoute` matcher from
  `routeManifest.ts`, also importable as `@phlix/contracts/routeManifest`).
- **`@phlix/contracts/routeManifest` ships the full bundle, not a standalone
  chunk.** Its `import`/`require` conditions resolve to the same whole-package
  bundles the root export uses (`dist/phlix-contracts.js` and
  `dist/phlix-contracts.cjs`), because the build has one lib entry; an
  `isServedRoute` import therefore references the module graph that carries the
  ENTIRE tuple table — all `SERVER_ROUTE_MANIFEST.length` entries, a number
  `test/routeManifest.test.ts` pins equal to `provenance.total` in
  `dist/server-route-manifest.json`, so the table's size is never something a
  reader takes from prose. Bundler consumers tree-shake the unused exports
  away; unbundled Node/CJS and Metro consumers pay the real bytes. For a
  load-size figure, measure the artifact you actually installed, because the
  bytes move with every route regen: `v0.5.10` ships `dist/phlix-contracts.js`
  at 44,358 B (`v0.5.9` shipped the same file at 43,363 B — the delta is the
  post-tag regens, disclosed in the `0.5.10` section of `CHANGELOG.md`). The layout is a deliberate watch item, not an
  oversight (CTR-16 note in `CHANGELOG.md`). If a consumer only needs the route
  data, read the `./dist/server-route-manifest.json` subpath directly instead
  of importing the matcher.
- **PHP-side vendoring idiom** (as phlix-server and phlix-hub do): copy the
  registry JSON into the repo's contract-test fixture path and keep that
  repo's `ErrorCodesContractTest` byte-pin green — the pin test is the
  rotation authority, never a silent overwrite of the vendored copy.
- **Source maps ship in the published artifact, deliberately.** The build
  emits `dist/phlix-contracts.js.map` and `dist/phlix-contracts.cjs.map`
  (`vite.config.ts` `build.sourcemap: true`) and both ride in the tagged
  tarball. This is a public-source project — the `src/` those maps point
  into is already published on `github.com/detain` — so shipping them
  discloses nothing new and makes consumer stack traces land on real source
  lines. The owner ruling of 2026-12-29 (phlix-contracts::S-ctr-021,
  finding contracts-024) keeps emission ungated; the disclosure is recorded
  in the `[Unreleased]` section of `CHANGELOG.md`.

## Usage

```ts
import type { MediaItem } from '@phlix/contracts';

import {
  buildPhlixHeaders,
  ticksToSeconds,
  secondsToTicks,
  formatRuntime,
} from '@phlix/contracts';

// The example assumes values a live client already holds: `accessToken` is the
// bearer token from the auth store, `sessionId` identifies the SyncPlay session
// the user joined, and `item` is a `MediaItem` (imported above) from a media
// response.
const headers = buildPhlixHeaders({
  deviceId: 'win-123',
  deviceName: 'Living Room PC',
  deviceType: 'windows',
  token: accessToken,
  sessionId,
});

// `runtime` is in minutes (TMDB); `duration` is probed seconds.
// Prefer the probed seconds field when present:
const runtimeTicks = secondsToTicks(item.duration ?? (item.runtime ?? 0) * 60);
const seconds = ticksToSeconds(runtimeTicks);
const label = formatRuntime(runtimeTicks); // "1h 30m"
```

## Modules

The root barrel (`src/index.ts`) re-exports all 23 modules below (`internal/
wireKeys.ts` is the shared internal helper they build on — not a consumer
surface, so it is listed in the Consumer status table but not in the export
index). Each row's estate adoption is the Consumer status table beneath it:
`consumed:` names the repos with a direct `@phlix/contracts` import of that
module's symbols, `parity-only` means the module is enforced by this repo's
own shape-parity suites (and, for `routeManifest.ts`, vendored as JSON) but
imported by no client, and `unadopted` means no estate importer exists today —
the shape is wire-truthful and safe to take, it is simply not taken yet. The
census below is a 2026-12-27 direct-import sweep over every consumer repo's
`src/` and `test(s)/` trees; a hand-rolled local look-alike is named as such
because it is the adoption gap, not a consumer.

| Module        | Exports |
|---------------|---------|
| `media.ts`    | `MediaType`, `ContentRating`, `MediaItem`, `MediaPerson`, `ProductionCompany`, `MediaStream`, `MediaItemUserData`, `UserData`, `Library`, `LibrariesResponse`, `LibraryResponse`, `MediaItemsResponse`, `PagedMediaItemsResponse`, `MediaItemResponse`, `Series`, `Movie`, `Season`, `Episode`, `OtherMediaItem`, `AnyMediaItem` |
| `playback.ts` | `StreamProtocol`, `StreamInfo`, `MediaSource`, `CanonicalRenditionId`/`RenditionId`, `AUTO_QUALITY`/`AutoQuality`/`QualitySelection`, `Rendition`/`RENDITION_KEYS`, `TranscodeSubtitleTrack`, `TranscodeStartResponse`, `TranscodeStatusResponse`, `pickDefaultRendition`, `SubtitleTrack`, `AudioTrack`, `SUBTITLE_TRACK_KEYS`/`AUDIO_TRACK_KEYS`/`TRACK_KEY_TIES`, `DeviceProfile`, `WindowsDeviceProfile`, `SkipButtonSpec`/`SKIP_BUTTON_SPEC_KEYS`, `SkipMarkers`/`PlaybackMarkers`, `TimeMarker`/`TIME_MARKER_KEYS`, `PlaybackInfoChapter`/`PLAYBACK_INFO_CHAPTER_KEYS`, `Crossfade`/`CROSSFADE_KEYS`, `PlaybackConstraints`/`PLAYBACK_CONSTRAINTS_KEYS`, `PlaybackInfo` (`quality_ladder` key always present, value `Rendition[] \| null` — LW-069), `PlaybackInfoBase`/`PLAYBACK_INFO_KEYS`, `PLAYBACK_INFO_KEY_TIES` (+ the `*KeysTied` compile-time tie types), `PlaybackBundle`, `PlaybackInfoResponse`, `PlaybackStartResponse`, `PlaybackProgress`, `PlaybackSession` |
| `auth.ts`     | `User`, `UserInfo`, `AuthResult`, `ProviderAuthResult`, `Session`, `JwtClaims`, `JWT_ISS`/`JWT_AUD`/`JWT_TYPE` (+ `JwtIssuer`/`JwtAudience`/`JwtType`), `COOKIE_MODE`/`CookieMode` (since v0.5.8; absent from the `v0.5.7` tag) — token custody modes (COOKIE-DESIGN.md §2.1 — estate workspace-root doc, `../COOKIE-DESIGN.md` one directory above every `phlix-*` checkout, not vendored here: `cookie` = browser class, `bearer` = device class + http-LAN fallback) |
| `hub.ts`      | `HeartbeatDto`, `HeartbeatLibrary`, `ServerInfoDto`, `ClaimRequest`, `ClaimResponse`, `SERVER_STATUS`/`ServerStatus`, `HEARTBEAT_LIBRARY_KEYS`/`HEARTBEAT_DTO_KEYS`/`SERVER_INFO_DTO_KEYS`/`CLAIM_REQUEST_KEYS`/`CLAIM_RESPONSE_KEYS`, `HUB_KEY_TIES` (+ the `*KeysTied` compile-time tie types) |
| `library.ts`  | `LibraryQuery`, `LibrarySort`, `SortOrder`, `ServerSettings`, `SignupMode` |
| `events.ts`   | event payload interfaces (`PhlixEvent` base + per-event `*Event`) + `PLUGIN_EVENT`/`PluginEventName`, `WEBHOOK_EVENT`/`WebhookEventType`, `WEBHOOK_EVENT_RESERVED`, `EVENT` |
| `mcp.ts`      | `MCP_SCOPE`, `McpScope`, `MCP_SCOPES`, `MCP_TOKEN_PREFIX` (mirrored to `dist/mcp-scopes.json`) |
| `errors.ts`   | `ERROR_CODE`, `ERROR_CODES`, `ERROR_DOMAINS`/`ErrorDomain`, `ErrorCode`/`ErrorCodeIn`, per-domain code lists + unions, `SYNCPLAY_ERROR_CODES`/`SyncPlayErrorCode`, `LEGACY_SYNCPLAY_ERROR_CODES`, `SYNCPLAY_ERROR_CODE_TWINS` (mirrored to `dist/error-codes.json`) |
| `headers.ts`  | `X_PHLIX_*` header-name constants, `DeviceType`, `BuildPhlixHeadersOptions`, `buildPhlixHeaders` (its `X-Phlix-Device-Type` header is the server's cookie opt-out signal — COOKIE-DESIGN.md §2.1 — estate workspace-root doc, `../COOKIE-DESIGN.md`, not vendored; location note under `CP-NNN` in Reading conventions) |
| `ticks.ts`    | `TICKS_PER_SECOND`/`_MINUTE`/`_HOUR`, `ticksToSeconds`, `secondsToTicks`, `ticksToMinutes`, `ticksToHms`, `formatRuntime`, `formatDuration` |
| `Rating.ts`   | `Rating`, `MediaRatings`, `RatingValue`, `RatingSortKey`, `MinRatingFilter`, `MaxRatingFilter`, `SmartRuleField`, `MediaItemRatingSource`, `pickDisplayRating`, `ManualMatchOverride` |
| `Chapter.ts`  | `ChapterMarker`, `ChapterTrack`, `ChapterInfo`, `TrickplaySprite`, `TrickplayInfo`, `SkipConfig`, `MarkerTimeline` |
| `Marker.ts`   | `MarkerType`, `Marker`, `PlayerPrefs` |
| `Audio.ts`    | `pickDefaultAudio` (takes the wire `AudioTrack` from `playback.ts`) |
| `SimilarItem.ts` | `SimilarItem` |
| `Recommendation.ts` | `UserRecommendation`, `RecommendationList` |
| `Collection.ts` | `CollectionBoxSet`, `CollectionMember` |
| `AccessSchedule.ts` | `DayOfWeek`, `AccessSchedule` |
| `ProfileTag.ts` | `ProfileTag` |
| `StreamSession.ts` | `ProfileStreamLimit`/`PROFILE_STREAM_LIMIT_KEYS`, `StreamType`, `ActiveStream`/`ACTIVE_STREAM_KEYS`, `STREAM_SESSION_KEY_TIES` (+ `*KeysTied` tie types) |
| `Music.ts`    | `MusicArtist`, `MusicAlbum`, `MusicTrack`, `AudioPreferences` |
| `SyncPlay.ts` | `SyncPlayRole`, `SyncPlayPermission`, `SyncPlayMember`/`SyncPlayMembersDict`, `SyncPlayQueueItem`, `SyncPlayGroup` (`SyncPlayRoom` is a deprecated alias — dated removal target `v0.6.0` / 2027-03-31, see the Consumer status table), `SyncPlayGroupListItem`, the REST envelopes (`SyncPlayListGroupsResponse`, `SyncPlayCreateGroupResponse`, `SyncPlayGetGroupResponse`, `SyncPlayJoinGroupResponse`, `SyncPlayLeaveGroupResponse`, `SyncPlayErrorResponse`), `SYNC_PLAY_*_KEYS`, `SYNC_PLAY_KEY_TIES` — REST-side only: the WebSocket frame/message types ship from `detain/phlix-syncplay` |
| `routeManifest.ts` | `isServedRoute` (the client-side tuple-exact match law), plus `SERVER_ROUTE_MANIFEST`, `SERVER_ROUTE_MANIFEST_PROVENANCE` re-exported unchanged from `routeManifest.generated.ts` (generated, never hand-edited — see `scripts/generate-server-route-manifest.mjs`); also importable via the `@phlix/contracts/routeManifest` subpath — the subpath resolves to the full package bundle, see Consuming the registries |

### Consumer status

Per-module estate adoption, measured 2026-12-27 by sweeping every direct
`from '@phlix/contracts'` import statement in each consumer repo's `src/`,
`test/` and `tests/` trees (`node_modules` and build output excluded). The
five `github:detain/phlix-contracts#v0.5.9` pinners are `phlix-ui`,
`phlix-windows-client`, `phlix-tizen-client`, `phlix-mobile-client` and
`phlix-syncplay`; `phlix-server`, `phlix-hub` and `phlix-console-client`
consume the emitted `dist/` registries as vendored JSON fixtures, never as TS.
A `parity-only` or `unadopted` row is a wire-truthful shape nobody imports
yet — the release ritual still prices the whole surface as live, so this table
is the honest index of what a change here actually breaks downstream.

| Module | Status | Grep evidence (2026-12-27) |
|--------|--------|----------------------------|
| `media.ts` | consumed: ui, mobile — `MediaType` only | the only media.ts name in any import statement is `MediaType` (`phlix-ui/src/types/media-item.ts:19`, `phlix-mobile-client/src/types/media.ts:41`); ui hand-rolls its own media graph (`MediaItem = MediaDetail` at `phlix-ui/src/types/media-item.ts:320`) — the ui migration is a phlix-ui lane, not this repo's |
| `playback.ts` | consumed: tizen, mobile | `AudioTrack`/`SubtitleTrack` + `AUDIO_TRACK_KEYS`/`SUBTITLE_TRACK_KEYS` (`phlix-tizen-client/src/components/AudioTrackList.vue:23`, `tests/unit/TrackWireShape.test.ts:20`); `Rendition`/`QualitySelection`/`AUTO_QUALITY` (`phlix-mobile-client/src/types/playback.ts:18`, `src/components/player/quality.ts:19`) |
| `auth.ts` | consumed: ui — `CookieMode` only | `phlix-ui/src/api/tokenStore.ts:31`; `User`/`Session`/`JwtClaims` have no direct importer |
| `hub.ts` | parity-only | zero direct importers estate-wide; ui hand-rolls its hub graphs (`interface HubShare` at `phlix-ui/src/pages/ManageSharesPage.vue:45`, `interface HubServer` at `src/pages/MyServersPage.vue:59`) — the adopt-or-delete pair is a phlix-ui lane |
| `library.ts` | unadopted | zero direct importers; ui hand-rolls `LibraryQuery` (`phlix-ui/src/types/library-query.ts:8`), mobile hand-rolls `ServerSettings` (`phlix-mobile-client/src/types/admin.ts:257`) |
| `events.ts` | unadopted | zero direct importers of `WEBHOOK_EVENT`/`PLUGIN_EVENT`/`EVENT`; the webhook vocabulary ships as the vendored `test/fixtures/webhook-events.json` schema mirror instead; the legacy `MEDIA_ADDED` alias carries a dated removal clock — `v0.6.0` / no earlier than 2027-03-31, zero estate importers (`src/events.ts:161-166`) |
| `mcp.ts` | consumed: ui | `MCP_SCOPES`/`MCP_TOKEN_PREFIX` (`phlix-ui/src/api/mcp-tokens.test.ts:47`) |
| `errors.ts` | consumed: ui, mobile, syncplay (+ PHP-side JSON vendoring) | ui derives its lookup from `ERROR_CODES` (`phlix-ui/src/i18n/errors.ts:61`); syncplay re-exports `SyncPlayErrorCode` (`phlix-syncplay/src/messages.ts:689`); mobile imports the syncplay code lists (`phlix-mobile-client/src/__tests__/syncplay/syncplayErrors.test.ts:18`); server/hub/console byte-pin `dist/error-codes.json` (`phlix-server/tests/Fixtures/Contracts/`, `phlix-hub/tests/fixtures/contracts/`, `phlix-console-client/tests/fixtures/contracts-error-codes.json`) |
| `headers.ts` | consumed: windows, tizen, mobile | `buildPhlixHeaders`/`DeviceType` (`phlix-windows-client/src/renderer/main.ts:23`, `phlix-tizen-client/src/main.ts:18`); mobile re-exports the four `X_PHLIX_*` consts + `BuildPhlixHeadersOptions` (`phlix-mobile-client/src/types/contracts.ts:51-58`) |
| `ticks.ts` | consumed: mobile | `phlix-mobile-client/src/types/contracts.ts:62-68` |
| `Rating.ts` | consumed: mobile | `MediaRatings` (`phlix-mobile-client/src/components/RatingBadge.tsx:11`, `src/api/FavoritesManager.ts:11`) |
| `Chapter.ts` | consumed: tizen | `ChapterMarker` (`phlix-tizen-client/src/components/ChapterList.vue:24`, `src/pages/ChaptersPage.vue:20`) |
| `Marker.ts` | unadopted | zero direct importers (`MarkerType`/`Marker`/`PlayerPrefs` name-grep: 0 hits in all five pinners' sources) |
| `Audio.ts` | unadopted | `pickDefaultAudio` has zero estate callers |
| `internal/wireKeys.ts` | internal | not barrel-exported — the shared helper behind every `*_KEYS` const; consumers see it only through those consts and the parity suites |
| `SimilarItem.ts` | unadopted | zero direct importers; mobile hand-rolls `SimilarItem` (`phlix-mobile-client/src/types/media.ts:245`) |
| `Recommendation.ts` | consumed: tizen, mobile | `UserRecommendation` (`phlix-tizen-client/src/components/RecommendationCard.vue:19`); mobile re-export (`phlix-mobile-client/src/types/contracts.ts:74`) |
| `Collection.ts` | unadopted | zero direct importers (`CollectionBoxSet`/`CollectionMember`: 0 hits) |
| `AccessSchedule.ts` | consumed: tizen, mobile | `AccessSchedule`/`DayOfWeek` (`phlix-tizen-client/src/parentalScheduleRows.ts:36`, `phlix-mobile-client/src/api/ParentalControlsManager.ts:12`) |
| `ProfileTag.ts` | consumed: tizen, mobile | `phlix-tizen-client/src/pages/ParentalControlsPage.vue:30`; mobile re-export (`phlix-mobile-client/src/types/parental.ts:37`) |
| `SyncPlay.ts` | consumed: ui, tizen | `SyncPlayRole`/`SyncPlayPermission`/`SyncPlayGroup` (`phlix-ui/src/types/syncplay.ts:23`, `src/api/syncplay.ts:24`, `phlix-tizen-client/src/stores/useSyncPlayStore.ts:134`); the `@deprecated` `SyncPlayRoom` alias carries a dated removal clock — `v0.6.0` / no earlier than 2027-03-31, zero estate importers (`src/SyncPlay.ts:184-193`) |
| `StreamSession.ts` | consumed: tizen, mobile | `ProfileStreamLimit` (`phlix-tizen-client/src/pages/ParentalControlsPage.vue:30`, `phlix-mobile-client/src/types/parental.ts:37`) |
| `Music.ts` | unadopted | zero direct importers; ui hand-rolls its music graph (`interface MusicAlbum` at `phlix-ui/src/types/music.ts:28`) |
| `routeManifest.ts` | parity-only (JSON channel) | zero direct TS importers of `SERVER_ROUTE_MANIFEST`/`isServedRoute`; consumption is the vendored `dist/server-route-manifest.json` copies — console, roku, tizen, mobile, hub fixtures + ui's route-gate harness (`phlix-ui/src/api/test/server-route-manifest.json`) — rotated by the S-ctr-019 cascade |

Registry provenance, deliberately:

- `dist/mcp-scopes.json` is emitted from `src/mcp.ts`, `dist/error-codes.json`
  from `src/errors.ts`, and `dist/server-route-manifest.json` from
  `src/routeManifest.generated.ts` — all three regenerate inside `npm run build`
  and are byte-exact-gated in CI; nothing under `dist/` is ever hand-edited.
- `auth.ts`, `media.ts`, and `library.ts` mirror the SERVER wire;
  `library.ts`'s `ServerSettings` carries the server's dotted
  `server_settings` keys (`hwaccel.*`, `tmdb.api_key`, `auth.signup_mode`, …),
  not the hub's settings schema — that lives in `detain/phlix-shared`.
- `hub.ts` is the HUB portal's own DTO shape only; the server-relay proxy
  envelope is deliberately not part of this package.

## Conventions

- Ticks are 100-nanosecond units (Plex/Jellyfin convention):
  `1 second = 10,000,000 ticks`. `runtime` on `MediaItem` is in **minutes**
  (TMDB), `duration` is the probed length in **seconds** — neither is ticks;
  playback positions are in ticks.
- `MediaType` mirrors the full `media_items.type` column ENUM (13 members, in
  schema order) and must track the server migrations,
  `MediaItemShaper::VALID_TYPES`, and `media-item.schema.json` verbatim. The
  photo kind is `photo`, never `image` — `image` is a scanner-side label that
  never reaches the wire.
- `AnyMediaItem` is total: `Movie`/`Series`/`Season`/`Episode` plus the
  `OtherMediaItem` catch-all (derived with `Exclude`), so a `switch (item.type)`
  `default` branch narrows to `OtherMediaItem` rather than `never`.
- `MediaItem.actors` is a flat `string[]` and stays flat. The rich cast objects
  live on the detail-only `cast[]`.
- Detail-only fields (`cast`, `crew`, `production_companies`, `studio`,
  `streams`, `stream_url`) appear only on `GET /api/v1/media/{id}`.
- The stable machine error code on the wire is the SSOT for *what went wrong*
  (`errors.ts`, mirrored to `dist/error-codes.json`): clients localize by code,
  the server's English `message`/`error` text is a debug fallback, and there is
  no server-side i18n or protocol locale negotiation. Wire values are never
  renamed lightly — a rename is a wire break.
- **Break-on-upgrade is the contract for exhaustive error-code consumers**:
  minting codes is additive on the wire and lands as a **last-position
  (patch-numbered) bump** per this package's own precedent — `v0.5.1` carried
  +55 codes and `v0.5.3` carried +2, both patch-numbered — but the number
  understates it: every mint grows the exported unions, so a consumer typed
  `Record<ErrorCode, …>` (or over any per-domain `…ErrorCode` union) must gain
  a row for every newly minted code — expect a red type-check on the upgrade
  that adds registry rows; that is by design, it is how a new wire code cannot
  silently slip past a handler. A consumer that must not break on upgrade pins
  `Partial<Record<…ErrorCode, …>>` plus a default fallback instead. Release
  entries that move registry bytes carry this standing line.
- **Emitted-bundle syntax ceiling**: `vite.config.ts` pins
  `build.target: 'es2019'`, so `dist/phlix-contracts.js` and
  `dist/phlix-contracts.cjs` never exceed ES2019 syntax — TV webview
  consumers may load the committed `dist/` bundles directly.
- `src/routeManifest.generated.ts`, `dist/mcp-scopes.json`,
  `dist/error-codes.json` and
  `dist/server-route-manifest.json` are generated — regenerate them, never
  hand-edit. Wire shapes with an exported key-list const (`AUDIO_TRACK_KEYS`,
  `SUBTITLE_TRACK_KEYS`, `SYNC_PLAY_*_KEYS`) are gated against the captured
  server fixtures in `test/fixtures/`.

### Golden vectors

`test/fixtures/` ships four **golden-vector** files — wire payloads captured
from the real `detain/phlix-server` emit sites, each with a provenance header
recording the `serverSha` and the authority classes it was dumped from
(regeneration commands, refuse-drift rules, and throwaway-MySQL requirements
are under Development). This package's acceptance bar for its key-list consts:

| Fixture | Pinned by | Key sets |
|---------|-----------|----------|
| `stream-track-vectors.json` | `test/trackShapeParity.test.ts` | `AUDIO_TRACK_KEYS`, `SUBTITLE_TRACK_KEYS` |
| `syncplay-envelope-vectors.json` | `test/syncPlayShapeParity.test.ts` | `SYNC_PLAY_*_KEYS` + the REST envelopes |
| `playback-info-vectors.json` | `test/playbackShapeParity.test.ts` | `PLAYBACK_INFO_KEYS` (+ rendition shapes) |
| `stream-session-vectors.json` | `test/streamSessionShapeParity.test.ts` | `PROFILE_STREAM_LIMIT_KEYS`, `ACTIVE_STREAM_KEYS` |

Run-your-client recipe: in each fixture, every recorded `response`/`state`/
entry value is **emitted bytes decoded from real server output** — only the
input literals are hand-built (the `playback-info` and `syncplay-envelope`
`$comment` fields say so; the `stream-track` and `stream-session` comments
instead record generation from the real server classes). That makes the
four files a shared conformance corpus for any client: feed each recorded
payload through your client's JSON parse + model layer and assert the decoded
object carries exactly the recorded keys and values — the same check the four
parity suites above run against this package's types. If your parser diverges
on a recorded key, either it disagrees with the server's actual wire output
(client bug) or your server build is past the fixture's provenance `serverSha`
(regenerate against that sha via the dump scripts — never hand-edit).

## Development

```bash
npm install
npm run lint        # eslint (no-explicit-any)
npm run typecheck   # tsc --noEmit (strict)
npm run build       # typecheck + vite lib (ES+CJS) + d.ts + dist/mcp-scopes.json + dist/server-route-manifest.json + dist/error-codes.json
npm run test:run    # vitest run
npm run test:run -- --coverage   # + v8 coverage; writes ./coverage/lcov.info (CI uploads it to Codacy)
npm run verify:cites  # dev-side cite tripwire over src/errors.ts file:line
                      # cites (needs sibling phlix-hub/phlix-server checkouts;
                      # --hub/--srv set their paths, or env
                      # PHLIX_CONTRACTS_HUB_REPO / PHLIX_CONTRACTS_SRV_REPO
                      # override the ../ defaults; --window N / --json tweak
                      # the sweep; deliberately NOT in CI — private siblings +
                      # heuristics)

# regenerate the server-verified wire fixtures — server checkout is REQUIRED
# as argv 1 (never defaulted), regenerate ONLY against the provenance
# serverSha each fixture records, then re-run the parity suites:
php scripts/dump-server-track-vectors.php /path/to/phlix-server \
  > test/fixtures/stream-track-vectors.json          # pure array IO: no DB
php scripts/dump-server-syncplay-vectors.php /path/to/phlix-server \
  > test/fixtures/syncplay-envelope-vectors.json     # needs a THROWAWAY MySQL:
  # PHLIX_VEC_MYSQL_HOST / PHLIX_VEC_MYSQL_PORT / PHLIX_VEC_MYSQL_USER /
  # PHLIX_VEC_MYSQL_PASSWORD env — never point it at estate data
php scripts/dump-server-playback-info-vectors.php /path/to/phlix-server \
  > test/fixtures/playback-info-vectors.json         # same THROWAWAY MySQL env
php scripts/dump-server-stream-session-vectors.php /path/to/phlix-server \
  > test/fixtures/stream-session-vectors.json        # same THROWAWAY MySQL env
  # THREE of the four hard-refuse a checkout that is not at their recorded
  # authority sha — dump-server-syncplay-vectors.php (the S415 ruling
  # authority), dump-server-playback-info-vectors.php (LW-069) and
  # dump-server-stream-session-vectors.php (LW-065) each compare
  # `git rev-parse HEAD` to their AUTHORITY_SHA and exit 1 on drift. The
  # fourth, dump-server-track-vectors.php, is RECORD-ONLY: it refuses a
  # checkout that cannot yield a full 40-char sha, but never compares that sha
  # to any recorded authority — it only stamps what it resolved into the
  # fixture provenance, so keeping that dumper honest is the operator's duty
  # (dump it against the sha the wave records, never against an arbitrary tip).

# regenerate src/routeManifest.generated.ts from a phlix-server checkout
node scripts/generate-server-route-manifest.mjs <phlix-server-checkout>
```

Building this package (not consuming it) needs the CI toolchain: Node 24, per
`.github/workflows/ci.yml` — which also holds `dist/` byte-fresh: CI re-runs
`npm run build` and fails on any `git diff` under `dist/`, so the regenerated
`dist/` commits in the same change as its source. The `engines.node >=18`
field describes the CONSUMABLE `dist/`, not the vite-8 build itself.

### Reading conventions

Notation the README, source docblocks, and CHANGELOG use throughout:

- **`(+N)`** — in an emit-site cite (e.g. ``srv AuthMiddleware.php:62 (+24 controller/helper sites)``),
  "N further emit sites are not enumerated"; the full set lives in the server source.
- **`#NNN`** — a GitHub PR/issue number in the repo the surrounding prose names.
- **`SNNN`** — an estate audit-program ticket (S280 = the route-manifest generation
  program; S249 = the MCP-scope census this package also vendors).
- **`CP-NNN`** — a Cookie Program row: the estate token-custody program
  COOKIE-DESIGN.md specifies. Locating that doc: it lives in the estate
  workspace root — the directory that holds all the `phlix-*` checkouts, i.e.
  `../COOKIE-DESIGN.md` relative to this repo (on the estate host:
  `/home/sites/phlix/COOKIE-DESIGN.md`) — and is not vendored into any package
  tarball, so every COOKIE-DESIGN.md §-cite in this README and in source
  docblocks resolves only against an estate workspace layout. (CP-001 = the
  `COOKIE_MODE` custody marker this package
  records; CP-011 = the cookie dual-emit lane). Rows also carry the program's
  knock-on work (CP-025 = the `verify:cites` re-anchor sweep after cookie-era churn).
- **`LW-NNN`** — an estate-review ledger row: one cross-repo review finding and the
  cure that answers it (LW-040 = the `WireKeysExact` consolidation; LW-069 = the
  `PlaybackInfo` key-set truth). Source and test docblocks cite the row a pin answers.
- **`CD-Na`** — an owner ruling recorded in COOKIE-DESIGN.md (workspace-root doc —
  location under `CP-NNN` above; CD-1a..CD-8a, ruled
  2026-11-05); e.g. CD-2a = the envelope law (device-class requests never receive
  `Set-Cookie`), CD-3a = the https/localhost `Secure` law.
- **`W1`/`W1b`/`W2`/`W3`/`W5`** — the numbered server/hub emit-wave lanes that promoted
  wire literals onto the dotted `code` channel (each tag names the lane its codes landed in).
  The `W`-prefix is shared vocabulary: the settings-program lanes number their own
  sequence the same way, so a lone `W4` in this repo's CHANGELOG-era prose names the
  server settings wave 4 (a header-file lane), never an emit wave.
- **`tripwire`** — `npm run verify:cites` (`scripts/check-error-cites.mjs`), which
  token-verifies every `hub`/`srv`-prefixed `File.php:NN` cite in `src/errors.ts`
  against the sibling working trees.
- **`mint`** — to coin a new `ErrorCode` registry entry; the registry is frozen outside
  deliberate mint commits.
- **`carrier`** — an endpoint that relays another service's error verbatim instead of
  owning its own emit site.
- **`dual placement`** — a transitional server response that sets the dotted code on
  `code` while the legacy literal rides the `error` text field.
- **`stamp`** — the currency annotation (a date plus repo/sha) naming what a verification
  pass last checked against.

## License

MIT
