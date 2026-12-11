/**
 * errors.ts — the estate error-code registry (lane W1 of the error-code doctrine).
 *
 * DOCTRINE (owner-approved): the stable machine error code carried on the wire
 * is the single source of truth for *what went wrong*. Clients localize by code;
 * the server's English `message`/`error` text is a debug fallback, never a
 * parsing target. There is NO server-side i18n and NO protocol-level locale
 * negotiation — servers speak codes, clients speak languages.
 *
 * SHAPE ON THE WIRE:
 *  - REST (server + hub `Error` envelope): `{ error: <human text>, code: <machine
 *    code> }`. The server openapi declares `code` as a "Machine-readable dotted
 *    error code (e.g. auth.not_admin)"; the hub openapi declares it as a stable
 *    machine code drawn from this closed vocabulary, pinned byte-for-byte to the
 *    hub's vendored registry fixture (`ErrorCodesContractTest`) with its enum
 *    pinned to the same fixture, listed in registry emission order.
 *  - SyncPlay WebSocket (`ErrorPayload`, defined in the `phlix-syncplay`
 *    package, not here): `{ error_code?: string, code?: string, message: string }`
 *    with the SPEC read order `error_code` first, then `code`. Servers keep
 *    emitting that payload shape; this module is the code *vocabulary*, not the
 *    envelope.
 *
 * NAMING (forward doctrine): new codes are `domain.snake_case` dotted. Legacy
 * wire values are listed VERBATIM — they are live traffic and renaming one is a
 * breaking wire change (that is a W2-era tagged cascade, not a W1 edit).
 *
 * SEMVER & COMPATIBILITY (union-growth law): registry mints land as
 * last-position bumps per the repo's own precedent (`v0.5.1` carried +55
 * codes, `v0.5.3` carried +2). That numbering is WIRE-true — no code is
 * renamed, no shape moves — and TYPE-false for exhaustive consumers: every
 * mint grows the exported domain unions (`ErrorCode`, the `ErrorCodeIn<D>`
 * projections, `FederationErrorCode`, `SyncPlayTwinErrorCode` and through it
 * `SyncPlayErrorCode`), so a consumer holding a complete
 * `Record<…ErrorCode, …>` map or a `switch` closed with `default: never`
 * hits a COMPILE-TIME break (TS2741-class) at the very re-pin that
 * "additive" promised was safe — the estate's mobile client hit exactly this
 * on `queue_limit_exceeded` at `v0.5.3`. The break-on-upgrade is BY DESIGN
 * (a new wire code must not slip past a handler silently); consumers that
 * must not break pin `Partial<Record<…>>` plus a default fallback. The
 * PHP-side counterpart of the same law: any release moving
 * `dist/error-codes.json` bytes REQUIRES the downstream registry-JSON
 * fixture pins to rotate. Release law going forward: every CHANGELOG entry
 * that mints codes carries the type-level-break callout for exhaustive
 * consumers in the words of the repo's own 0.3.12 precedent ("⚠ Numbered as
 * a …, but … **breaking** for any consumer that had exhaustively switched
 * on the old … union. The number understates it.") — adopted via the
 * M-CONTRACTS-01/06 forward-correction entry (2026-10-30) and the README
 * Conventions break-on-upgrade bullet.
 *
 * COORDINATE CURRENCY: the current re-sweep ran on 2026-12-11 at the final
 * PLATE-wave consumer tips hub b06ee5c8ea14f0f315a2f178644a3fb1b65f29d1 /
 * server dd2ed3dff24315708647d1b2c4bb87c0939cfbc0 with the default
 * nearest-line window — the dev-only tripwire exits 0 there (ok 424,
 * problems 0). The sweep opened at ok 171 problems 264 across 435 parsed
 * cites: large but mechanical. Content-follow (extract the stamp line
 * verbatim, relocate its contiguous block in the current tree, re-anchor
 * to the new head) auto-resolved 240; a measured emit-line pass fixed 24
 * splicer false-positives and digit artifacts; the rest were adjudicated
 * by hand against the source. Vanished surfaces are recorded coord-free
 * rather than pinned to a lie: the hub ACME 501 frame (deleted with its
 * unrouted route in the cert-path removal wave), the in-request plugin
 * install/update/no-source emits (retired to queued 202 jobs), and the
 * 403 frames de-orbited into byte-identical 404 laws (server.not_owned,
 * not_server_owner, not_share_owner, not_request_owner) — honest
 * word-site cites or none; eleven cites left the parsed set that way,
 * 435 down to 424, the anti-vacuity floor clear against 400. Key
 * re-anchors of the era: the SyncPlay carrier trio moved to srv 2087,
 * 2157, 2211 with the queue-cap gate at 1396; the hub enrollment expiry
 * arms moved to DeregisterHandler 99 and RenewHandler 100; the Alexa
 * map rows re-set in the 248 to 261 block and the reject sites across
 * the 357 to 922 region; the claim-code arms landed at 416 and 425.
 * The registry rows are byte-unchanged: docs-only, no code, no wire;
 * the owner-frozen registry md5 trio held. This file's comment text
 * rides inside the committed dist, so the rebuilt errors.d.ts and both
 * source maps land in the same commit as these edits — the wave-three
 * freshness-gate lesson the `b64b1e9` cure records: a stamp drift
 * committed src-alone reddens contracts-ci. Preceding eras are narrated
 * in the CHANGELOG (its `[Unreleased]` and release entries), the single
 * source for stamp history; this header deliberately carries only the
 * current stamp. Re-sweep with `npm run verify:cites`
 * (scripts/check-error-cites.mjs) after any hub/server error-file churn,
 * then re-stamp the paragraph above.
 *
 * CONTENTS:
 *  1. Every dotted and bare-snake code actually emitted on the wire today by
 *     phlix-server or phlix-hub, PLUS the W1b dotted twins of every
 *     code-shaped value the server/hub emit-waves will place on the wire
 *     (verified at source; file:line in per-entry refs). FIELD PLACEMENT: the
 *     registry describes vocabulary, not channel. Most entries ride the machine
 *     `code`/`error_code` field today; a documented minority still ride the
 *     human `error` TEXT field (or a machine sub-field like `denial_type`) and
 *     each such domain carries a caveat docblock. The SCREAMING-form values the
 *     first drafts flagged for flipping (`UNAUTHENTICATED`,
 *     `ENROLLMENT_TOKEN_EXPIRED`, `ALEXA_*`, the hub claim/protocol/relay
 *     families) have LANDED dual placement in hub W3: the dotted forward form
 *     rides `code` and the legacy SCREAMING literal is parked byte-identical
 *     in the same payload's `error` TEXT — clients may match either channel.
 *     The server text-only families (`identity.*`, `provider.*`, `oauth.*`,
 *     `ldap.*`, `auth.missing_credentials` / `auth.invalid_credentials` and
 *     the four profile text traps) are the remaining `error`-TEXT minority;
 *     their per-domain "the emit-wave will promote them" caveats stay until
 *     they land.
 *  2. `legacy` — the 12 SCREAMING_SNAKE codes of the SyncPlay WebSocket wire
 *     history (the exact `sendError`/`Messages::error` literal set in
 *     `phlix-server/src/Session/SyncPlay/SyncPlayManager.php` and
 *     `phlix-server/src/Server/WebSocket/MessageHandler.php`). Nine still
 *     emit raw on the current server; the `*_FAILED` trio was retired from
 *     current emit by the server #798 carrier flip (its three fallback
 *     literals are now the dotted twins) but stays REGISTERED and
 *     client-resolved for in-flight and older-server traffic — it is wire
 *     history, not dead vocabulary; do not remove.
 *  3. `syncplay` — dotted twins for the coarse `*_FAILED` prose-carrier
 *     family, plus the queue-cap specialization. Wire status
 *     (re-verified at srv da430a9d, see the domain docblock below for the
 *     file:line evidence): ALL EIGHT rows are LIVE on the wire — the seven
 *     twin rows with server #798, and the eighth row
 *     `syncplay.queue_limit_exceeded` with server 7baa398a: the
 *     playback-queue cap at srv SyncPlayManager.php:1396 emits it directly
 *     while the group-count cap keeps `syncplay.group_limit_reached` at
 *     :764 — the documented split. The four INNER-PATH specializations —
 *     `syncplay.group_limit_reached`, `syncplay.group_not_found`,
 *     `syncplay.invalid_password`, `syncplay.group_full` — reach the client
 *     because the create/join carriers forward any inner code through
 *     `$result['error_code'] ?? '..._failed'` and fall back to the dotted
 *     coarse twin when the inner failure set no code. The `syncplay.*_failed`
 *     trio went LIVE with server #798: `syncplay.create_failed` is the
 *     create-carrier fallback at srv SyncPlayManager.php:2087,
 *     `syncplay.join_failed` the join-carrier fallback at srv
 *     SyncPlayManager.php:2157, and `syncplay.leave_failed` the leave
 *     carrier's direct emit at srv SyncPlayManager.php:2211 (its inner
 *     failure paths carry no `error_code`). The flip was client-unblocked
 *     before it landed: console #167 + roku #90 proved both clients already
 *     resolve either shape. `SYNCPLAY_ERROR_CODE_TWINS` below is the
 *     migration table — now complete for this family; the SCREAMING trio
 *     stays registered for older-server traffic (see `legacy`).
 *
 * REGISTERED IN W1b (previously W2-era triage; every emit site re-verified
 * at phlix-server 838da686 / phlix-hub c023a341):
 *  - Hub server-lifecycle text-field traps → dotted twins:
 *    `HUB_PROTOCOL_UNSUPPORTED` → `hub.protocol_unsupported`, `HUB_INTERNAL_ERROR` →
 *    `hub.internal_error`, `SERVER_KEY_INVALID` → `server.key_invalid`, the
 *    `CLAIM_CODE_*` trio → `claim.*`, `AUTHORIZATION_FAILED` ("Server ID
 *    mismatch") → `auth.server_mismatch`.
 *  - Hub code-channel SCREAMING values → dotted forward-form twins:
 *    `UNAUTHENTICATED` → `auth.unauthenticated`, `ENROLLMENT_TOKEN_EXPIRED` →
 *    `auth.enrollment_expired`, the 14 `ALEXA_*` rejection codes → `alexa.*`.
 *  - Server middleware pseudo-codes/machine sub-fields → `stream.limit_exceeded`
 *    (← `StreamLimitExceeded` + `denial_type=stream_limit_exceeded`),
 *    `access.scheduled` (← `AccessScheduled`), `profile.not_found` (←
 *    `denial_type=profile_not_found`). The CastingEnabledMiddleware site
 *    already emits the registered `casting.disabled` on `code` with only prose
 *    in the interpolated `error` text — no new code needed there.
 *  - Server text-snake family (AccountLink/AuthProvider/OIDC/GitHub/LDAP
 *    surfaces) → `identity.*`, `provider.*`, `oauth.*`, `ldap.*`, plus
 *    `auth.missing_credentials` / `auth.invalid_credentials`.
 *
 * NOT IN THIS REGISTRY (still excluded — registering these would freeze a lie):
 *  - Hub relay handshake internals `INVALID_TOKEN` and `SERVER_MISMATCH`:
 *    `InvalidArgumentException` MESSAGES thrown by `onConnect` in hub
 *    RelayServerHandler.php:78,83,87 on the WS server-attach path. The handler
 *    has no production caller of `onConnect` yet (dormant path); were it live,
 *    the throws would be logged by relay-worker catch sites — they never surface
 *    as a `code`-field value or client-reachable code-shaped text, so they are
 *    worker diagnostics, not wire codes.
 *  - RFC 6749/6750 OAuth codes the hub emits in the `error` field
 *    (`invalid_client`, `invalid_grant`, `access_denied`, `server_error`,
 *    `invalid_token`, `insufficient_scope`, …) — those are spec-mandated OAuth
 *    wire values, frozen by the RFC, not estate codes.
 *  - Numeric codes: JSON-RPC `-32700…-32603` (hub `JsonRpc.php`) and UPnP/DLNA
 *    SOAP fault codes (server `Dlna/*`) — different channel, different type.
 *  - Defined-but-never-emitted constants: `profile.not_owned`
 *    (`ProfileNotOwnedException`, swallowed in `AuthManager::resolveProfile-
 *    ForUser`), server `HubClient` fallbacks `UNKNOWN`/`UNAUTHORIZED`/
 *    `HEARTBEAT_FAILED` (internal server↔hub diagnostics), and the
 *    `Messages::error` docblock examples `GROUP_FULL`/`INVALID_PASSWORD`.
 *  - Text words that are display aliases of ALREADY-registered codes — the
 *    hub W3 emit-wave co-emits them with their twins, no new vocabulary:
 *    `SERVER_NOT_FOUND` (hub ServerController.php:208,262, and the
 *    hub SubdomainController.php:162 allocation 404 where hub #322 landed the
 *    dual placement — dotted on `code`, legacy literal parked in `error`
 *    TEXT; clients may match either) → `server.not_found`;
 *    `MISSING_SERVER_ID` (hub SubdomainController.php:100,199,
 *    RelayController.php:64, ClientMountController.php:137 — dotted
 *    `missing_server_id` on `code`, legacy text parked) → `missing_server_id`
 *    (common); `UNAUTHORIZED` (hub SubdomainController.php:116,126,133,139,150,
 *    209,219,226,232,243, RelayController.php:80,90,97,103,114 — 401 enrollment
 *    gates; the hub wave attached `auth.required` / `auth.enrollment_expired` /
 *    `auth.server_mismatch` on `code` per message, legacy text parked);
 *    `UPGRADE_REQUIRED` (hub RelayController.php:148, ClientMountController.php:183)
 *    co-emits `relay.ws_http_endpoint` / `relay.client_ws_endpoint` on `code`;
 *    `NOT_IMPLEMENTED_VIA_HTTP` and
 *    `NOT_IMPLEMENTED` (hub ClientMountController.php:193, RelayController.php:172)
 *    co-emit the registered relay.* codes on `code` in the same payload;
 *    the former Subdomain 501 twin left the hub with its route in the
 *    cert-path removal wave — covered.
 *
 * The JSON mirror `dist/error-codes.json` is generated by
 * `scripts/emit-error-codes.mjs` from the built bundle — same bridge as
 * `dist/mcp-scopes.json` for PHP consumers (hub/server have no Node step).
 * `test/errors.test.ts` pins every wire value independently and byte-freezes
 * the WORKING-COPY artifact; committed-freshness is gated in CI by the
 * whole-tree `git diff --exit-code -- dist/` step that runs immediately
 * after `npm run build` (the build heals the working copy before the suite
 * runs, so the test alone cannot see a stale COMMITTED file in CI).
 *
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */
/**
 * The registry, nested by domain namespace. Key = stable identifier, value =
 * exact wire string. Insertion order is contractual: `ERROR_CODES` and
 * `dist/error-codes.json` preserve it, so consumers may pin the list ordered.
 */
declare const CODES: {
    /**
     * Authentication/authorization gate failures, spoken by BOTH servers.
     * CAVEAT (W1b, updated post-hub-W3): the hub emit-wave promoted
     * `auth.unauthenticated`, `auth.enrollment_expired` and
     * `auth.server_mismatch` to the dotted forward form on the `code` channel —
     * the legacy SCREAMING values (`UNAUTHENTICATED`,
     * `ENROLLMENT_TOKEN_EXPIRED`, `AUTHORIZATION_FAILED`) now ride the `error`
     * TEXT field of the same payloads, so clients may match either channel.
     * `auth.missing_credentials` / `auth.invalid_credentials` (server
     * AccountLink surface) still ride the `error` TEXT field only; the server
     * emit-wave will promote them.
     */
    readonly auth: {
        /** srv AuthMiddleware.php:62 (+24 controller/helper sites) · hub AuthMiddleware.php:145 */
        readonly REQUIRED: "auth.required";
        /** srv AdminMiddleware.php:101 (+9) · hub AdminMiddleware.php:57 */
        readonly NOT_ADMIN: "auth.not_admin";
        /** hub AuthMiddleware.php:150, McpController.php:357 */
        readonly INVALID_TOKEN: "auth.invalid_token";
        /** hub AuthMiddleware.php:200 — token subject has no user row */
        readonly USER_NOT_FOUND: "auth.user_not_found";
        /**
         * srv SignupDisabledException.php:28 → srv AuthController.php:223
         * (`SignupDisabledException::ERROR_CODE` passthrough)
         */
        readonly SIGNUPS_DISABLED: "auth.signups_disabled";
        /**
         * srv AccountInactiveException.php:31 → srv AuthController.php:310
         * (`errorCode` passthrough)
         */
        readonly ACCOUNT_PENDING: "auth.account_pending";
        /** srv AccountInactiveException.php:32 */
        readonly ACCOUNT_DISABLED: "auth.account_disabled";
        /** srv PasswordChangeRequiredException.php:60 */
        readonly PASSWORD_CHANGE_REQUIRED: "auth.password_change_required";
        /**
         * hub ServerClaimController.php:211 — 401 on the claim route when no user
         * resolves. Hub W3 promoted the site: dotted `auth.unauthenticated` rides
         * the `code` channel, the SCREAMING `UNAUTHENTICATED` is parked in the
         * `error` TEXT field of the same payload (dual placement).
         */
        readonly UNAUTHENTICATED: "auth.unauthenticated";
        /**
         * hub EnrollmentJwtMiddleware.php:46,51 — the missing-bearer-token and
         * missing-kid gates route to `invalidToken()` (:90-93, dotted
         * `auth.invalid_token` + legacy SCREAMING text); the validation-failure
         * branch (:60-62) classifies via `classifyEnrollmentJwt` and only a true
         * expiry reaches the `expired()` helper (:81-83), which emits the dotted
         * forward form on the `code` channel with the
         * SCREAMING `ENROLLMENT_TOKEN_EXPIRED` parked in the `error` TEXT
         * (W3 dual placement); hub ServerController.php:258-263 mapError arm does
         * the same (throw sources: DeregisterHandler.php:99,
         * RenewHandler.php:108, HeartbeatHandler.php:143,147).
         */
        readonly ENROLLMENT_EXPIRED: "auth.enrollment_expired";
        /**
         * hub ServerController.php:76,81,81,81 — 403 refusals when the
         * enrollment token's serverId doesn't match the path serverId. Hub W3
         * promoted: dotted `auth.server_mismatch` rides `code`, the legacy
         * `AUTHORIZATION_FAILED` is parked in the `error` TEXT field (dual
         * placement). The "Server ID mismatch" arms of the hub 401 enrollment
         * gates landed the same dual placement in hub W3: hub
         * SubdomainController.php:115,242 and hub RelayController.php:99 now
         * attach `auth.server_mismatch` to `code` with the legacy `UNAUTHORIZED`
         * parked in the `error` TEXT — the pre-W3 `unauthorized()`-helper
         * deferral described by earlier drafts is obsolete.
         */
        readonly SERVER_MISMATCH: "auth.server_mismatch";
        /**
         * srv AccountLinkController.php:287 — 400 when the link-identity POST
         * carries no credentials; the TEXT today is `missing_credentials`. Rides
         * the `error` TEXT field only; the server emit-wave will promote it to the
         * `code` channel; clients match in `error` text until then.
         */
        readonly MISSING_CREDENTIALS: "auth.missing_credentials";
        /**
         * srv AccountLinkController.php:324 — 401 when submitted credentials fail
         * to verify; the TEXT today is `invalid_credentials`. Rides the `error`
         * TEXT field only; the server emit-wave will promote it to the `code` channel;
         * clients match in `error` text until then.
         */
        readonly INVALID_CREDENTIALS: "auth.invalid_credentials";
    };
    /**
     * Server↔hub conversation failures: the server-side account-linking family
     * (phlix-server, all three on the `code` channel) plus the hub-side
     * protocol-envelope failures (phlix-hub). CAVEAT (W1b, updated
     * post-hub-W3): the last two entries were SCREAMING pseudo-codes
     * (`HUB_PROTOCOL_UNSUPPORTED`, `HUB_INTERNAL_ERROR`) on
     * ServerClaimController/ServerController refusals and mapError defaults;
     * hub W3 promoted them — the dotted form now rides the `code` channel and
     * the SCREAMING originals ride the `error` TEXT field (dual placement).
     */
    readonly hub: {
        /** srv AccountLinkController.php:404, HubTokenController.php:110 */
        readonly NOT_ENROLLED: "hub.not_enrolled";
        /** srv AccountLinkController.php:415, HubTokenController.php:118 */
        readonly TOKEN_REQUIRED: "hub.token_required";
        /** srv AccountLinkController.php:429,426, HubTokenController.php:124 */
        readonly JWT_INVALID: "hub.jwt_invalid";
        /**
         * hub ServerClaimController.php:129,311 · hub ServerController.php:64,69 ·
         * hub HubProtocolMiddleware.php:41-42 — 400 when the `protocol` header is
         * absent or not `phlix-hub`. Hub W3 promoted: dotted rides `code`, the
         * SCREAMING `HUB_PROTOCOL_UNSUPPORTED` is parked in the `error` TEXT of
         * the same payload (dual placement; clients may match either).
         */
        readonly PROTOCOL_UNSUPPORTED: "hub.protocol_unsupported";
        /**
         * hub ControllerErrorFrames.php:184 — the mapError default 500 that the
         * ServerClaimController and ServerController mapError arms delegate to.
         * Hub W3 promoted: dotted rides `code`, the
         * SCREAMING `HUB_INTERNAL_ERROR` is parked in the `error` TEXT (dual
         * placement; clients may match either).
         */
        readonly INTERNAL_ERROR: "hub.internal_error";
    };
    /**
     * Hub claim-code exchange failures (phlix-hub `ClaimRequestHandler` →
     * `ServerClaimController::mapError`). CAVEAT (W1b, updated post-hub-W3):
     * the three arms rode the `error` TEXT field as SCREAMING pseudo-codes; hub
     * W3 promoted them — every arm now carries the dotted form on the `code`
     * channel with the SCREAMING original parked byte-identical in the same
     * payload's `error` TEXT (dual placement; clients may match either).
     */
    readonly claim: {
        /**
         * hub ServerClaimController.php:268 (404 arm 266-271) ← throws at
         * hub ClaimRequestHandler.php:362,403 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_NOT_FOUND` parked in `error` text (dual).
         */
        readonly CODE_NOT_FOUND: "claim.code_not_found";
        /**
         * hub ServerClaimController.php:274 (410 arm 272-277) ← throw at
         * hub ClaimRequestHandler.php:416 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_EXPIRED` parked in `error` text (dual).
         */
        readonly CODE_EXPIRED: "claim.code_expired";
        /**
         * hub ServerClaimController.php:280 (409 arm 278-283) ← throw at
         * hub ClaimRequestHandler.php:425 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_ALREADY_CLAIMED` parked in `error` text (dual).
         */
        readonly CODE_ALREADY_CLAIMED: "claim.code_already_claimed";
    };
    /** Hub-side server lookup/tunnel failures (phlix-hub). */
    readonly server: {
        /**
         * hub ServerProxyController.php:1098 (+4 controllers). REUSE TARGET —
         * LANDED (hub #322): hub SubdomainController.php:162 — the
         * subdomain-allocation 404 now carries `server.not_found` on the `code`
         * channel with the legacy SCREAMING `SERVER_NOT_FOUND` parked
         * byte-identical in the same payload's `error` TEXT (dual placement;
         * clients may match either channel).
         */
        readonly NOT_FOUND: "server.not_found";
        /**
         * hub ServerManageController.php:58 — the owner-check 403 was de-orbited into the
         * byte-identical 404 `server.not_found` law (S-hub-edge-22; the proxy-path leg of
         * the same law answers 404 at hub ServerProxyController.php:1113); the detail
         * and relay-token surfaces no longer carry any 403 frame here
         */
        readonly NOT_OWNED: "server.not_owned";
        /** hub ServerProxyController.php:1142 — relay tunnel not connected */
        readonly RELAY_UNAVAILABLE: "server.relay_unavailable";
        /** hub ServerProxyController.php:1149, RelayProxyManager.php:817 */
        readonly OFFLINE: "server.offline";
        /** hub RelayProxyManager.php:333 */
        readonly NO_TUNNEL: "server.no_tunnel";
        /**
         * hub ServerClaimController.php:319 (400 arm 319-324) ← throws at
         * hub ClaimRequestHandler.php:802,802,802,802,802 — the server's Ed25519
         * key failed validation during claim. Hub W3 promoted: dotted rides
         * `code`, the SCREAMING `SERVER_KEY_INVALID` is parked in the `error`
         * TEXT (dual placement; clients may match either).
         */
        readonly KEY_INVALID: "server.key_invalid";
    };
    /** Hub reverse-proxy scope gates. */
    readonly proxy: {
        /** hub ServerProxyController.php:1181,1181 */
        readonly SCOPE_DENIED: "proxy.scope_denied";
    };
    /** Hub bandwidth quota gate. */
    readonly quota: {
        /** hub ServerProxyController.php:1566 */
        readonly EXCEEDED: "quota.exceeded";
    };
    /**
     * Concurrent-stream throttle gates (hub proxy + server middleware).
     * CAVEAT (W1b, updated post-server-W2): `stream.limit` rides the hub
     * `code` channel. The server twin below was promoted by the server W2
     * emit-wave: `stream.limit_exceeded` now rides the `code` channel
     * positionally, the CamelCase pseudo-code `StreamLimitExceeded` is parked in
     * the `error` TEXT field and the `denial_type` machine mirror is kept
     * (dual placement; clients may match `code`, `error` text or `denial_type`).
     */
    readonly stream: {
        /** hub ServerProxyController.php:1274 */
        readonly LIMIT: "stream.limit";
        /**
         * srv StreamLimitMiddleware.php:150-154 (429) ·
         * PreRouterFastPaths.php:997-999 (429) — `'code' =>
         * 'stream.limit_exceeded'` alongside the parked `'error' =>
         * 'StreamLimitExceeded'` and `'denial_type' => 'stream_limit_exceeded'`
         * mirror (server W2 dual placement).
         */
        readonly LIMIT_EXCEEDED: "stream.limit_exceeded";
    };
    /**
     * Server scheduled-access window gate (phlix-server). CAVEAT (W1b,
     * updated post-server-W2): promoted by the server W2 emit-wave —
     * `access.scheduled` rides the `code` channel positionally, the CamelCase
     * pseudo-code `AccessScheduled` is parked in the `error` TEXT field
     * (dual placement; clients may match either).
     */
    readonly access: {
        /**
         * srv AccessScheduleMiddleware.php:308-310 (window) · 384-386 (the two
         * no-profile fail-closed arms, consolidated into one builder) — 403 outside
         * the profile's allowed window; `'code' => 'access.scheduled'` with
         * `'error' => 'AccessScheduled'` parked in text (server W2).
         */
        readonly SCHEDULED: "access.scheduled";
    };
    /** Hub→server upstream gateway failures. */
    readonly gateway: {
        /** hub ServerProxyController.php:1362, RelayProxyManager.php:966, RelayProxyBridge.php:421 */
        readonly TIMEOUT: "gateway.timeout";
    };
    /** Hub relay endpoint-shape refusals. */
    readonly relay: {
        /** hub ClientMountController.php:183,193 — HTTP hit on the client WS mount */
        readonly CLIENT_WS_ENDPOINT: "relay.client_ws_endpoint";
        /** hub RelayController.php:146,173 — HTTP hit on the server WS endpoint */
        readonly WS_HTTP_ENDPOINT: "relay.ws_http_endpoint";
        /** hub RelayProxyManager.php:395 */
        readonly ENCODE_ERROR: "relay.encode_error";
    };
    /** Hub MCP-surface tool-protocol failures (machine `code`, not JSON-RPC numbers). */
    readonly mcp: {
        /** hub McpToolRegistry.php:154 */
        readonly UNKNOWN_TOOL: "mcp.unknown_tool";
        /** hub McpToolRegistry.php:166 */
        readonly SCOPE_DENIED: "mcp.scope_denied";
        /** hub McpToolContext.php:231 */
        readonly STREAMING_UNSUPPORTED: "mcp.streaming_unsupported";
        /** hub McpController.php:247 */
        readonly SSE_NOT_ACCEPTABLE: "mcp.sse_not_acceptable";
        /** hub McpController.php:310 */
        readonly UNSUPPORTED_PROTOCOL_VERSION: "mcp.unsupported_protocol_version";
    };
    /** Hub MCP personal-access-token CRUD. */
    readonly mcp_token: {
        /** hub McpTokenController.php:149 */
        readonly NO_VALID_SCOPES: "mcp_token.no_valid_scopes";
        /** hub McpTokenController.php:205 */
        readonly NOT_FOUND: "mcp_token.not_found";
    };
    /**
     * Hub Alexa adapter failures on the machine channel. CAVEAT (W1b,
     * updated post-hub-W3): the fourteen signature-verification entries below
     * used to ride the `code` channel in SCREAMING form — every
     * `AlexaSignatureMiddleware` reject() payload carried `'code' => 'ALEXA_*'`.
     * Hub W3 landed the flip: reject() (hub AlexaSignatureMiddleware.php:1022-1048)
     * maps each legacy literal through `REJECTION_CODE_MAP` (:247-261), putting
     * the dotted form on `code` and parking the `ALEXA_*` literal byte-identical
     * in the `error` TEXT (dual placement; clients may match either). An
     * unmapped literal now fails fast with a `LogicException` inside reject() —
     * the registry is load-bearing there.
     */
    readonly alexa: {
        /** hub AlexaMediaGateway.php:203 — 501 payload */
        readonly STREAMING_UNSUPPORTED: "alexa.streaming_unsupported";
        /** hub AlexaSkillController.php:215 */
        readonly MALFORMED_ENVELOPE: "alexa.malformed_envelope";
        /**
         * hub AlexaSignatureMiddleware.php:357 — fail-closed catch around
         * verification itself. W3 dual placement: dotted on `code`, legacy
         * `ALEXA_VERIFICATION_ERROR` parked in `error` TEXT (map row :248).
         */
        readonly VERIFICATION_ERROR: "alexa.verification_error";
        /**
         * hub AlexaSignatureMiddleware.php:373 — no cert-chain-Url header.
         * `ALEXA_MISSING_CERT_CHAIN_URL` parked in TEXT (map row :249).
         */
        readonly MISSING_CERT_CHAIN_URL: "alexa.missing_cert_chain_url";
        /**
         * hub AlexaSignatureMiddleware.php:378 — no Signature header.
         * `ALEXA_MISSING_SIGNATURE_HEADER` parked in TEXT (map row :250).
         */
        readonly MISSING_SIGNATURE_HEADER: "alexa.missing_signature_header";
        /**
         * hub AlexaSignatureMiddleware.php:383 — empty request body.
         * `ALEXA_EMPTY_BODY` parked in TEXT (map row :251).
         */
        readonly EMPTY_BODY: "alexa.empty_body";
        /**
         * hub AlexaSignatureMiddleware.php:386 — cert URL outside the Amazon
         * allowlist. `ALEXA_CERT_URL_REJECTED` parked in TEXT (map row :252).
         */
        readonly CERT_URL_REJECTED: "alexa.cert_url_rejected";
        /**
         * hub AlexaSignatureMiddleware.php:574 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — Amazon cert fetch
         * failed. `ALEXA_CERT_FETCH_FAILED` parked in TEXT (map row :253).
         */
        readonly CERT_FETCH_FAILED: "alexa.cert_fetch_failed";
        /**
         * hub AlexaSignatureMiddleware.php:416 + `errorCode()`-forwarded arms
         * :722,728,735,762,768 (via :405) — `ALEXA_CERT_CHAIN_MALFORMED`
         * parked in TEXT (map row :254), plus the hub ChainVerification.php:97
         * fallback.
         */
        readonly CERT_CHAIN_MALFORMED: "alexa.cert_chain_malformed";
        /**
         * hub AlexaSignatureMiddleware.php:411,420 — signature check failed.
         * `ALEXA_SIGNATURE_INVALID` parked in TEXT (map row :255).
         */
        readonly SIGNATURE_INVALID: "alexa.signature_invalid";
        /**
         * hub AlexaSignatureMiddleware.php:722 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — cert validity
         * window. `ALEXA_CERT_EXPIRED` parked in TEXT (map row :256).
         */
        readonly CERT_EXPIRED: "alexa.cert_expired";
        /**
         * hub AlexaSignatureMiddleware.php:748 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — cert SAN is not an
         * Alexa domain. `ALEXA_CERT_SAN_MISMATCH` parked in TEXT
         * (map row :257).
         */
        readonly CERT_SAN_MISMATCH: "alexa.cert_san_mismatch";
        /**
         * hub AlexaSignatureMiddleware.php:736 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — chain does not anchor
         * on the Amazon root. `ALEXA_CERT_CHAIN_UNTRUSTED` parked
         * in TEXT (map row :258).
         */
        readonly CERT_CHAIN_UNTRUSTED: "alexa.cert_chain_untrusted";
        /**
         * hub AlexaSignatureMiddleware.php:895,910,916 (`rejectTimestamp`) —
         * Timestamp header unparseable. `ALEXA_TIMESTAMP_MALFORMED` parked in
         * TEXT (map row :259).
         */
        readonly TIMESTAMP_MALFORMED: "alexa.timestamp_malformed";
        /**
         * hub AlexaSignatureMiddleware.php:903,908 (`rejectTimestamp`) — no
         * Timestamp header. `ALEXA_TIMESTAMP_MISSING` parked in TEXT (map row
         * :260).
         */
        readonly TIMESTAMP_MISSING: "alexa.timestamp_missing";
        /**
         * hub AlexaSignatureMiddleware.php:922 (`rejectTimestamp`) — timestamp
         * older than the skew window. `ALEXA_TIMESTAMP_STALE` parked in TEXT
         * (map row :261).
         */
        readonly TIMESTAMP_STALE: "alexa.timestamp_stale";
    };
    /** Hub subdomain/TLS provisioning. */
    readonly tls: {
        /** retired with the unrouted refresh-cert surface (see the SubdomainController class docblock); stays registered for older-server traffic */
        readonly ACME_NOT_IMPLEMENTED: "tls.acme_not_implemented";
    };
    /** Server CSRF origin gate. */
    readonly csrf: {
        /** srv Workerman/HttpHandler.php:292 */
        readonly INVALID_ORIGIN: "csrf.invalid_origin";
    };
    /** The actor resolved from the token itself (hub /me). */
    readonly user: {
        /**
         * hub MeController.php:58 — dotted; distinct from the admin-domain BARE
         * wire value `user_not_found`
         */
        readonly NOT_FOUND: "user.not_found";
    };
    /** Server plugin admin/catalog surface. */
    readonly plugin: {
        /** srv PluginAdminController.php:154 */
        readonly NAME_REQUIRED: "plugin.name.required";
        /** srv PluginAdminController.php:157 */
        readonly NOT_FOUND: "plugin.not_found";
        /** srv PluginAdminController.php:313 */
        readonly URL_REQUIRED: "plugin.url.required";
        /** srv PluginAdminController.php:321 */
        readonly URL_INVALID_SCHEME: "plugin.url.invalid_scheme";
        /** srv PluginAdminController.php:337 */
        readonly URL_BLOCKED: "plugin.url.blocked";
        /** retired from in-request emit — installs run as queued 202 jobs now; stays registered for older servers */
        readonly INSTALL_FAILED: "plugin.install.failed";
        /** srv PluginAdminController.php:450 */
        readonly ENABLE_FAILED: "plugin.enable.failed";
        /** srv PluginAdminController.php:209,209 */
        readonly SETTINGS_INVALID: "plugin.settings.invalid";
        /** srv PluginAdminController.php:250 */
        readonly SETTINGS_VALIDATION_FAILED: "plugin.settings.validation_failed";
        /** srv PluginAdminController.php:586 */
        readonly TEST_NOT_SUPPORTED: "plugin.test_not_supported";
        /** retired from in-request emit — updates run as queued 202 jobs now; stays registered for older servers */
        readonly UPDATE_FAILED: "plugin.update.failed";
        /** retired from in-request emit — no-source failures now land on the job record; stays registered for older servers */
        readonly UPDATE_NO_SOURCE: "plugin.update.no_source";
        /** srv PluginCatalogController.php:303 */
        readonly CATALOG_URL_REQUIRED: "plugin.catalog.url.required";
        /** srv PluginCatalogController.php:313 */
        readonly CATALOG_URL_DUPLICATE: "plugin.catalog.url.duplicate";
        /** srv PluginCatalogController.php:291 */
        readonly CATALOG_URL_INVALID: "plugin.catalog.url.invalid";
        /** srv PluginCatalogController.php:226 */
        readonly AUTO_UPDATE_INVALID: "plugin.auto_update.invalid";
        /** srv PluginCatalogController.php:272 */
        readonly CATALOG_CHANNEL_INVALID: "plugin.catalog.channel.invalid";
    };
    /** Server library CRUD. */
    readonly library: {
        /** srv LibraryController.php:1153 */
        readonly DELETE_ALL_CONFIRM_REQUIRED: "library.delete_all.confirm_required";
    };
    /** Server TMDB metadata lookups. */
    readonly metadata: {
        /** srv TmdbUnconfiguredException.php:31 */
        readonly TMDB_UNCONFIGURED: "metadata.tmdb_unconfigured";
        /** srv MediaPosterController.php:147, MediaMatchController.php:148,218 */
        readonly TMDB_UNREACHABLE: "metadata.tmdb_unreachable";
        /** srv MediaMatchController.php:131 */
        readonly NO_QUERY: "metadata.no_query";
        /** srv MediaMatchController.php:199 */
        readonly BAD_TMDB_ID: "metadata.bad_tmdb_id";
        /** srv MediaMatchController.php:225 */
        readonly NO_MATCH: "metadata.no_match";
    };
    /** Server poster management. */
    readonly poster: {
        /** srv MediaPosterController.php:235 */
        readonly MISSING_URL: "poster.missing_url";
        /** srv MediaPosterController.php:243 */
        readonly POSTER_NOT_CANDIDATE: "poster.poster_not_candidate";
    };
    /**
     * Server profile PIN/switch/denial gates. Dotted wire values that CURRENTLY
     * RIDE A NON-`code` FIELD, not the `code` channel: the first four emit the
     * string with NO `code` key — srv ProfilesController.php:219
     * `profile.use_switch`, srv ProfilesController.php:274 `profile.last_profile`,
     * srv ProfilesController.php:403 `profile.no_pin`, srv
     * ProfilesController.php:407 `profile.pin_mismatch`. `profile.not_found` was
     * promoted by the server W2 emit-wave and now rides the `code` channel with
     * the `denial_type` machine mirror kept (see its ref). The W1b text-field
     * families named in the module header carry the same promote-in-W2
     * caveat per domain. Until then, clients match the first four strings in
     * `error` text, not in `code`.
     */
    readonly profile: {
        /** srv ProfilesController.php:219 */
        readonly USE_SWITCH: "profile.use_switch";
        /** srv ProfilesController.php:274 */
        readonly LAST_PROFILE: "profile.last_profile";
        /** srv ProfilesController.php:403 */
        readonly NO_PIN: "profile.no_pin";
        /** srv ProfilesController.php:407 */
        readonly PIN_MISMATCH: "profile.pin_mismatch";
        /**
         * srv StreamLimitMiddleware.php:104-107,100-103 (403) ·
         * srv PreRouterFastPaths.php:1025-1027 (403) — the request carries a profile
         * that doesn't exist. Server W2 promoted it: `'code' =>
         * 'profile.not_found'` rides the `code` channel alongside the parked
         * `'error' => 'StreamLimitExceeded'` and the machine `'denial_type' =>
         * 'profile_not_found'` mirror (dual placement; clients may match any).
         */
        readonly NOT_FOUND: "profile.not_found";
    };
    /** Server DLNA allowlist gate. */
    readonly dlna: {
        /** srv DlnaAllowlistMiddleware.php:138 */
        readonly FORBIDDEN: "dlna.forbidden";
    };
    /** Server casting feature flag gate. */
    readonly casting: {
        /** srv CastingEnabledMiddleware.php:119 */
        readonly DISABLED: "casting.disabled";
    };
    /**
     * Server QuickConnect device-pairing rail (bare snake on the `code` field).
     * Wave audit (R-TIZEN-W2-C1): the approve rail's vocabulary is COMPLETE. At
     * srv f50e2df3 the controller emits exactly these six words plus
     * `common.invalid_request` (QuickConnectController lines 259 and 302) and
     * `common.invalid_payload` (lines 381 to 407) — every literal the rail speaks
     * is already registered, and the approve route is already in the generated
     * manifest (`POST /api/v1/auth/quick-connect/{code}/approve`). So an external
     * approver surface (phone, tablet, plain browser page) needs NO new mint: what
     * is missing is a client that offers the button, which is a ui/mobile feature
     * ask, not a wire-contract change. Coordinates here are prose by design — this
     * header cites nothing; the per-entry lines below carry the machine-checked
     * emits.
     */
    readonly quickconnect: {
        /** srv QuickConnectController.php:247 */
        readonly UNAUTHORIZED: "unauthorized";
        /** srv QuickConnectController.php:286 */
        readonly INVALID_SECRET: "invalid_secret";
        /** srv QuickConnectController.php:291 */
        readonly PAIRING_NOT_PENDING: "pairing_not_pending";
        /** srv QuickConnectController.php:430 — consent gate on telemetry heartbeat */
        readonly CONSENT_REQUIRED: "consent_required";
        /** srv QuickConnectController.php:548 */
        readonly PAIRING_NOT_FOUND: "pairing_not_found";
        /** srv QuickConnectController.php:596 */
        readonly STORAGE_UNAVAILABLE: "storage_unavailable";
    };
    /**
     * Cross-surface validation/envelope codes: bare snake words carrying no
     * resource name, emitted by more than one controller (or by both servers).
     * Every row here is LIVE on the wire — the last rail that was minted
     * RESERVED (`not_found`, R-HUB-W2-C1) went live when the hub flipped its
     * two unmatched-route fallbacks onto it.
     */
    readonly common: {
        /** srv Response.php:315 · hub Response.php:271 — the central 429 builder; both Application seams delegate */
        readonly RATE_LIMITED: "rate_limited";
        /** srv AuthController.php:423,465 (LDAP) */
        readonly PROVIDER_UNAVAILABLE: "provider_unavailable";
        /** srv QuickConnectController.php:261,322 · hub InviteLinkController.php:200 */
        readonly INVALID_REQUEST: "invalid_request";
        /**
         * hub FederationController.php:188 · InviteLinkController.php:133 ·
         * LibraryShareController.php:54,54
         */
        readonly INVALID_BODY: "invalid_body";
        /** srv QuickConnectController.php:408-434 · hub AdminUpdatesController.php:109 */
        readonly INVALID_PAYLOAD: "invalid_payload";
        /** hub InviteLinkController.php:202 (+2) · LibraryShareController.php:144 (+2) */
        readonly UNKNOWN_ERROR: "unknown_error";
        /** hub AdminUserController.php:479 */
        readonly VALIDATION_FAILED: "validation_failed";
        /**
         * hub RequestController.php:482 · UserQuotaController.php:337 ·
         * AdminUpdatesController.php:165
         */
        readonly ADMIN_REQUIRED: "admin_required";
        /** hub FederationController.php:1069,1118 */
        readonly MASTER_ONLY: "master_only";
        /** hub FederationController.php:225,449 */
        readonly INVALID_URL: "invalid_url";
        /** hub FederationController.php:209 */
        readonly INVALID_ROLE: "invalid_role";
        /** hub FederationController.php:799 (also LibraryShareController.php:243) */
        readonly INVALID_PERMISSION: "invalid_permission";
        /** hub FederationController.php:436 */
        readonly MISSING_URL: "missing_url";
        /** hub FederationController.php:444 */
        readonly MISSING_NAME: "missing_name";
        /** hub FederationController.php:440 */
        readonly MISSING_PUBLIC_KEY: "missing_public_key";
        /** hub FederationController.php:1138 · ControllerErrorFrames.php:172 — UserQuotaController's arms delegate */
        readonly MISSING_USER_ID: "missing_user_id";
        /**
         * hub InviteLinkController.php:150 · LibraryController.php:51 ·
         * LibraryShareController.php:79
         */
        readonly MISSING_SERVER_ID: "missing_server_id";
        /**
         * hub InviteLinkController.php:195 · LibraryController.php:56 ·
         * LibraryShareController.php:126
         */
        readonly NOT_SERVER_OWNER: "not_server_owner";
        /**
         * LIVE on the wire. Minted RESERVED at v0.5.5 on the hub's request
         * (R-HUB-W2-C1) as the shared generic-404 rail; the hub flipped both
         * producers onto this word in `e5aa57e2`. The emit sites:
         * hub AuthController.php:114 · Router.php:753.
         * AuthController's arm is the `default =>` of the `/auth/{action}`
         * dispatcher; Router's is `notFound()`, the unmatched-route fallback.
         * Both now speak the unified member-facing envelope the mint's ruling
         * defined: the machine word in `code`, one human sentence co-mirrored
         * in `error` and `message` (the pinned `extractError` read order is
         * error-then-message, so co-mirroring is what the ui contract wants),
         * the sentence being Router's existing `The requested resource was not
         * found`. The HTTP phrase `Not Found` is gone from both — it sat on
         * the member-facing HTTP-phrase ban list the hub's envelope tests
         * enforce, while the sentence shipped from the start was already the
         * estate standard.
         * Deliberately NOT dotted: the fallback knows no resource, which is
         * exactly why the generic word was never registered before — the two
         * prose-only 404s were the missing use, and they are now its users.
         * The server's per-resource dotted rows (`server.not_found`,
         * `user.not_found`, `claim.code_not_found`, `syncplay.group_not_found`,
         * …) stay the resource-named siblings: a bare `not_found` on the wire
         * is always one of these two hub fallbacks.
         */
        readonly NOT_FOUND: "not_found";
    };
    /** Hub federation peer/offer/delegation CRUD (bare snake on `code`). */
    readonly federation: {
        /** hub FederationController.php:461 */
        readonly PEER_URL_EXISTS: "peer_url_exists";
        /** hub FederationController.php:470 */
        readonly PEER_KEY_EXISTS: "peer_key_exists";
        /** hub FederationController.php:529 */
        readonly PEER_NOT_FOUND: "peer_not_found";
        /** hub FederationController.php:969,1022 */
        readonly OFFER_NOT_FOUND: "offer_not_found";
        /** hub FederationController.php:976,1029 */
        readonly OFFER_ALREADY_RESPONDED: "offer_already_responded";
        /** hub FederationController.php:1180 */
        readonly DELEGATION_NOT_FOUND: "delegation_not_found";
        /** hub FederationController.php:513 */
        readonly MISSING_PEER_ID: "missing_peer_id";
        /** hub FederationController.php:964,1017 */
        readonly MISSING_OFFER_ID: "missing_offer_id";
        /** hub FederationController.php:1175 */
        readonly MISSING_DELEGATION_ID: "missing_delegation_id";
        /** hub FederationController.php:786 (also LibraryShareController.php:85) */
        readonly MISSING_LIBRARY_ID: "missing_library_id";
        /** hub FederationController.php:803 (also LibraryShareController.php:89) */
        readonly MISSING_LIBRARY_NAME: "missing_library_name";
        /**
         * hub FederationController.php:544 — LIVE on the wire since hub f44275f
         * (deferred-mint flip landed right after the v0.5.3 pin): all three
         * leaf_hub_id sites now emit this dedicated code. The immutable
         * leaf-hub-id bind conflict (409 "already bound to a different value")
         * emits it at :544 in bindPeerLeafHubId, and the two malformed-UUID 400
         * parse sites emit it too — :432 in createPeer
         * (`POST /api/v1/me/federation/peers`) and :522 in bindPeerLeafHubId
         * (`PUT /api/v1/me/federation/peers/{id}/leaf-hub-id`), both via the
         * hub's `badRequest` helper (status 400). The earlier f30e8a7 shape —
         * the unified family riding the registered `invalid_request` generic
         * with the condition in `reason`, after :432/:460 had dropped their
         * never-registered `invalid_leaf_hub_id` literal — is retired; the
         * free-form `reason` still carries the condition for humans and MCP.
         */
        readonly LEAF_HUB_ID_ALREADY_BOUND: "leaf_hub_id_already_bound";
    };
    /** Hub library-share CRUD (bare snake on `code`). */
    readonly share: {
        /** hub FederationController.php:882 · LibraryShareController.php:194,194 */
        readonly NOT_FOUND: "share_not_found";
        /** hub FederationController.php:877 · LibraryShareController.php:181,214 */
        readonly MISSING_SHARE_ID: "missing_share_id";
        /** hub LibraryShareController.php:71 */
        readonly MISSING_COLLABORATOR_EMAIL: "missing_collaborator_email";
        /** hub LibraryShareController.php:137 */
        readonly EXISTS: "share_exists";
        /** hub LibraryShareController.php:192 — the 403 de-orbited into the byte-identical 404 law; stays registered */
        readonly NOT_OWNER: "not_share_owner";
        /** hub LibraryShareController.php:227 */
        readonly MISSING_PERMISSION: "missing_permission";
    };
    /** Hub invite-link lifecycle (bare snake on `code`). */
    readonly invite: {
        /** hub InviteLinkController.php:239 */
        readonly MISSING_LINK_ID: "missing_link_id";
        /** hub InviteLinkController.php:256,256 */
        readonly LINK_NOT_FOUND: "invite_link_not_found";
        /** hub InviteLinkController.php:251 */
        readonly NOT_LINK_OWNER: "not_link_owner";
        /** hub InviteLinkController.php:279 */
        readonly MISSING_TOKEN: "missing_token";
        /** hub InviteLinkController.php:306 */
        readonly INVALID: "invalid_invite";
        /** hub InviteLinkController.php:316 — 410 */
        readonly EXPIRED_OR_EXHAUSTED: "invite_expired_or_exhausted";
    };
    /** Hub media-request workflow (bare snake on `code`). */
    readonly request: {
        /** hub RequestController.php:118 */
        readonly INVALID_TYPE: "invalid_type";
        /** hub RequestController.php:127 */
        readonly INVALID_TMDB_ID: "invalid_tmdb_id";
        /** hub RequestController.php:132 */
        readonly MISSING_TITLE: "missing_title";
        /** hub RequestController.php:261 (+3) */
        readonly MISSING_REQUEST_ID: "missing_request_id";
        /** hub RequestController.php:266 (+3) */
        readonly NOT_FOUND: "request_not_found";
        /** hub RequestController.php:245 — the 403 de-orbited into the byte-identical 404; stays registered */
        readonly NOT_OWNER: "not_request_owner";
        /** hub RequestController.php:374,374 */
        readonly APPROVE_FAILED: "approve_failed";
        /** hub RequestController.php:442,442 */
        readonly DENY_FAILED: "deny_failed";
    };
    /** Hub admin user/quota management (bare snake on `code`). */
    readonly admin: {
        /**
         * hub ControllerErrorFrames.php:160 — bare; distinct from auth.user_not_found
         * (AdminUserController's not-found arms delegate to it) / user.not_found
         */
        readonly USER_NOT_FOUND: "user_not_found";
        /** hub AdminUserController.php:287 */
        readonly CANNOT_DELETE_SELF: "cannot_delete_self";
        /** hub AdminUserController.php:298,334 */
        readonly LAST_ADMIN: "last_admin";
        /** hub AdminUserController.php:324 */
        readonly CANNOT_DEMOTE_SELF: "cannot_demote_self";
        /** hub UserQuotaController.php:345 */
        readonly INVALID_QUOTA: "invalid_quota";
        /** hub UserQuotaController.php:352 */
        readonly INVALID_THROTTLE: "invalid_throttle";
    };
    /**
     * Server core-update admin surface (bare snake on the `code` field). The
     * update surface's generic envelope words (`invalid_payload`,
     * `admin_required`) live in `common` with their cross-surface siblings;
     * operation-specific failures belong here.
     */
    readonly updates: {
        /**
         * srv AdminUpdatesController.php:232 — 503 when `checkNow()` throws
         * synchronously on POST /admin/updates/check
         */
        readonly CHECK_DISPATCH_FAILED: "update_check_dispatch_failed";
    };
    /**
     * Server linked-identity failures (account linking + OIDC/GitHub callback
     * completion). CAVEAT (W1b): all seven ride the `error` TEXT field today
     * as bare snake pseudo-codes with no `code` key; the emit-wave will promote them
     * to the `code` channel — clients match in `error` text until then. Where a
     * twin name collapses two coexisting text spellings (e.g.
     * `invalid_identity` → `identity.invalid`), the dotted form is the single
     * forward value for both sites.
     */
    readonly identity: {
        /** srv AccountLinkController.php:211 (400) — today text `missing_identity_id` */
        readonly MISSING_ID: "identity.missing_id";
        /** srv AccountLinkController.php:230 (404) — today text `identity_not_found` */
        readonly NOT_FOUND: "identity.not_found";
        /**
         * srv AccountLinkController.php:244 (409) — unlink refused: last sign-in
         * method. Today text `last_sign_in_method`.
         */
        readonly LAST_SIGN_IN_METHOD: "identity.last_sign_in_method";
        /**
         * srv AccountLinkController.php:563 · OidcCallbackController.php:899 ·
         * GithubCallbackController.php:882 (409) — provider account already bound
         * to another identity. Today text `identity_already_linked`.
         */
        readonly ALREADY_LINKED: "identity.already_linked";
        /**
         * srv OidcCallbackController.php:789 · GithubCallbackController.php:789
         * (400) — provider returned no usable identity. Today text
         * `invalid_identity`.
         */
        readonly INVALID: "identity.invalid";
        /**
         * srv OidcCallbackController.php:780 · GithubCallbackController.php:781
         * (503) — identity repository absent, linking disabled. Today text
         * `link_unavailable`.
         */
        readonly LINK_UNAVAILABLE: "identity.link_unavailable";
        /**
         * srv OidcCallbackController.php:772 · GithubCallbackController.php:773
         * (400) — link flow state lost its initiating user. Today text
         * `invalid_link_state`.
         */
        readonly INVALID_LINK_STATE: "identity.invalid_link_state";
    };
    /**
     * Server authentication-provider config/lookup failures (account-link
     * rail + OIDC/GitHub admin forms). CAVEAT (W1b): all seven ride the
     * `error` TEXT field today as bare snake pseudo-codes with no `code` key;
     * the emit-wave will promote them to the `code` channel — clients match in
     * `error` text until then. `provider.not_configured` unifies today's two
     * spellings (`not_configured`, `provider_not_configured`) into ONE forward
     * value.
     */
    readonly provider: {
        /**
         * srv AuthProviderController.php:181 (409, text `not_configured`) ·
         * OidcCallbackController.php:315,522 · GithubCallbackController.php:312,
         * 484 (text `provider_not_configured`) · hub
         * FederationController.php:140 (signature of `guardFederationDisabled`),
         * :146 (its 409 emit line) — the eleven FederationController mutators
         * all funnel through this one helper, which is why the helper is cited
         * once instead of the call-sites, keeping future call-site insertions
         * at zero registry churn.
         */
        readonly NOT_CONFIGURED: "provider.not_configured";
        /**
         * srv AuthProviderController.php:301 (404) — toggle for an unlisted
         * provider. Today text `unknown_provider`.
         */
        readonly UNKNOWN: "provider.unknown";
        /**
         * srv AuthProviderController.php:333 (404) — provider row missing. Today
         * text `provider_not_found`.
         */
        readonly NOT_FOUND: "provider.not_found";
        /**
         * srv OidcCallbackController.php:322 — registered provider isn't OIDC.
         * Today text `invalid_provider_type`.
         */
        readonly INVALID_TYPE: "provider.invalid_type";
        /**
         * srv OidcAdminController.php:243 · GithubAdminController.php:151 — admin
         * form word `missing_client_id`.
         */
        readonly MISSING_CLIENT_ID: "provider.missing_client_id";
        /** srv OidcAdminController.php:236 — admin form word `missing_provider_url`. */
        readonly MISSING_URL: "provider.missing_url";
        /** srv OidcAdminController.php:250 — admin form word `invalid_provider_url`. */
        readonly INVALID_URL: "provider.invalid_url";
    };
    /**
     * Server OAuth browser-callback flow failures (OIDC + GitHub callback and
     * admin redirect validation). CAVEAT (W1b): all six ride the `error`
     * TEXT field today as bare snake pseudo-codes with no `code` key; the
     * emit-wave will promote them to the `code` channel — clients match in `error`
     * text until then. NOT to be confused with the hub's RFC-6749/6750-mandated
     * `error` values (`invalid_grant`, …), which stay excluded per the module
     * header — these six are estate-chosen words, not RFC vocabulary.
     */
    readonly oauth: {
        /**
         * srv OidcCallbackController.php:414 · GithubCallbackController.php:388 —
         * text `missing_code`.
         */
        readonly MISSING_CODE: "oauth.missing_code";
        /**
         * srv OidcCallbackController.php:421 · GithubCallbackController.php:395 —
         * text `missing_state`.
         */
        readonly MISSING_STATE: "oauth.missing_state";
        /**
         * srv OidcCallbackController.php:431,454,471,498 ·
         * GithubCallbackController.php:405,426,442,461 — state cookie missing/
         * mismatched/expired (463: state not bound to this browser, 403). Text
         * `invalid_state`.
         */
        readonly INVALID_STATE: "oauth.invalid_state";
        /**
         * srv OidcCallbackController.php:287 · GithubCallbackController.php:288 —
         * text `missing_redirect_uri`.
         */
        readonly MISSING_REDIRECT_URI: "oauth.missing_redirect_uri";
        /**
         * srv OidcCallbackController.php:300,300 ·
         * GithubCallbackController.php:298,298 · OidcAdminController.php:283 ·
         * GithubAdminController.php:181 — redirect URI not on the allowlist.
         * Text `invalid_redirect_uri`.
         */
        readonly INVALID_REDIRECT_URI: "oauth.invalid_redirect_uri";
        /**
         * srv OidcCallbackController.php:971 · GithubCallbackController.php:950 —
         * server has no configured callback URL. Text
         * `callback_url_not_configured`.
         */
        readonly CALLBACK_URL_NOT_CONFIGURED: "oauth.callback_url_not_configured";
    };
    /**
     * Server LDAP provider admin surface (connection form + test). CAVEAT
     * (W1b): all seven ride the `error` TEXT field today — as form-gate
     * snake pseudo-codes (no `code` key) and, for the last four, as the
     * `'error'` value of the `testConnection` arrays that srv
     * LdapAdminController.php:380-382 passes THROUGH to the client as JSON
     * (catch-arm `'connection_failed'` at srv LdapAdminController.php:387) —
     * the emit-wave will promote them to the `code` channel; clients match in
     * `error` text until then.
     */
    readonly ldap: {
        /** srv LdapAdminController.php:145,145 — form word `missing_host`. */
        readonly MISSING_HOST: "ldap.missing_host";
        /** srv LdapAdminController.php:152,152 — form word `missing_base_dn`. */
        readonly MISSING_BASE_DN: "ldap.missing_base_dn";
        /** srv LdapAdminController.php:159 — form word `invalid_port`. */
        readonly INVALID_PORT: "ldap.invalid_port";
        /**
         * srv LdapAdminController.php:387 (catch arm) — today text
         * `connection_failed`, also returned at srv LdapConnection.php:347
         * (surfaced via the srv LdapAdminController.php:380-382 `testConnection`
         * passthrough).
         */
        readonly CONNECTION_FAILED: "ldap.connection_failed";
        /**
         * srv LdapConnection.php:356 (`testConnection` array, surfaced via the srv
         * LdapAdminController.php:380-382 passthrough) — `bind_failed`.
         */
        readonly BIND_FAILED: "ldap.bind_failed";
        /**
         * srv LdapConnection.php:369 (`testConnection` array, via srv
         * LdapAdminController.php:380-382) — `ldap_error`.
         */
        readonly ERROR: "ldap.error";
        /**
         * srv LdapConnection.php:375 (`testConnection` array, via srv
         * LdapAdminController.php:380-382) — `runtime_error`.
         */
        readonly RUNTIME_ERROR: "ldap.runtime_error";
    };
    /**
     * SyncPlay WebSocket domain — dotted twins of the coarse `*_FAILED`
     * prose-carrier family, plus the queue-cap specialization. ALL EIGHT rows
     * are LIVE on the wire (the seven twins re-verified at srv 9b2394ee —
     * server #798 carrier flip — and the queue-cap row at srv 7baa398a). The
     * four INNER-PATH
     * specializations returned by the `createGroup`/`joinGroup` handlers reach
     * the client because the WS carriers forward any inner code on
     * `error_code`: `sendError($connection, $result['error_code'] ??
     * 'syncplay.create_failed', ...)` at srv SyncPlayManager.php:2087 and the
     * join twin at srv SyncPlayManager.php:2157. The four inner-path codes:
     * `syncplay.group_limit_reached` at srv SyncPlayManager.php:764,
     * `syncplay.group_not_found` at srv SyncPlayManager.php:837,
     * `syncplay.invalid_password` at srv SyncPlayManager.php:926,
     * `syncplay.group_full` at srv SyncPlayManager.php:932.
     * The `_failed` trio proper — `syncplay.create_failed` (srv
     * SyncPlayManager.php:2087), `syncplay.join_failed` (srv
     * SyncPlayManager.php:2157) and `syncplay.leave_failed`, emitted directly
     * by the leave carrier at srv SyncPlayManager.php:2211 (its inner failure
     * paths carry no `error_code`) — was RESERVED until server #798 replaced
     * the three SCREAMING fallback literals with these dotted twins; the
     * message prose stayed byte-identical and the `error_code` channel and
     * read order are untouched. The legacy SCREAMING trio is retired from
     * current server emit and stays pinned under `legacy` for in-flight and
     * older-server traffic — clients resolve either shape (console #167 +
     * roku #90). See `SYNCPLAY_ERROR_CODE_TWINS` for the migration table. The
     * eighth registry row — `syncplay.queue_limit_exceeded` — is LIVE since
     * server 7baa398a: the playback-queue cap at srv
     * SyncPlayManager.php:1396 emits it directly (fail-loud on
     * `GroupState::MAX_QUEUE_SIZE` overflow, current queue left untouched),
     * while the group-count cap keeps `syncplay.group_limit_reached` at :764
     * — the documented split.
     */
    readonly syncplay: {
        /**
         * LIVE on the wire since srv #798 (9b2394ee): create-carrier fallback at
         * srv SyncPlayManager.php:2087 — dotted twin of legacy `CREATE_FAILED`
         */
        readonly CREATE_FAILED: "syncplay.create_failed";
        /**
         * LIVE on the wire since srv #798 (9b2394ee): join-carrier fallback at srv
         * SyncPlayManager.php:2157 — dotted twin of legacy `JOIN_FAILED`
         */
        readonly JOIN_FAILED: "syncplay.join_failed";
        /**
         * LIVE on the wire since srv #798 (9b2394ee): leave-carrier direct emit at
         * srv SyncPlayManager.php:2211 — dotted twin of legacy `LEAVE_FAILED`
         */
        readonly LEAVE_FAILED: "syncplay.leave_failed";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:764): inner createGroup code,
         * forwarded through the `syncplay.create_failed` fallback wrap at srv
         * SyncPlayManager.php:2087; the playback-queue cap split away to
         * `syncplay.queue_limit_exceeded` at srv SyncPlayManager.php:1396 (server
         * 7baa398a) — this row now covers the group-count cap only
         */
        readonly GROUP_LIMIT_REACHED: "syncplay.group_limit_reached";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:868): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly GROUP_NOT_FOUND: "syncplay.group_not_found";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:926): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly INVALID_PASSWORD: "syncplay.invalid_password";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:932): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly GROUP_FULL: "syncplay.group_full";
        /**
         * srv SyncPlayManager.php:1396 — LIVE on the wire since server 7baa398a
         * (deferred-mint flip landed right after the v0.5.3 pin): the
         * playback-queue cap (`GroupState::MAX_QUEUE_SIZE` overflow in
         * `handlePlaybackQueue`) emits this dedicated code fail-loud, leaving
         * the current queue untouched. The group-count cap keeps
         * `syncplay.group_limit_reached` at :764 — this row splits the two
         * conditions. Not a SCREAMING-legacy twin, so `SYNCPLAY_ERROR_CODE_TWINS`
         * deliberately omits it.
         */
        readonly QUEUE_LIMIT_EXCEEDED: "syncplay.queue_limit_exceeded";
    };
    /**
     * Legacy SyncPlay WS codes — the VERBATIM SCREAMING_SNAKE set carried in
     * `error_code` by servers in the field. Sources: phlix-server
     * Session/SyncPlay/SyncPlayManager.php sendError() sites and
     * Server/WebSocket/MessageHandler.php Messages::error() sites. Nine still
     * emit raw on the current server; the `*_FAILED` trio was retired from
     * current emit by server #798 but stays REGISTERED — older servers and
     * in-flight frames still speak these, and every client resolves them.
     * Renaming or removing breaks live clients.
     */
    readonly legacy: {
        /** srv SyncPlayManager.php:678 */
        readonly UNKNOWN_MESSAGE: "UNKNOWN_MESSAGE";
        /** srv SyncPlayManager.php:689 */
        readonly HANDLER_ERROR: "HANDLER_ERROR";
        /** srv SyncPlayManager.php:1169 · srv MessageHandler.php:177 */
        readonly NOT_AUTHENTICATED: "NOT_AUTHENTICATED";
        /** srv SyncPlayManager.php:1176 */
        readonly NOT_IN_GROUP: "NOT_IN_GROUP";
        /** srv SyncPlayManager.php:1181 */
        readonly NOT_HOST: "NOT_HOST";
        /** srv SyncPlayManager.php:1656 */
        readonly INVALID_NEW_HOST: "INVALID_NEW_HOST";
        /** srv SyncPlayManager.php:1661 */
        readonly MEMBER_NOT_FOUND: "MEMBER_NOT_FOUND";
        /** srv SyncPlayManager.php:1666 */
        readonly SAME_HOST: "SAME_HOST";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the
         * create-carrier fallback flipped to the dotted twin at srv
         * SyncPlayManager.php:2087; still resolved client-side for old-server
         * compatibility
         */
        readonly CREATE_FAILED: "CREATE_FAILED";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the
         * join-carrier fallback flipped to the dotted twin `syncplay.join_failed`
         * at srv SyncPlayManager.php:2157; still resolved client-side for
         * old-server compatibility
         */
        readonly JOIN_FAILED: "JOIN_FAILED";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the leave
         * carrier now emits the dotted twin directly at srv
         * SyncPlayManager.php:2211; still resolved client-side for old-server
         * compatibility
         */
        readonly LEAVE_FAILED: "LEAVE_FAILED";
        /**
         * srv MessageHandler.php:199-202. Wave ruling (R-SP-W2-01, protocol-version
         * half): this SCREAMING legacy row IS the registered version-refusal rail —
         * port 8097 emits it on a too-high/invalid inbound `protocol_version` and
         * drops the frame. No dotted `syncplay.*` twin is minted for the same
         * condition; a client that must branch on "this server speaks a different
         * protocol" switches on this value, which the domain header keeps
         * registered forever. The rest of that wave item — a one-time "client too
         * old / update required" signal, the port 8804 inbound value-check, and the
         * MUST read of `protocol_version` on every receiver — is handshake law for
         * the syncplay SPEC and its producers, not new registry words. If the wave
         * finally decides the too-old case needs a code of its own, that arrives as
         * a fresh mint request; nothing here pre-empts it.
         */
        readonly PROTOCOL_VERSION_MISMATCH: "PROTOCOL_VERSION_MISMATCH";
    };
};
/** The registry itself, nested by domain. */
export declare const ERROR_CODE: {
    /**
     * Authentication/authorization gate failures, spoken by BOTH servers.
     * CAVEAT (W1b, updated post-hub-W3): the hub emit-wave promoted
     * `auth.unauthenticated`, `auth.enrollment_expired` and
     * `auth.server_mismatch` to the dotted forward form on the `code` channel —
     * the legacy SCREAMING values (`UNAUTHENTICATED`,
     * `ENROLLMENT_TOKEN_EXPIRED`, `AUTHORIZATION_FAILED`) now ride the `error`
     * TEXT field of the same payloads, so clients may match either channel.
     * `auth.missing_credentials` / `auth.invalid_credentials` (server
     * AccountLink surface) still ride the `error` TEXT field only; the server
     * emit-wave will promote them.
     */
    readonly auth: {
        /** srv AuthMiddleware.php:62 (+24 controller/helper sites) · hub AuthMiddleware.php:145 */
        readonly REQUIRED: "auth.required";
        /** srv AdminMiddleware.php:101 (+9) · hub AdminMiddleware.php:57 */
        readonly NOT_ADMIN: "auth.not_admin";
        /** hub AuthMiddleware.php:150, McpController.php:357 */
        readonly INVALID_TOKEN: "auth.invalid_token";
        /** hub AuthMiddleware.php:200 — token subject has no user row */
        readonly USER_NOT_FOUND: "auth.user_not_found";
        /**
         * srv SignupDisabledException.php:28 → srv AuthController.php:223
         * (`SignupDisabledException::ERROR_CODE` passthrough)
         */
        readonly SIGNUPS_DISABLED: "auth.signups_disabled";
        /**
         * srv AccountInactiveException.php:31 → srv AuthController.php:310
         * (`errorCode` passthrough)
         */
        readonly ACCOUNT_PENDING: "auth.account_pending";
        /** srv AccountInactiveException.php:32 */
        readonly ACCOUNT_DISABLED: "auth.account_disabled";
        /** srv PasswordChangeRequiredException.php:60 */
        readonly PASSWORD_CHANGE_REQUIRED: "auth.password_change_required";
        /**
         * hub ServerClaimController.php:211 — 401 on the claim route when no user
         * resolves. Hub W3 promoted the site: dotted `auth.unauthenticated` rides
         * the `code` channel, the SCREAMING `UNAUTHENTICATED` is parked in the
         * `error` TEXT field of the same payload (dual placement).
         */
        readonly UNAUTHENTICATED: "auth.unauthenticated";
        /**
         * hub EnrollmentJwtMiddleware.php:46,51 — the missing-bearer-token and
         * missing-kid gates route to `invalidToken()` (:90-93, dotted
         * `auth.invalid_token` + legacy SCREAMING text); the validation-failure
         * branch (:60-62) classifies via `classifyEnrollmentJwt` and only a true
         * expiry reaches the `expired()` helper (:81-83), which emits the dotted
         * forward form on the `code` channel with the
         * SCREAMING `ENROLLMENT_TOKEN_EXPIRED` parked in the `error` TEXT
         * (W3 dual placement); hub ServerController.php:258-263 mapError arm does
         * the same (throw sources: DeregisterHandler.php:99,
         * RenewHandler.php:108, HeartbeatHandler.php:143,147).
         */
        readonly ENROLLMENT_EXPIRED: "auth.enrollment_expired";
        /**
         * hub ServerController.php:76,81,81,81 — 403 refusals when the
         * enrollment token's serverId doesn't match the path serverId. Hub W3
         * promoted: dotted `auth.server_mismatch` rides `code`, the legacy
         * `AUTHORIZATION_FAILED` is parked in the `error` TEXT field (dual
         * placement). The "Server ID mismatch" arms of the hub 401 enrollment
         * gates landed the same dual placement in hub W3: hub
         * SubdomainController.php:115,242 and hub RelayController.php:99 now
         * attach `auth.server_mismatch` to `code` with the legacy `UNAUTHORIZED`
         * parked in the `error` TEXT — the pre-W3 `unauthorized()`-helper
         * deferral described by earlier drafts is obsolete.
         */
        readonly SERVER_MISMATCH: "auth.server_mismatch";
        /**
         * srv AccountLinkController.php:287 — 400 when the link-identity POST
         * carries no credentials; the TEXT today is `missing_credentials`. Rides
         * the `error` TEXT field only; the server emit-wave will promote it to the
         * `code` channel; clients match in `error` text until then.
         */
        readonly MISSING_CREDENTIALS: "auth.missing_credentials";
        /**
         * srv AccountLinkController.php:324 — 401 when submitted credentials fail
         * to verify; the TEXT today is `invalid_credentials`. Rides the `error`
         * TEXT field only; the server emit-wave will promote it to the `code` channel;
         * clients match in `error` text until then.
         */
        readonly INVALID_CREDENTIALS: "auth.invalid_credentials";
    };
    /**
     * Server↔hub conversation failures: the server-side account-linking family
     * (phlix-server, all three on the `code` channel) plus the hub-side
     * protocol-envelope failures (phlix-hub). CAVEAT (W1b, updated
     * post-hub-W3): the last two entries were SCREAMING pseudo-codes
     * (`HUB_PROTOCOL_UNSUPPORTED`, `HUB_INTERNAL_ERROR`) on
     * ServerClaimController/ServerController refusals and mapError defaults;
     * hub W3 promoted them — the dotted form now rides the `code` channel and
     * the SCREAMING originals ride the `error` TEXT field (dual placement).
     */
    readonly hub: {
        /** srv AccountLinkController.php:404, HubTokenController.php:110 */
        readonly NOT_ENROLLED: "hub.not_enrolled";
        /** srv AccountLinkController.php:415, HubTokenController.php:118 */
        readonly TOKEN_REQUIRED: "hub.token_required";
        /** srv AccountLinkController.php:429,426, HubTokenController.php:124 */
        readonly JWT_INVALID: "hub.jwt_invalid";
        /**
         * hub ServerClaimController.php:129,311 · hub ServerController.php:64,69 ·
         * hub HubProtocolMiddleware.php:41-42 — 400 when the `protocol` header is
         * absent or not `phlix-hub`. Hub W3 promoted: dotted rides `code`, the
         * SCREAMING `HUB_PROTOCOL_UNSUPPORTED` is parked in the `error` TEXT of
         * the same payload (dual placement; clients may match either).
         */
        readonly PROTOCOL_UNSUPPORTED: "hub.protocol_unsupported";
        /**
         * hub ControllerErrorFrames.php:184 — the mapError default 500 that the
         * ServerClaimController and ServerController mapError arms delegate to.
         * Hub W3 promoted: dotted rides `code`, the
         * SCREAMING `HUB_INTERNAL_ERROR` is parked in the `error` TEXT (dual
         * placement; clients may match either).
         */
        readonly INTERNAL_ERROR: "hub.internal_error";
    };
    /**
     * Hub claim-code exchange failures (phlix-hub `ClaimRequestHandler` →
     * `ServerClaimController::mapError`). CAVEAT (W1b, updated post-hub-W3):
     * the three arms rode the `error` TEXT field as SCREAMING pseudo-codes; hub
     * W3 promoted them — every arm now carries the dotted form on the `code`
     * channel with the SCREAMING original parked byte-identical in the same
     * payload's `error` TEXT (dual placement; clients may match either).
     */
    readonly claim: {
        /**
         * hub ServerClaimController.php:268 (404 arm 266-271) ← throws at
         * hub ClaimRequestHandler.php:362,403 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_NOT_FOUND` parked in `error` text (dual).
         */
        readonly CODE_NOT_FOUND: "claim.code_not_found";
        /**
         * hub ServerClaimController.php:274 (410 arm 272-277) ← throw at
         * hub ClaimRequestHandler.php:416 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_EXPIRED` parked in `error` text (dual).
         */
        readonly CODE_EXPIRED: "claim.code_expired";
        /**
         * hub ServerClaimController.php:280 (409 arm 278-283) ← throw at
         * hub ClaimRequestHandler.php:425 — dotted on `code`, SCREAMING
         * `CLAIM_CODE_ALREADY_CLAIMED` parked in `error` text (dual).
         */
        readonly CODE_ALREADY_CLAIMED: "claim.code_already_claimed";
    };
    /** Hub-side server lookup/tunnel failures (phlix-hub). */
    readonly server: {
        /**
         * hub ServerProxyController.php:1098 (+4 controllers). REUSE TARGET —
         * LANDED (hub #322): hub SubdomainController.php:162 — the
         * subdomain-allocation 404 now carries `server.not_found` on the `code`
         * channel with the legacy SCREAMING `SERVER_NOT_FOUND` parked
         * byte-identical in the same payload's `error` TEXT (dual placement;
         * clients may match either channel).
         */
        readonly NOT_FOUND: "server.not_found";
        /**
         * hub ServerManageController.php:58 — the owner-check 403 was de-orbited into the
         * byte-identical 404 `server.not_found` law (S-hub-edge-22; the proxy-path leg of
         * the same law answers 404 at hub ServerProxyController.php:1113); the detail
         * and relay-token surfaces no longer carry any 403 frame here
         */
        readonly NOT_OWNED: "server.not_owned";
        /** hub ServerProxyController.php:1142 — relay tunnel not connected */
        readonly RELAY_UNAVAILABLE: "server.relay_unavailable";
        /** hub ServerProxyController.php:1149, RelayProxyManager.php:817 */
        readonly OFFLINE: "server.offline";
        /** hub RelayProxyManager.php:333 */
        readonly NO_TUNNEL: "server.no_tunnel";
        /**
         * hub ServerClaimController.php:319 (400 arm 319-324) ← throws at
         * hub ClaimRequestHandler.php:802,802,802,802,802 — the server's Ed25519
         * key failed validation during claim. Hub W3 promoted: dotted rides
         * `code`, the SCREAMING `SERVER_KEY_INVALID` is parked in the `error`
         * TEXT (dual placement; clients may match either).
         */
        readonly KEY_INVALID: "server.key_invalid";
    };
    /** Hub reverse-proxy scope gates. */
    readonly proxy: {
        /** hub ServerProxyController.php:1181,1181 */
        readonly SCOPE_DENIED: "proxy.scope_denied";
    };
    /** Hub bandwidth quota gate. */
    readonly quota: {
        /** hub ServerProxyController.php:1566 */
        readonly EXCEEDED: "quota.exceeded";
    };
    /**
     * Concurrent-stream throttle gates (hub proxy + server middleware).
     * CAVEAT (W1b, updated post-server-W2): `stream.limit` rides the hub
     * `code` channel. The server twin below was promoted by the server W2
     * emit-wave: `stream.limit_exceeded` now rides the `code` channel
     * positionally, the CamelCase pseudo-code `StreamLimitExceeded` is parked in
     * the `error` TEXT field and the `denial_type` machine mirror is kept
     * (dual placement; clients may match `code`, `error` text or `denial_type`).
     */
    readonly stream: {
        /** hub ServerProxyController.php:1274 */
        readonly LIMIT: "stream.limit";
        /**
         * srv StreamLimitMiddleware.php:150-154 (429) ·
         * PreRouterFastPaths.php:997-999 (429) — `'code' =>
         * 'stream.limit_exceeded'` alongside the parked `'error' =>
         * 'StreamLimitExceeded'` and `'denial_type' => 'stream_limit_exceeded'`
         * mirror (server W2 dual placement).
         */
        readonly LIMIT_EXCEEDED: "stream.limit_exceeded";
    };
    /**
     * Server scheduled-access window gate (phlix-server). CAVEAT (W1b,
     * updated post-server-W2): promoted by the server W2 emit-wave —
     * `access.scheduled` rides the `code` channel positionally, the CamelCase
     * pseudo-code `AccessScheduled` is parked in the `error` TEXT field
     * (dual placement; clients may match either).
     */
    readonly access: {
        /**
         * srv AccessScheduleMiddleware.php:308-310 (window) · 384-386 (the two
         * no-profile fail-closed arms, consolidated into one builder) — 403 outside
         * the profile's allowed window; `'code' => 'access.scheduled'` with
         * `'error' => 'AccessScheduled'` parked in text (server W2).
         */
        readonly SCHEDULED: "access.scheduled";
    };
    /** Hub→server upstream gateway failures. */
    readonly gateway: {
        /** hub ServerProxyController.php:1362, RelayProxyManager.php:966, RelayProxyBridge.php:421 */
        readonly TIMEOUT: "gateway.timeout";
    };
    /** Hub relay endpoint-shape refusals. */
    readonly relay: {
        /** hub ClientMountController.php:183,193 — HTTP hit on the client WS mount */
        readonly CLIENT_WS_ENDPOINT: "relay.client_ws_endpoint";
        /** hub RelayController.php:146,173 — HTTP hit on the server WS endpoint */
        readonly WS_HTTP_ENDPOINT: "relay.ws_http_endpoint";
        /** hub RelayProxyManager.php:395 */
        readonly ENCODE_ERROR: "relay.encode_error";
    };
    /** Hub MCP-surface tool-protocol failures (machine `code`, not JSON-RPC numbers). */
    readonly mcp: {
        /** hub McpToolRegistry.php:154 */
        readonly UNKNOWN_TOOL: "mcp.unknown_tool";
        /** hub McpToolRegistry.php:166 */
        readonly SCOPE_DENIED: "mcp.scope_denied";
        /** hub McpToolContext.php:231 */
        readonly STREAMING_UNSUPPORTED: "mcp.streaming_unsupported";
        /** hub McpController.php:247 */
        readonly SSE_NOT_ACCEPTABLE: "mcp.sse_not_acceptable";
        /** hub McpController.php:310 */
        readonly UNSUPPORTED_PROTOCOL_VERSION: "mcp.unsupported_protocol_version";
    };
    /** Hub MCP personal-access-token CRUD. */
    readonly mcp_token: {
        /** hub McpTokenController.php:149 */
        readonly NO_VALID_SCOPES: "mcp_token.no_valid_scopes";
        /** hub McpTokenController.php:205 */
        readonly NOT_FOUND: "mcp_token.not_found";
    };
    /**
     * Hub Alexa adapter failures on the machine channel. CAVEAT (W1b,
     * updated post-hub-W3): the fourteen signature-verification entries below
     * used to ride the `code` channel in SCREAMING form — every
     * `AlexaSignatureMiddleware` reject() payload carried `'code' => 'ALEXA_*'`.
     * Hub W3 landed the flip: reject() (hub AlexaSignatureMiddleware.php:1022-1048)
     * maps each legacy literal through `REJECTION_CODE_MAP` (:247-261), putting
     * the dotted form on `code` and parking the `ALEXA_*` literal byte-identical
     * in the `error` TEXT (dual placement; clients may match either). An
     * unmapped literal now fails fast with a `LogicException` inside reject() —
     * the registry is load-bearing there.
     */
    readonly alexa: {
        /** hub AlexaMediaGateway.php:203 — 501 payload */
        readonly STREAMING_UNSUPPORTED: "alexa.streaming_unsupported";
        /** hub AlexaSkillController.php:215 */
        readonly MALFORMED_ENVELOPE: "alexa.malformed_envelope";
        /**
         * hub AlexaSignatureMiddleware.php:357 — fail-closed catch around
         * verification itself. W3 dual placement: dotted on `code`, legacy
         * `ALEXA_VERIFICATION_ERROR` parked in `error` TEXT (map row :248).
         */
        readonly VERIFICATION_ERROR: "alexa.verification_error";
        /**
         * hub AlexaSignatureMiddleware.php:373 — no cert-chain-Url header.
         * `ALEXA_MISSING_CERT_CHAIN_URL` parked in TEXT (map row :249).
         */
        readonly MISSING_CERT_CHAIN_URL: "alexa.missing_cert_chain_url";
        /**
         * hub AlexaSignatureMiddleware.php:378 — no Signature header.
         * `ALEXA_MISSING_SIGNATURE_HEADER` parked in TEXT (map row :250).
         */
        readonly MISSING_SIGNATURE_HEADER: "alexa.missing_signature_header";
        /**
         * hub AlexaSignatureMiddleware.php:383 — empty request body.
         * `ALEXA_EMPTY_BODY` parked in TEXT (map row :251).
         */
        readonly EMPTY_BODY: "alexa.empty_body";
        /**
         * hub AlexaSignatureMiddleware.php:386 — cert URL outside the Amazon
         * allowlist. `ALEXA_CERT_URL_REJECTED` parked in TEXT (map row :252).
         */
        readonly CERT_URL_REJECTED: "alexa.cert_url_rejected";
        /**
         * hub AlexaSignatureMiddleware.php:574 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — Amazon cert fetch
         * failed. `ALEXA_CERT_FETCH_FAILED` parked in TEXT (map row :253).
         */
        readonly CERT_FETCH_FAILED: "alexa.cert_fetch_failed";
        /**
         * hub AlexaSignatureMiddleware.php:416 + `errorCode()`-forwarded arms
         * :722,728,735,762,768 (via :405) — `ALEXA_CERT_CHAIN_MALFORMED`
         * parked in TEXT (map row :254), plus the hub ChainVerification.php:97
         * fallback.
         */
        readonly CERT_CHAIN_MALFORMED: "alexa.cert_chain_malformed";
        /**
         * hub AlexaSignatureMiddleware.php:411,420 — signature check failed.
         * `ALEXA_SIGNATURE_INVALID` parked in TEXT (map row :255).
         */
        readonly SIGNATURE_INVALID: "alexa.signature_invalid";
        /**
         * hub AlexaSignatureMiddleware.php:722 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — cert validity
         * window. `ALEXA_CERT_EXPIRED` parked in TEXT (map row :256).
         */
        readonly CERT_EXPIRED: "alexa.cert_expired";
        /**
         * hub AlexaSignatureMiddleware.php:748 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — cert SAN is not an
         * Alexa domain. `ALEXA_CERT_SAN_MISMATCH` parked in TEXT
         * (map row :257).
         */
        readonly CERT_SAN_MISMATCH: "alexa.cert_san_mismatch";
        /**
         * hub AlexaSignatureMiddleware.php:736 (`ChainVerification::rejected`
         * arm, forwarded at the `errorCode()` site :405) — chain does not anchor
         * on the Amazon root. `ALEXA_CERT_CHAIN_UNTRUSTED` parked
         * in TEXT (map row :258).
         */
        readonly CERT_CHAIN_UNTRUSTED: "alexa.cert_chain_untrusted";
        /**
         * hub AlexaSignatureMiddleware.php:895,910,916 (`rejectTimestamp`) —
         * Timestamp header unparseable. `ALEXA_TIMESTAMP_MALFORMED` parked in
         * TEXT (map row :259).
         */
        readonly TIMESTAMP_MALFORMED: "alexa.timestamp_malformed";
        /**
         * hub AlexaSignatureMiddleware.php:903,908 (`rejectTimestamp`) — no
         * Timestamp header. `ALEXA_TIMESTAMP_MISSING` parked in TEXT (map row
         * :260).
         */
        readonly TIMESTAMP_MISSING: "alexa.timestamp_missing";
        /**
         * hub AlexaSignatureMiddleware.php:922 (`rejectTimestamp`) — timestamp
         * older than the skew window. `ALEXA_TIMESTAMP_STALE` parked in TEXT
         * (map row :261).
         */
        readonly TIMESTAMP_STALE: "alexa.timestamp_stale";
    };
    /** Hub subdomain/TLS provisioning. */
    readonly tls: {
        /** retired with the unrouted refresh-cert surface (see the SubdomainController class docblock); stays registered for older-server traffic */
        readonly ACME_NOT_IMPLEMENTED: "tls.acme_not_implemented";
    };
    /** Server CSRF origin gate. */
    readonly csrf: {
        /** srv Workerman/HttpHandler.php:292 */
        readonly INVALID_ORIGIN: "csrf.invalid_origin";
    };
    /** The actor resolved from the token itself (hub /me). */
    readonly user: {
        /**
         * hub MeController.php:58 — dotted; distinct from the admin-domain BARE
         * wire value `user_not_found`
         */
        readonly NOT_FOUND: "user.not_found";
    };
    /** Server plugin admin/catalog surface. */
    readonly plugin: {
        /** srv PluginAdminController.php:154 */
        readonly NAME_REQUIRED: "plugin.name.required";
        /** srv PluginAdminController.php:157 */
        readonly NOT_FOUND: "plugin.not_found";
        /** srv PluginAdminController.php:313 */
        readonly URL_REQUIRED: "plugin.url.required";
        /** srv PluginAdminController.php:321 */
        readonly URL_INVALID_SCHEME: "plugin.url.invalid_scheme";
        /** srv PluginAdminController.php:337 */
        readonly URL_BLOCKED: "plugin.url.blocked";
        /** retired from in-request emit — installs run as queued 202 jobs now; stays registered for older servers */
        readonly INSTALL_FAILED: "plugin.install.failed";
        /** srv PluginAdminController.php:450 */
        readonly ENABLE_FAILED: "plugin.enable.failed";
        /** srv PluginAdminController.php:209,209 */
        readonly SETTINGS_INVALID: "plugin.settings.invalid";
        /** srv PluginAdminController.php:250 */
        readonly SETTINGS_VALIDATION_FAILED: "plugin.settings.validation_failed";
        /** srv PluginAdminController.php:586 */
        readonly TEST_NOT_SUPPORTED: "plugin.test_not_supported";
        /** retired from in-request emit — updates run as queued 202 jobs now; stays registered for older servers */
        readonly UPDATE_FAILED: "plugin.update.failed";
        /** retired from in-request emit — no-source failures now land on the job record; stays registered for older servers */
        readonly UPDATE_NO_SOURCE: "plugin.update.no_source";
        /** srv PluginCatalogController.php:303 */
        readonly CATALOG_URL_REQUIRED: "plugin.catalog.url.required";
        /** srv PluginCatalogController.php:313 */
        readonly CATALOG_URL_DUPLICATE: "plugin.catalog.url.duplicate";
        /** srv PluginCatalogController.php:291 */
        readonly CATALOG_URL_INVALID: "plugin.catalog.url.invalid";
        /** srv PluginCatalogController.php:226 */
        readonly AUTO_UPDATE_INVALID: "plugin.auto_update.invalid";
        /** srv PluginCatalogController.php:272 */
        readonly CATALOG_CHANNEL_INVALID: "plugin.catalog.channel.invalid";
    };
    /** Server library CRUD. */
    readonly library: {
        /** srv LibraryController.php:1153 */
        readonly DELETE_ALL_CONFIRM_REQUIRED: "library.delete_all.confirm_required";
    };
    /** Server TMDB metadata lookups. */
    readonly metadata: {
        /** srv TmdbUnconfiguredException.php:31 */
        readonly TMDB_UNCONFIGURED: "metadata.tmdb_unconfigured";
        /** srv MediaPosterController.php:147, MediaMatchController.php:148,218 */
        readonly TMDB_UNREACHABLE: "metadata.tmdb_unreachable";
        /** srv MediaMatchController.php:131 */
        readonly NO_QUERY: "metadata.no_query";
        /** srv MediaMatchController.php:199 */
        readonly BAD_TMDB_ID: "metadata.bad_tmdb_id";
        /** srv MediaMatchController.php:225 */
        readonly NO_MATCH: "metadata.no_match";
    };
    /** Server poster management. */
    readonly poster: {
        /** srv MediaPosterController.php:235 */
        readonly MISSING_URL: "poster.missing_url";
        /** srv MediaPosterController.php:243 */
        readonly POSTER_NOT_CANDIDATE: "poster.poster_not_candidate";
    };
    /**
     * Server profile PIN/switch/denial gates. Dotted wire values that CURRENTLY
     * RIDE A NON-`code` FIELD, not the `code` channel: the first four emit the
     * string with NO `code` key — srv ProfilesController.php:219
     * `profile.use_switch`, srv ProfilesController.php:274 `profile.last_profile`,
     * srv ProfilesController.php:403 `profile.no_pin`, srv
     * ProfilesController.php:407 `profile.pin_mismatch`. `profile.not_found` was
     * promoted by the server W2 emit-wave and now rides the `code` channel with
     * the `denial_type` machine mirror kept (see its ref). The W1b text-field
     * families named in the module header carry the same promote-in-W2
     * caveat per domain. Until then, clients match the first four strings in
     * `error` text, not in `code`.
     */
    readonly profile: {
        /** srv ProfilesController.php:219 */
        readonly USE_SWITCH: "profile.use_switch";
        /** srv ProfilesController.php:274 */
        readonly LAST_PROFILE: "profile.last_profile";
        /** srv ProfilesController.php:403 */
        readonly NO_PIN: "profile.no_pin";
        /** srv ProfilesController.php:407 */
        readonly PIN_MISMATCH: "profile.pin_mismatch";
        /**
         * srv StreamLimitMiddleware.php:104-107,100-103 (403) ·
         * srv PreRouterFastPaths.php:1025-1027 (403) — the request carries a profile
         * that doesn't exist. Server W2 promoted it: `'code' =>
         * 'profile.not_found'` rides the `code` channel alongside the parked
         * `'error' => 'StreamLimitExceeded'` and the machine `'denial_type' =>
         * 'profile_not_found'` mirror (dual placement; clients may match any).
         */
        readonly NOT_FOUND: "profile.not_found";
    };
    /** Server DLNA allowlist gate. */
    readonly dlna: {
        /** srv DlnaAllowlistMiddleware.php:138 */
        readonly FORBIDDEN: "dlna.forbidden";
    };
    /** Server casting feature flag gate. */
    readonly casting: {
        /** srv CastingEnabledMiddleware.php:119 */
        readonly DISABLED: "casting.disabled";
    };
    /**
     * Server QuickConnect device-pairing rail (bare snake on the `code` field).
     * Wave audit (R-TIZEN-W2-C1): the approve rail's vocabulary is COMPLETE. At
     * srv f50e2df3 the controller emits exactly these six words plus
     * `common.invalid_request` (QuickConnectController lines 259 and 302) and
     * `common.invalid_payload` (lines 381 to 407) — every literal the rail speaks
     * is already registered, and the approve route is already in the generated
     * manifest (`POST /api/v1/auth/quick-connect/{code}/approve`). So an external
     * approver surface (phone, tablet, plain browser page) needs NO new mint: what
     * is missing is a client that offers the button, which is a ui/mobile feature
     * ask, not a wire-contract change. Coordinates here are prose by design — this
     * header cites nothing; the per-entry lines below carry the machine-checked
     * emits.
     */
    readonly quickconnect: {
        /** srv QuickConnectController.php:247 */
        readonly UNAUTHORIZED: "unauthorized";
        /** srv QuickConnectController.php:286 */
        readonly INVALID_SECRET: "invalid_secret";
        /** srv QuickConnectController.php:291 */
        readonly PAIRING_NOT_PENDING: "pairing_not_pending";
        /** srv QuickConnectController.php:430 — consent gate on telemetry heartbeat */
        readonly CONSENT_REQUIRED: "consent_required";
        /** srv QuickConnectController.php:548 */
        readonly PAIRING_NOT_FOUND: "pairing_not_found";
        /** srv QuickConnectController.php:596 */
        readonly STORAGE_UNAVAILABLE: "storage_unavailable";
    };
    /**
     * Cross-surface validation/envelope codes: bare snake words carrying no
     * resource name, emitted by more than one controller (or by both servers).
     * Every row here is LIVE on the wire — the last rail that was minted
     * RESERVED (`not_found`, R-HUB-W2-C1) went live when the hub flipped its
     * two unmatched-route fallbacks onto it.
     */
    readonly common: {
        /** srv Response.php:315 · hub Response.php:271 — the central 429 builder; both Application seams delegate */
        readonly RATE_LIMITED: "rate_limited";
        /** srv AuthController.php:423,465 (LDAP) */
        readonly PROVIDER_UNAVAILABLE: "provider_unavailable";
        /** srv QuickConnectController.php:261,322 · hub InviteLinkController.php:200 */
        readonly INVALID_REQUEST: "invalid_request";
        /**
         * hub FederationController.php:188 · InviteLinkController.php:133 ·
         * LibraryShareController.php:54,54
         */
        readonly INVALID_BODY: "invalid_body";
        /** srv QuickConnectController.php:408-434 · hub AdminUpdatesController.php:109 */
        readonly INVALID_PAYLOAD: "invalid_payload";
        /** hub InviteLinkController.php:202 (+2) · LibraryShareController.php:144 (+2) */
        readonly UNKNOWN_ERROR: "unknown_error";
        /** hub AdminUserController.php:479 */
        readonly VALIDATION_FAILED: "validation_failed";
        /**
         * hub RequestController.php:482 · UserQuotaController.php:337 ·
         * AdminUpdatesController.php:165
         */
        readonly ADMIN_REQUIRED: "admin_required";
        /** hub FederationController.php:1069,1118 */
        readonly MASTER_ONLY: "master_only";
        /** hub FederationController.php:225,449 */
        readonly INVALID_URL: "invalid_url";
        /** hub FederationController.php:209 */
        readonly INVALID_ROLE: "invalid_role";
        /** hub FederationController.php:799 (also LibraryShareController.php:243) */
        readonly INVALID_PERMISSION: "invalid_permission";
        /** hub FederationController.php:436 */
        readonly MISSING_URL: "missing_url";
        /** hub FederationController.php:444 */
        readonly MISSING_NAME: "missing_name";
        /** hub FederationController.php:440 */
        readonly MISSING_PUBLIC_KEY: "missing_public_key";
        /** hub FederationController.php:1138 · ControllerErrorFrames.php:172 — UserQuotaController's arms delegate */
        readonly MISSING_USER_ID: "missing_user_id";
        /**
         * hub InviteLinkController.php:150 · LibraryController.php:51 ·
         * LibraryShareController.php:79
         */
        readonly MISSING_SERVER_ID: "missing_server_id";
        /**
         * hub InviteLinkController.php:195 · LibraryController.php:56 ·
         * LibraryShareController.php:126
         */
        readonly NOT_SERVER_OWNER: "not_server_owner";
        /**
         * LIVE on the wire. Minted RESERVED at v0.5.5 on the hub's request
         * (R-HUB-W2-C1) as the shared generic-404 rail; the hub flipped both
         * producers onto this word in `e5aa57e2`. The emit sites:
         * hub AuthController.php:114 · Router.php:753.
         * AuthController's arm is the `default =>` of the `/auth/{action}`
         * dispatcher; Router's is `notFound()`, the unmatched-route fallback.
         * Both now speak the unified member-facing envelope the mint's ruling
         * defined: the machine word in `code`, one human sentence co-mirrored
         * in `error` and `message` (the pinned `extractError` read order is
         * error-then-message, so co-mirroring is what the ui contract wants),
         * the sentence being Router's existing `The requested resource was not
         * found`. The HTTP phrase `Not Found` is gone from both — it sat on
         * the member-facing HTTP-phrase ban list the hub's envelope tests
         * enforce, while the sentence shipped from the start was already the
         * estate standard.
         * Deliberately NOT dotted: the fallback knows no resource, which is
         * exactly why the generic word was never registered before — the two
         * prose-only 404s were the missing use, and they are now its users.
         * The server's per-resource dotted rows (`server.not_found`,
         * `user.not_found`, `claim.code_not_found`, `syncplay.group_not_found`,
         * …) stay the resource-named siblings: a bare `not_found` on the wire
         * is always one of these two hub fallbacks.
         */
        readonly NOT_FOUND: "not_found";
    };
    /** Hub federation peer/offer/delegation CRUD (bare snake on `code`). */
    readonly federation: {
        /** hub FederationController.php:461 */
        readonly PEER_URL_EXISTS: "peer_url_exists";
        /** hub FederationController.php:470 */
        readonly PEER_KEY_EXISTS: "peer_key_exists";
        /** hub FederationController.php:529 */
        readonly PEER_NOT_FOUND: "peer_not_found";
        /** hub FederationController.php:969,1022 */
        readonly OFFER_NOT_FOUND: "offer_not_found";
        /** hub FederationController.php:976,1029 */
        readonly OFFER_ALREADY_RESPONDED: "offer_already_responded";
        /** hub FederationController.php:1180 */
        readonly DELEGATION_NOT_FOUND: "delegation_not_found";
        /** hub FederationController.php:513 */
        readonly MISSING_PEER_ID: "missing_peer_id";
        /** hub FederationController.php:964,1017 */
        readonly MISSING_OFFER_ID: "missing_offer_id";
        /** hub FederationController.php:1175 */
        readonly MISSING_DELEGATION_ID: "missing_delegation_id";
        /** hub FederationController.php:786 (also LibraryShareController.php:85) */
        readonly MISSING_LIBRARY_ID: "missing_library_id";
        /** hub FederationController.php:803 (also LibraryShareController.php:89) */
        readonly MISSING_LIBRARY_NAME: "missing_library_name";
        /**
         * hub FederationController.php:544 — LIVE on the wire since hub f44275f
         * (deferred-mint flip landed right after the v0.5.3 pin): all three
         * leaf_hub_id sites now emit this dedicated code. The immutable
         * leaf-hub-id bind conflict (409 "already bound to a different value")
         * emits it at :544 in bindPeerLeafHubId, and the two malformed-UUID 400
         * parse sites emit it too — :432 in createPeer
         * (`POST /api/v1/me/federation/peers`) and :522 in bindPeerLeafHubId
         * (`PUT /api/v1/me/federation/peers/{id}/leaf-hub-id`), both via the
         * hub's `badRequest` helper (status 400). The earlier f30e8a7 shape —
         * the unified family riding the registered `invalid_request` generic
         * with the condition in `reason`, after :432/:460 had dropped their
         * never-registered `invalid_leaf_hub_id` literal — is retired; the
         * free-form `reason` still carries the condition for humans and MCP.
         */
        readonly LEAF_HUB_ID_ALREADY_BOUND: "leaf_hub_id_already_bound";
    };
    /** Hub library-share CRUD (bare snake on `code`). */
    readonly share: {
        /** hub FederationController.php:882 · LibraryShareController.php:194,194 */
        readonly NOT_FOUND: "share_not_found";
        /** hub FederationController.php:877 · LibraryShareController.php:181,214 */
        readonly MISSING_SHARE_ID: "missing_share_id";
        /** hub LibraryShareController.php:71 */
        readonly MISSING_COLLABORATOR_EMAIL: "missing_collaborator_email";
        /** hub LibraryShareController.php:137 */
        readonly EXISTS: "share_exists";
        /** hub LibraryShareController.php:192 — the 403 de-orbited into the byte-identical 404 law; stays registered */
        readonly NOT_OWNER: "not_share_owner";
        /** hub LibraryShareController.php:227 */
        readonly MISSING_PERMISSION: "missing_permission";
    };
    /** Hub invite-link lifecycle (bare snake on `code`). */
    readonly invite: {
        /** hub InviteLinkController.php:239 */
        readonly MISSING_LINK_ID: "missing_link_id";
        /** hub InviteLinkController.php:256,256 */
        readonly LINK_NOT_FOUND: "invite_link_not_found";
        /** hub InviteLinkController.php:251 */
        readonly NOT_LINK_OWNER: "not_link_owner";
        /** hub InviteLinkController.php:279 */
        readonly MISSING_TOKEN: "missing_token";
        /** hub InviteLinkController.php:306 */
        readonly INVALID: "invalid_invite";
        /** hub InviteLinkController.php:316 — 410 */
        readonly EXPIRED_OR_EXHAUSTED: "invite_expired_or_exhausted";
    };
    /** Hub media-request workflow (bare snake on `code`). */
    readonly request: {
        /** hub RequestController.php:118 */
        readonly INVALID_TYPE: "invalid_type";
        /** hub RequestController.php:127 */
        readonly INVALID_TMDB_ID: "invalid_tmdb_id";
        /** hub RequestController.php:132 */
        readonly MISSING_TITLE: "missing_title";
        /** hub RequestController.php:261 (+3) */
        readonly MISSING_REQUEST_ID: "missing_request_id";
        /** hub RequestController.php:266 (+3) */
        readonly NOT_FOUND: "request_not_found";
        /** hub RequestController.php:245 — the 403 de-orbited into the byte-identical 404; stays registered */
        readonly NOT_OWNER: "not_request_owner";
        /** hub RequestController.php:374,374 */
        readonly APPROVE_FAILED: "approve_failed";
        /** hub RequestController.php:442,442 */
        readonly DENY_FAILED: "deny_failed";
    };
    /** Hub admin user/quota management (bare snake on `code`). */
    readonly admin: {
        /**
         * hub ControllerErrorFrames.php:160 — bare; distinct from auth.user_not_found
         * (AdminUserController's not-found arms delegate to it) / user.not_found
         */
        readonly USER_NOT_FOUND: "user_not_found";
        /** hub AdminUserController.php:287 */
        readonly CANNOT_DELETE_SELF: "cannot_delete_self";
        /** hub AdminUserController.php:298,334 */
        readonly LAST_ADMIN: "last_admin";
        /** hub AdminUserController.php:324 */
        readonly CANNOT_DEMOTE_SELF: "cannot_demote_self";
        /** hub UserQuotaController.php:345 */
        readonly INVALID_QUOTA: "invalid_quota";
        /** hub UserQuotaController.php:352 */
        readonly INVALID_THROTTLE: "invalid_throttle";
    };
    /**
     * Server core-update admin surface (bare snake on the `code` field). The
     * update surface's generic envelope words (`invalid_payload`,
     * `admin_required`) live in `common` with their cross-surface siblings;
     * operation-specific failures belong here.
     */
    readonly updates: {
        /**
         * srv AdminUpdatesController.php:232 — 503 when `checkNow()` throws
         * synchronously on POST /admin/updates/check
         */
        readonly CHECK_DISPATCH_FAILED: "update_check_dispatch_failed";
    };
    /**
     * Server linked-identity failures (account linking + OIDC/GitHub callback
     * completion). CAVEAT (W1b): all seven ride the `error` TEXT field today
     * as bare snake pseudo-codes with no `code` key; the emit-wave will promote them
     * to the `code` channel — clients match in `error` text until then. Where a
     * twin name collapses two coexisting text spellings (e.g.
     * `invalid_identity` → `identity.invalid`), the dotted form is the single
     * forward value for both sites.
     */
    readonly identity: {
        /** srv AccountLinkController.php:211 (400) — today text `missing_identity_id` */
        readonly MISSING_ID: "identity.missing_id";
        /** srv AccountLinkController.php:230 (404) — today text `identity_not_found` */
        readonly NOT_FOUND: "identity.not_found";
        /**
         * srv AccountLinkController.php:244 (409) — unlink refused: last sign-in
         * method. Today text `last_sign_in_method`.
         */
        readonly LAST_SIGN_IN_METHOD: "identity.last_sign_in_method";
        /**
         * srv AccountLinkController.php:563 · OidcCallbackController.php:899 ·
         * GithubCallbackController.php:882 (409) — provider account already bound
         * to another identity. Today text `identity_already_linked`.
         */
        readonly ALREADY_LINKED: "identity.already_linked";
        /**
         * srv OidcCallbackController.php:789 · GithubCallbackController.php:789
         * (400) — provider returned no usable identity. Today text
         * `invalid_identity`.
         */
        readonly INVALID: "identity.invalid";
        /**
         * srv OidcCallbackController.php:780 · GithubCallbackController.php:781
         * (503) — identity repository absent, linking disabled. Today text
         * `link_unavailable`.
         */
        readonly LINK_UNAVAILABLE: "identity.link_unavailable";
        /**
         * srv OidcCallbackController.php:772 · GithubCallbackController.php:773
         * (400) — link flow state lost its initiating user. Today text
         * `invalid_link_state`.
         */
        readonly INVALID_LINK_STATE: "identity.invalid_link_state";
    };
    /**
     * Server authentication-provider config/lookup failures (account-link
     * rail + OIDC/GitHub admin forms). CAVEAT (W1b): all seven ride the
     * `error` TEXT field today as bare snake pseudo-codes with no `code` key;
     * the emit-wave will promote them to the `code` channel — clients match in
     * `error` text until then. `provider.not_configured` unifies today's two
     * spellings (`not_configured`, `provider_not_configured`) into ONE forward
     * value.
     */
    readonly provider: {
        /**
         * srv AuthProviderController.php:181 (409, text `not_configured`) ·
         * OidcCallbackController.php:315,522 · GithubCallbackController.php:312,
         * 484 (text `provider_not_configured`) · hub
         * FederationController.php:140 (signature of `guardFederationDisabled`),
         * :146 (its 409 emit line) — the eleven FederationController mutators
         * all funnel through this one helper, which is why the helper is cited
         * once instead of the call-sites, keeping future call-site insertions
         * at zero registry churn.
         */
        readonly NOT_CONFIGURED: "provider.not_configured";
        /**
         * srv AuthProviderController.php:301 (404) — toggle for an unlisted
         * provider. Today text `unknown_provider`.
         */
        readonly UNKNOWN: "provider.unknown";
        /**
         * srv AuthProviderController.php:333 (404) — provider row missing. Today
         * text `provider_not_found`.
         */
        readonly NOT_FOUND: "provider.not_found";
        /**
         * srv OidcCallbackController.php:322 — registered provider isn't OIDC.
         * Today text `invalid_provider_type`.
         */
        readonly INVALID_TYPE: "provider.invalid_type";
        /**
         * srv OidcAdminController.php:243 · GithubAdminController.php:151 — admin
         * form word `missing_client_id`.
         */
        readonly MISSING_CLIENT_ID: "provider.missing_client_id";
        /** srv OidcAdminController.php:236 — admin form word `missing_provider_url`. */
        readonly MISSING_URL: "provider.missing_url";
        /** srv OidcAdminController.php:250 — admin form word `invalid_provider_url`. */
        readonly INVALID_URL: "provider.invalid_url";
    };
    /**
     * Server OAuth browser-callback flow failures (OIDC + GitHub callback and
     * admin redirect validation). CAVEAT (W1b): all six ride the `error`
     * TEXT field today as bare snake pseudo-codes with no `code` key; the
     * emit-wave will promote them to the `code` channel — clients match in `error`
     * text until then. NOT to be confused with the hub's RFC-6749/6750-mandated
     * `error` values (`invalid_grant`, …), which stay excluded per the module
     * header — these six are estate-chosen words, not RFC vocabulary.
     */
    readonly oauth: {
        /**
         * srv OidcCallbackController.php:414 · GithubCallbackController.php:388 —
         * text `missing_code`.
         */
        readonly MISSING_CODE: "oauth.missing_code";
        /**
         * srv OidcCallbackController.php:421 · GithubCallbackController.php:395 —
         * text `missing_state`.
         */
        readonly MISSING_STATE: "oauth.missing_state";
        /**
         * srv OidcCallbackController.php:431,454,471,498 ·
         * GithubCallbackController.php:405,426,442,461 — state cookie missing/
         * mismatched/expired (463: state not bound to this browser, 403). Text
         * `invalid_state`.
         */
        readonly INVALID_STATE: "oauth.invalid_state";
        /**
         * srv OidcCallbackController.php:287 · GithubCallbackController.php:288 —
         * text `missing_redirect_uri`.
         */
        readonly MISSING_REDIRECT_URI: "oauth.missing_redirect_uri";
        /**
         * srv OidcCallbackController.php:300,300 ·
         * GithubCallbackController.php:298,298 · OidcAdminController.php:283 ·
         * GithubAdminController.php:181 — redirect URI not on the allowlist.
         * Text `invalid_redirect_uri`.
         */
        readonly INVALID_REDIRECT_URI: "oauth.invalid_redirect_uri";
        /**
         * srv OidcCallbackController.php:971 · GithubCallbackController.php:950 —
         * server has no configured callback URL. Text
         * `callback_url_not_configured`.
         */
        readonly CALLBACK_URL_NOT_CONFIGURED: "oauth.callback_url_not_configured";
    };
    /**
     * Server LDAP provider admin surface (connection form + test). CAVEAT
     * (W1b): all seven ride the `error` TEXT field today — as form-gate
     * snake pseudo-codes (no `code` key) and, for the last four, as the
     * `'error'` value of the `testConnection` arrays that srv
     * LdapAdminController.php:380-382 passes THROUGH to the client as JSON
     * (catch-arm `'connection_failed'` at srv LdapAdminController.php:387) —
     * the emit-wave will promote them to the `code` channel; clients match in
     * `error` text until then.
     */
    readonly ldap: {
        /** srv LdapAdminController.php:145,145 — form word `missing_host`. */
        readonly MISSING_HOST: "ldap.missing_host";
        /** srv LdapAdminController.php:152,152 — form word `missing_base_dn`. */
        readonly MISSING_BASE_DN: "ldap.missing_base_dn";
        /** srv LdapAdminController.php:159 — form word `invalid_port`. */
        readonly INVALID_PORT: "ldap.invalid_port";
        /**
         * srv LdapAdminController.php:387 (catch arm) — today text
         * `connection_failed`, also returned at srv LdapConnection.php:347
         * (surfaced via the srv LdapAdminController.php:380-382 `testConnection`
         * passthrough).
         */
        readonly CONNECTION_FAILED: "ldap.connection_failed";
        /**
         * srv LdapConnection.php:356 (`testConnection` array, surfaced via the srv
         * LdapAdminController.php:380-382 passthrough) — `bind_failed`.
         */
        readonly BIND_FAILED: "ldap.bind_failed";
        /**
         * srv LdapConnection.php:369 (`testConnection` array, via srv
         * LdapAdminController.php:380-382) — `ldap_error`.
         */
        readonly ERROR: "ldap.error";
        /**
         * srv LdapConnection.php:375 (`testConnection` array, via srv
         * LdapAdminController.php:380-382) — `runtime_error`.
         */
        readonly RUNTIME_ERROR: "ldap.runtime_error";
    };
    /**
     * SyncPlay WebSocket domain — dotted twins of the coarse `*_FAILED`
     * prose-carrier family, plus the queue-cap specialization. ALL EIGHT rows
     * are LIVE on the wire (the seven twins re-verified at srv 9b2394ee —
     * server #798 carrier flip — and the queue-cap row at srv 7baa398a). The
     * four INNER-PATH
     * specializations returned by the `createGroup`/`joinGroup` handlers reach
     * the client because the WS carriers forward any inner code on
     * `error_code`: `sendError($connection, $result['error_code'] ??
     * 'syncplay.create_failed', ...)` at srv SyncPlayManager.php:2087 and the
     * join twin at srv SyncPlayManager.php:2157. The four inner-path codes:
     * `syncplay.group_limit_reached` at srv SyncPlayManager.php:764,
     * `syncplay.group_not_found` at srv SyncPlayManager.php:837,
     * `syncplay.invalid_password` at srv SyncPlayManager.php:926,
     * `syncplay.group_full` at srv SyncPlayManager.php:932.
     * The `_failed` trio proper — `syncplay.create_failed` (srv
     * SyncPlayManager.php:2087), `syncplay.join_failed` (srv
     * SyncPlayManager.php:2157) and `syncplay.leave_failed`, emitted directly
     * by the leave carrier at srv SyncPlayManager.php:2211 (its inner failure
     * paths carry no `error_code`) — was RESERVED until server #798 replaced
     * the three SCREAMING fallback literals with these dotted twins; the
     * message prose stayed byte-identical and the `error_code` channel and
     * read order are untouched. The legacy SCREAMING trio is retired from
     * current server emit and stays pinned under `legacy` for in-flight and
     * older-server traffic — clients resolve either shape (console #167 +
     * roku #90). See `SYNCPLAY_ERROR_CODE_TWINS` for the migration table. The
     * eighth registry row — `syncplay.queue_limit_exceeded` — is LIVE since
     * server 7baa398a: the playback-queue cap at srv
     * SyncPlayManager.php:1396 emits it directly (fail-loud on
     * `GroupState::MAX_QUEUE_SIZE` overflow, current queue left untouched),
     * while the group-count cap keeps `syncplay.group_limit_reached` at :764
     * — the documented split.
     */
    readonly syncplay: {
        /**
         * LIVE on the wire since srv #798 (9b2394ee): create-carrier fallback at
         * srv SyncPlayManager.php:2087 — dotted twin of legacy `CREATE_FAILED`
         */
        readonly CREATE_FAILED: "syncplay.create_failed";
        /**
         * LIVE on the wire since srv #798 (9b2394ee): join-carrier fallback at srv
         * SyncPlayManager.php:2157 — dotted twin of legacy `JOIN_FAILED`
         */
        readonly JOIN_FAILED: "syncplay.join_failed";
        /**
         * LIVE on the wire since srv #798 (9b2394ee): leave-carrier direct emit at
         * srv SyncPlayManager.php:2211 — dotted twin of legacy `LEAVE_FAILED`
         */
        readonly LEAVE_FAILED: "syncplay.leave_failed";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:764): inner createGroup code,
         * forwarded through the `syncplay.create_failed` fallback wrap at srv
         * SyncPlayManager.php:2087; the playback-queue cap split away to
         * `syncplay.queue_limit_exceeded` at srv SyncPlayManager.php:1396 (server
         * 7baa398a) — this row now covers the group-count cap only
         */
        readonly GROUP_LIMIT_REACHED: "syncplay.group_limit_reached";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:868): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly GROUP_NOT_FOUND: "syncplay.group_not_found";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:926): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly INVALID_PASSWORD: "syncplay.invalid_password";
        /**
         * LIVE on the wire (srv SyncPlayManager.php:932): inner joinGroup code,
         * forwarded through the `syncplay.join_failed` fallback wrap at srv
         * SyncPlayManager.php:2157
         */
        readonly GROUP_FULL: "syncplay.group_full";
        /**
         * srv SyncPlayManager.php:1396 — LIVE on the wire since server 7baa398a
         * (deferred-mint flip landed right after the v0.5.3 pin): the
         * playback-queue cap (`GroupState::MAX_QUEUE_SIZE` overflow in
         * `handlePlaybackQueue`) emits this dedicated code fail-loud, leaving
         * the current queue untouched. The group-count cap keeps
         * `syncplay.group_limit_reached` at :764 — this row splits the two
         * conditions. Not a SCREAMING-legacy twin, so `SYNCPLAY_ERROR_CODE_TWINS`
         * deliberately omits it.
         */
        readonly QUEUE_LIMIT_EXCEEDED: "syncplay.queue_limit_exceeded";
    };
    /**
     * Legacy SyncPlay WS codes — the VERBATIM SCREAMING_SNAKE set carried in
     * `error_code` by servers in the field. Sources: phlix-server
     * Session/SyncPlay/SyncPlayManager.php sendError() sites and
     * Server/WebSocket/MessageHandler.php Messages::error() sites. Nine still
     * emit raw on the current server; the `*_FAILED` trio was retired from
     * current emit by server #798 but stays REGISTERED — older servers and
     * in-flight frames still speak these, and every client resolves them.
     * Renaming or removing breaks live clients.
     */
    readonly legacy: {
        /** srv SyncPlayManager.php:678 */
        readonly UNKNOWN_MESSAGE: "UNKNOWN_MESSAGE";
        /** srv SyncPlayManager.php:689 */
        readonly HANDLER_ERROR: "HANDLER_ERROR";
        /** srv SyncPlayManager.php:1169 · srv MessageHandler.php:177 */
        readonly NOT_AUTHENTICATED: "NOT_AUTHENTICATED";
        /** srv SyncPlayManager.php:1176 */
        readonly NOT_IN_GROUP: "NOT_IN_GROUP";
        /** srv SyncPlayManager.php:1181 */
        readonly NOT_HOST: "NOT_HOST";
        /** srv SyncPlayManager.php:1656 */
        readonly INVALID_NEW_HOST: "INVALID_NEW_HOST";
        /** srv SyncPlayManager.php:1661 */
        readonly MEMBER_NOT_FOUND: "MEMBER_NOT_FOUND";
        /** srv SyncPlayManager.php:1666 */
        readonly SAME_HOST: "SAME_HOST";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the
         * create-carrier fallback flipped to the dotted twin at srv
         * SyncPlayManager.php:2087; still resolved client-side for old-server
         * compatibility
         */
        readonly CREATE_FAILED: "CREATE_FAILED";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the
         * join-carrier fallback flipped to the dotted twin `syncplay.join_failed`
         * at srv SyncPlayManager.php:2157; still resolved client-side for
         * old-server compatibility
         */
        readonly JOIN_FAILED: "JOIN_FAILED";
        /**
         * Retired from current server emit at srv #798 (9b2394ee) — the leave
         * carrier now emits the dotted twin directly at srv
         * SyncPlayManager.php:2211; still resolved client-side for old-server
         * compatibility
         */
        readonly LEAVE_FAILED: "LEAVE_FAILED";
        /**
         * srv MessageHandler.php:199-202. Wave ruling (R-SP-W2-01, protocol-version
         * half): this SCREAMING legacy row IS the registered version-refusal rail —
         * port 8097 emits it on a too-high/invalid inbound `protocol_version` and
         * drops the frame. No dotted `syncplay.*` twin is minted for the same
         * condition; a client that must branch on "this server speaks a different
         * protocol" switches on this value, which the domain header keeps
         * registered forever. The rest of that wave item — a one-time "client too
         * old / update required" signal, the port 8804 inbound value-check, and the
         * MUST read of `protocol_version` on every receiver — is handshake law for
         * the syncplay SPEC and its producers, not new registry words. If the wave
         * finally decides the too-old case needs a code of its own, that arrives as
         * a fresh mint request; nothing here pre-empts it.
         */
        readonly PROTOCOL_VERSION_MISMATCH: "PROTOCOL_VERSION_MISMATCH";
    };
};
/** The domain namespaces of the registry. */
export type ErrorDomain = keyof typeof CODES;
/** Wire strings belonging to one domain. */
export type ErrorCodeIn<D extends ErrorDomain> = (typeof CODES)[D][keyof (typeof CODES)[D]];
/** Every wire string in the registry, as a union. */
export type ErrorCode = {
    [D in ErrorDomain]: ErrorCodeIn<D>;
}[ErrorDomain];
/** Registry domains in emission order — the order `ERROR_CODES` and the JSON mirror use. */
export declare const ERROR_DOMAINS: readonly ["auth", "hub", "claim", "server", "proxy", "quota", "stream", "access", "gateway", "relay", "mcp", "mcp_token", "alexa", "tls", "csrf", "user", "plugin", "library", "metadata", "poster", "profile", "dlna", "casting", "quickconnect", "common", "federation", "share", "invite", "request", "admin", "updates", "identity", "provider", "oauth", "ldap", "syncplay", "legacy"];
/** Per-domain code lists, in registry order. */
export declare const AUTH_ERROR_CODES: readonly AuthErrorCode[];
export declare const HUB_ERROR_CODES: readonly HubErrorCode[];
export declare const CLAIM_ERROR_CODES: readonly ClaimErrorCode[];
export declare const SERVER_ERROR_CODES: readonly ServerErrorCode[];
export declare const PROXY_ERROR_CODES: readonly ProxyErrorCode[];
export declare const QUOTA_ERROR_CODES: readonly QuotaErrorCode[];
export declare const STREAM_ERROR_CODES: readonly StreamErrorCode[];
export declare const ACCESS_ERROR_CODES: readonly AccessErrorCode[];
export declare const GATEWAY_ERROR_CODES: readonly GatewayErrorCode[];
export declare const RELAY_ERROR_CODES: readonly RelayErrorCode[];
export declare const MCP_ERROR_CODES: readonly McpErrorCode[];
export declare const MCP_TOKEN_ERROR_CODES: readonly McpTokenErrorCode[];
export declare const ALEXA_ERROR_CODES: readonly AlexaErrorCode[];
export declare const TLS_ERROR_CODES: readonly TlsErrorCode[];
export declare const CSRF_ERROR_CODES: readonly CsrfErrorCode[];
export declare const USER_ERROR_CODES: readonly UserErrorCode[];
export declare const PLUGIN_ERROR_CODES: readonly PluginErrorCode[];
export declare const LIBRARY_ERROR_CODES: readonly LibraryErrorCode[];
export declare const METADATA_ERROR_CODES: readonly MetadataErrorCode[];
export declare const POSTER_ERROR_CODES: readonly PosterErrorCode[];
export declare const PROFILE_ERROR_CODES: readonly ProfileErrorCode[];
export declare const DLNA_ERROR_CODES: readonly DlnaErrorCode[];
export declare const CASTING_ERROR_CODES: readonly CastingErrorCode[];
export declare const QUICKCONNECT_ERROR_CODES: readonly QuickConnectErrorCode[];
export declare const COMMON_ERROR_CODES: readonly CommonErrorCode[];
export declare const FEDERATION_ERROR_CODES: readonly FederationErrorCode[];
export declare const SHARE_ERROR_CODES: readonly ShareErrorCode[];
export declare const INVITE_ERROR_CODES: readonly InviteErrorCode[];
export declare const REQUEST_ERROR_CODES: readonly RequestErrorCode[];
export declare const ADMIN_ERROR_CODES: readonly AdminErrorCode[];
export declare const UPDATES_ERROR_CODES: readonly UpdatesErrorCode[];
export declare const IDENTITY_ERROR_CODES: readonly IdentityErrorCode[];
export declare const PROVIDER_ERROR_CODES: readonly ProviderErrorCode[];
export declare const OAUTH_ERROR_CODES: readonly OAuthErrorCode[];
export declare const LDAP_ERROR_CODES: readonly LdapErrorCode[];
export declare const SYNCPLAY_TWIN_ERROR_CODES: readonly SyncPlayTwinErrorCode[];
export declare const LEGACY_SYNCPLAY_ERROR_CODES: readonly LegacySyncPlayErrorCode[];
/** Every wire string, in registry declaration order. */
export declare const ERROR_CODES: readonly ErrorCode[];
/**
 * Runtime boundary parse: narrow an unknown value (a fetched `catch`, a WS
 * frame's `error_code`/`code` field, a webhook payload) to the registry
 * domain. This is THE membership oracle for the wire vocabulary — the type
 * union erases at runtime, so every consumer that must branch on "is this a
 * registered code" needs this predicate, not a hand-rolled copy. Previously
 * each consumer re-derived its own `Set` (verified: phlix-ui re-implements
 * `REGISTERED_ERROR_CODES` + `isRegisteredErrorCode()` privately at
 * src/i18n/errors.ts) and could silently drift from the registry; ui adopts
 * this export at the next contracts tag. Matches against `ERROR_CODES`
 * itself, so it can never disagree with the emitted `dist/error-codes.json`.
 */
export declare const isErrorCode: (value: unknown) => value is ErrorCode;
/** Per-domain code unions. */
export type AuthErrorCode = ErrorCodeIn<'auth'>;
export type HubErrorCode = ErrorCodeIn<'hub'>;
export type ClaimErrorCode = ErrorCodeIn<'claim'>;
export type ServerErrorCode = ErrorCodeIn<'server'>;
export type ProxyErrorCode = ErrorCodeIn<'proxy'>;
export type QuotaErrorCode = ErrorCodeIn<'quota'>;
export type StreamErrorCode = ErrorCodeIn<'stream'>;
export type AccessErrorCode = ErrorCodeIn<'access'>;
export type GatewayErrorCode = ErrorCodeIn<'gateway'>;
export type RelayErrorCode = ErrorCodeIn<'relay'>;
export type McpErrorCode = ErrorCodeIn<'mcp'>;
export type McpTokenErrorCode = ErrorCodeIn<'mcp_token'>;
export type AlexaErrorCode = ErrorCodeIn<'alexa'>;
export type TlsErrorCode = ErrorCodeIn<'tls'>;
export type CsrfErrorCode = ErrorCodeIn<'csrf'>;
export type UserErrorCode = ErrorCodeIn<'user'>;
export type PluginErrorCode = ErrorCodeIn<'plugin'>;
export type LibraryErrorCode = ErrorCodeIn<'library'>;
export type MetadataErrorCode = ErrorCodeIn<'metadata'>;
export type PosterErrorCode = ErrorCodeIn<'poster'>;
export type ProfileErrorCode = ErrorCodeIn<'profile'>;
export type DlnaErrorCode = ErrorCodeIn<'dlna'>;
export type CastingErrorCode = ErrorCodeIn<'casting'>;
export type QuickConnectErrorCode = ErrorCodeIn<'quickconnect'>;
export type CommonErrorCode = ErrorCodeIn<'common'>;
export type FederationErrorCode = ErrorCodeIn<'federation'>;
export type ShareErrorCode = ErrorCodeIn<'share'>;
export type InviteErrorCode = ErrorCodeIn<'invite'>;
export type RequestErrorCode = ErrorCodeIn<'request'>;
export type AdminErrorCode = ErrorCodeIn<'admin'>;
export type UpdatesErrorCode = ErrorCodeIn<'updates'>;
export type IdentityErrorCode = ErrorCodeIn<'identity'>;
export type ProviderErrorCode = ErrorCodeIn<'provider'>;
export type OAuthErrorCode = ErrorCodeIn<'oauth'>;
export type LdapErrorCode = ErrorCodeIn<'ldap'>;
export type SyncPlayTwinErrorCode = ErrorCodeIn<'syncplay'>;
export type LegacySyncPlayErrorCode = ErrorCodeIn<'legacy'>;
/**
 * The full SyncPlay vocabulary: legacy SCREAMING wire history ∪ dotted twins
 * (ALL LIVE on the current server: the seven #798 twins plus
 * `syncplay.queue_limit_exceeded`, LIVE since srv 7baa398a).
 */
export type SyncPlayErrorCode = LegacySyncPlayErrorCode | SyncPlayTwinErrorCode;
/**
 * The syncplay rows that are SCREAMING-legacy twins — the exact key domain of
 * `SYNCPLAY_ERROR_CODE_TWINS` below. The one excluded syncplay row,
 * `syncplay.queue_limit_exceeded`, splits a dotted condition instead of
 * replacing a legacy value, so it has no SCREAMING predecessor to map onto; a
 * future ninth row must either be a real twin (lands in the map, totality
 * forces it) or get its own documented exclusion here.
 */
export type SyncPlayLegacyTwinErrorCode = Exclude<SyncPlayTwinErrorCode, 'syncplay.queue_limit_exceeded'>;
/** Legacy + twins, legacy first (what a W2-era SyncPlay client must understand). */
export declare const SYNCPLAY_ERROR_CODES: readonly SyncPlayErrorCode[];
/**
 * The W2 migration map: each dotted twin → the coarse/legacy code it replaces
 * (or un-wraps from a prose carrier). Status at srv 9b2394ee: ALL SEVEN rows
 * are LIVE. The four inner-path rows ride the `?? ` wrap sites — the carriers
 * forward any inner code at srv SyncPlayManager.php:2087 and srv
 * SyncPlayManager.php:2157. The three `*_failed` rows landed with the server
 * #798 carrier flip: `syncplay.create_failed` is now the create fallback at
 * srv SyncPlayManager.php:2087, `syncplay.join_failed` the join fallback at
 * srv SyncPlayManager.php:2157, and `syncplay.leave_failed` the leave
 * carrier's direct emit at srv SyncPlayManager.php:2211. The SCREAMING legacy
 * values stay registered for in-flight and older-server traffic; the wire
 * channel (`error_code`) and the read order never change. The eighth syncplay
 * registry row `syncplay.queue_limit_exceeded` is deliberately absent here: it
 * splits a dotted condition (server 7baa398a gave the playback-queue cap its
 * own emit at srv SyncPlayManager.php:1396 while the group-count cap keeps
 * `syncplay.group_limit_reached` at :764), not a SCREAMING legacy value, and
 * this table maps legacy replacements only.
 */
export declare const SYNCPLAY_ERROR_CODE_TWINS: {
    readonly 'syncplay.create_failed': "CREATE_FAILED";
    readonly 'syncplay.group_limit_reached': "CREATE_FAILED";
    readonly 'syncplay.join_failed': "JOIN_FAILED";
    readonly 'syncplay.group_not_found': "JOIN_FAILED";
    readonly 'syncplay.invalid_password': "JOIN_FAILED";
    readonly 'syncplay.group_full': "JOIN_FAILED";
    readonly 'syncplay.leave_failed': "LEAVE_FAILED";
};
export {};
