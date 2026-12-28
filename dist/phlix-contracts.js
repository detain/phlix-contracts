// src/media.ts
var e = [
	"name",
	"role",
	"job",
	"profile_url"
], t = [
	"name",
	"logo_url",
	"origin_country"
], n = [
	"video",
	"audio",
	"subtitle"
], r = [
	"id",
	"media_item_id",
	"stream_index",
	"stream_type",
	"codec",
	"language",
	"bitrate",
	"width",
	"height"
], i = /* @__PURE__ */ "id.name.sort_title.type.path.library_id.poster_url.poster_srcset.backdrop_url.backdrop_srcset.genres.year.rating.runtime.duration.overview.actors.director.parent_id.season_number.episode_number.episode_title.air_date.artist.album.created_at.updated_at".split("."), a = [
	"streams",
	"cast",
	"crew",
	"tags",
	"production_companies",
	"studio",
	"backdrop_url_large",
	"theme_audio_url",
	"trailer_url",
	"trailer_key",
	"trailer_site",
	"logo_url",
	"external_ids"
], ee = [
	"path",
	"size_bytes",
	"container",
	"codec",
	"resolution"
], te = [
	"favorite",
	"rating",
	"watched",
	"position_ticks",
	"duration_ticks",
	"progress_percent"
], ne = [
	...i,
	...a,
	"files",
	"stream_url",
	"user_data"
], re = [
	"resume_position_ticks",
	"playback_position_ticks",
	"played",
	"is_watched",
	"rating",
	"favorite"
], ie = [
	"id",
	"name",
	"type",
	"item_count"
], ae = ["libraries"], oe = ["library"], se = [
	"items",
	"total",
	"limit",
	"offset"
], ce = ["item"], le = {
	summary: !0,
	item: !0,
	detail: !0,
	userData: !0,
	person: !0,
	productionCompany: !0,
	stream: !0,
	fileEntry: !0,
	resume: !0,
	library: !0,
	librariesResponse: !0,
	libraryResponse: !0,
	mediaItemsResponse: !0,
	pagedMediaItemsResponse: !0,
	mediaItemResponse: !0
}, ue = "auto", de = [
	"id",
	"label",
	"width",
	"height",
	"bitrate",
	"codecs",
	"url",
	"is_original",
	"is_copy",
	"video_bitrate"
], et = {
	QUEUED: "queued",
	RUNNING: "running",
	COMPLETED: "completed",
	FAILED: "failed",
	CANCELLED: "cancelled"
};
function tt(e, t) {
	if (e.length !== 0) {
		if (t !== void 0) {
			let n = e.find((e) => e.id === t);
			if (n !== void 0) return n;
		}
		return e[Math.floor(e.length / 2)];
	}
}
var nt = [
	"id",
	"index",
	"stream_index",
	"language",
	"label",
	"codec",
	"source",
	"delivery",
	"hearing_impaired",
	"url"
], rt = [
	"id",
	"index",
	"stream_index",
	"codec",
	"language",
	"channels",
	"bitrate",
	"title",
	"default"
], it = {
	subtitle: !0,
	audio: !0
}, at = [
	"skip_intro_start",
	"skip_intro_end",
	"skip_outro_start",
	"skip_outro_end"
], ot = ["start_seconds", "end_seconds"], st = [
	"start_seconds",
	"end_seconds",
	"title"
], ct = [
	"enabled",
	"duration",
	"fade_out",
	"fade_in"
], lt = ["force_transcode", "exclude_hevc"], ut = [
	"item_id",
	"intro_marker",
	"outro_marker",
	"chapters",
	"skip_button_spec",
	"quality_ladder",
	"audio_tracks",
	"subtitle_tracks",
	"crossfade"
], dt = {
	chapter: !0,
	timeMarker: !0,
	skipButtonSpec: !0,
	crossfade: !0,
	rendition: !0,
	playbackConstraints: !0,
	base: !0
}, en = {
	COOKIE: "cookie",
	BEARER: "bearer"
}, tn = {
	PHLIX: "phlix",
	PHLIX_HUB: "phlix-hub"
}, nn = {
	SERVER: "server",
	HUB: "hub",
	CLIENT: "client"
}, rn = {
	ACCESS: "access",
	REFRESH: "refresh"
}, an = ["library_id", "library_name"], on = [
	"serverId",
	"version",
	"timestamp",
	"uptimeSeconds",
	"activeSessions",
	"activeTranscodes",
	"hostnameCandidates",
	"libraries"
], sn = {
	ONLINE: "online",
	OFFLINE: "offline",
	CLAIMING: "claiming",
	DISABLED: "disabled"
}, cn = [
	"serverId",
	"userId",
	"serverName",
	"version",
	"lastSeenAt",
	"status",
	"hostnameCandidates",
	"relayActive",
	"libraryCount"
], ln = [
	"serverName",
	"version",
	"publicKeysJwk",
	"hostnameCandidates",
	"protocolVersion"
], un = [
	"claimCode",
	"expiresIn",
	"claimId",
	"hubBaseUrl"
], dn = {
	heartbeatLibrary: !0,
	heartbeat: !0,
	serverInfo: !0,
	claimRequest: !0,
	claimResponse: !0
}, o = {
	PLAYBACK_STARTED: "phlix.playback.started",
	PLAYBACK_PAUSED: "phlix.playback.paused",
	PLAYBACK_RESUMED: "phlix.playback.resumed",
	PLAYBACK_STOPPED: "phlix.playback.stopped",
	LIBRARY_SCAN_STARTED: "phlix.library.scan.started",
	LIBRARY_SCAN_COMPLETED: "phlix.library.scan.completed",
	LIBRARY_ITEM_ADDED: "phlix.library.item.added",
	LIBRARY_ITEM_UPDATED: "phlix.library.item.updated",
	LIBRARY_ITEM_REMOVED: "phlix.library.item.removed",
	USER_CREATED: "phlix.user.created",
	USER_LOGGED_IN: "phlix.user.logged_in",
	USER_LOGGED_OUT: "phlix.user.logged_out"
}, s = {
	PLAYBACK_STARTED: "playback.started",
	PLAYBACK_ENDED: "playback.ended",
	LIBRARY_UPDATED: "library.updated",
	DOWNLOAD_COMPLETE: "download.complete",
	RECORDING_STARTED: "recording.started",
	RECORDING_STOPPED: "recording.stopped",
	MEDIA_ADDED: "media.added",
	ALERT: "alert",
	USER_LOGIN: "user.login",
	USER_LOGOUT: "user.logout",
	USER_CREATED: "user.created"
}, c = { TEST: "webhook.test" }, er = {
	plugin: o,
	webhook: s,
	webhookReserved: c
}, l = {
	SERVERS_READ: "mcp:servers:read",
	LIBRARY_READ: "mcp:library:read",
	PLAYBACK_READ: "mcp:playback:read",
	PLAYBACK_CONTROL: "mcp:playback:control"
}, tr = [
	l.SERVERS_READ,
	l.LIBRARY_READ,
	l.PLAYBACK_READ,
	l.PLAYBACK_CONTROL
], nr = "phlix-mcp-", u = {
	auth: {
		REQUIRED: "auth.required",
		NOT_ADMIN: "auth.not_admin",
		INVALID_TOKEN: "auth.invalid_token",
		USER_NOT_FOUND: "auth.user_not_found",
		SIGNUPS_DISABLED: "auth.signups_disabled",
		ACCOUNT_PENDING: "auth.account_pending",
		ACCOUNT_DISABLED: "auth.account_disabled",
		PASSWORD_CHANGE_REQUIRED: "auth.password_change_required",
		UNAUTHENTICATED: "auth.unauthenticated",
		ENROLLMENT_EXPIRED: "auth.enrollment_expired",
		SERVER_MISMATCH: "auth.server_mismatch",
		MISSING_CREDENTIALS: "auth.missing_credentials",
		INVALID_CREDENTIALS: "auth.invalid_credentials"
	},
	hub: {
		NOT_ENROLLED: "hub.not_enrolled",
		TOKEN_REQUIRED: "hub.token_required",
		JWT_INVALID: "hub.jwt_invalid",
		PROTOCOL_UNSUPPORTED: "hub.protocol_unsupported",
		INTERNAL_ERROR: "hub.internal_error"
	},
	claim: {
		CODE_NOT_FOUND: "claim.code_not_found",
		CODE_EXPIRED: "claim.code_expired",
		CODE_ALREADY_CLAIMED: "claim.code_already_claimed"
	},
	server: {
		NOT_FOUND: "server.not_found",
		NOT_OWNED: "server.not_owned",
		RELAY_UNAVAILABLE: "server.relay_unavailable",
		OFFLINE: "server.offline",
		NO_TUNNEL: "server.no_tunnel",
		KEY_INVALID: "server.key_invalid"
	},
	proxy: { SCOPE_DENIED: "proxy.scope_denied" },
	quota: { EXCEEDED: "quota.exceeded" },
	stream: {
		LIMIT: "stream.limit",
		LIMIT_EXCEEDED: "stream.limit_exceeded"
	},
	access: { SCHEDULED: "access.scheduled" },
	gateway: { TIMEOUT: "gateway.timeout" },
	relay: {
		CLIENT_WS_ENDPOINT: "relay.client_ws_endpoint",
		WS_HTTP_ENDPOINT: "relay.ws_http_endpoint",
		ENCODE_ERROR: "relay.encode_error"
	},
	mcp: {
		UNKNOWN_TOOL: "mcp.unknown_tool",
		SCOPE_DENIED: "mcp.scope_denied",
		STREAMING_UNSUPPORTED: "mcp.streaming_unsupported",
		SSE_NOT_ACCEPTABLE: "mcp.sse_not_acceptable",
		UNSUPPORTED_PROTOCOL_VERSION: "mcp.unsupported_protocol_version"
	},
	mcp_token: {
		NO_VALID_SCOPES: "mcp_token.no_valid_scopes",
		NOT_FOUND: "mcp_token.not_found"
	},
	alexa: {
		STREAMING_UNSUPPORTED: "alexa.streaming_unsupported",
		MALFORMED_ENVELOPE: "alexa.malformed_envelope",
		VERIFICATION_ERROR: "alexa.verification_error",
		MISSING_CERT_CHAIN_URL: "alexa.missing_cert_chain_url",
		MISSING_SIGNATURE_HEADER: "alexa.missing_signature_header",
		EMPTY_BODY: "alexa.empty_body",
		CERT_URL_REJECTED: "alexa.cert_url_rejected",
		CERT_FETCH_FAILED: "alexa.cert_fetch_failed",
		CERT_CHAIN_MALFORMED: "alexa.cert_chain_malformed",
		SIGNATURE_INVALID: "alexa.signature_invalid",
		CERT_EXPIRED: "alexa.cert_expired",
		CERT_SAN_MISMATCH: "alexa.cert_san_mismatch",
		CERT_CHAIN_UNTRUSTED: "alexa.cert_chain_untrusted",
		TIMESTAMP_MALFORMED: "alexa.timestamp_malformed",
		TIMESTAMP_MISSING: "alexa.timestamp_missing",
		TIMESTAMP_STALE: "alexa.timestamp_stale"
	},
	tls: { ACME_NOT_IMPLEMENTED: "tls.acme_not_implemented" },
	csrf: { INVALID_ORIGIN: "csrf.invalid_origin" },
	user: { NOT_FOUND: "user.not_found" },
	plugin: {
		NAME_REQUIRED: "plugin.name.required",
		NOT_FOUND: "plugin.not_found",
		URL_REQUIRED: "plugin.url.required",
		URL_INVALID_SCHEME: "plugin.url.invalid_scheme",
		URL_BLOCKED: "plugin.url.blocked",
		INSTALL_FAILED: "plugin.install.failed",
		ENABLE_FAILED: "plugin.enable.failed",
		SETTINGS_INVALID: "plugin.settings.invalid",
		SETTINGS_VALIDATION_FAILED: "plugin.settings.validation_failed",
		TEST_NOT_SUPPORTED: "plugin.test_not_supported",
		UPDATE_FAILED: "plugin.update.failed",
		UPDATE_NO_SOURCE: "plugin.update.no_source",
		CATALOG_URL_REQUIRED: "plugin.catalog.url.required",
		CATALOG_URL_DUPLICATE: "plugin.catalog.url.duplicate",
		CATALOG_URL_INVALID: "plugin.catalog.url.invalid",
		AUTO_UPDATE_INVALID: "plugin.auto_update.invalid",
		CATALOG_CHANNEL_INVALID: "plugin.catalog.channel.invalid"
	},
	library: { DELETE_ALL_CONFIRM_REQUIRED: "library.delete_all.confirm_required" },
	metadata: {
		TMDB_UNCONFIGURED: "metadata.tmdb_unconfigured",
		TMDB_UNREACHABLE: "metadata.tmdb_unreachable",
		NO_QUERY: "metadata.no_query",
		BAD_TMDB_ID: "metadata.bad_tmdb_id",
		NO_MATCH: "metadata.no_match"
	},
	poster: {
		MISSING_URL: "poster.missing_url",
		POSTER_NOT_CANDIDATE: "poster.poster_not_candidate"
	},
	profile: {
		USE_SWITCH: "profile.use_switch",
		LAST_PROFILE: "profile.last_profile",
		NO_PIN: "profile.no_pin",
		PIN_MISMATCH: "profile.pin_mismatch",
		NOT_FOUND: "profile.not_found"
	},
	dlna: { FORBIDDEN: "dlna.forbidden" },
	casting: { DISABLED: "casting.disabled" },
	quickconnect: {
		UNAUTHORIZED: "unauthorized",
		INVALID_SECRET: "invalid_secret",
		PAIRING_NOT_PENDING: "pairing_not_pending",
		CONSENT_REQUIRED: "consent_required",
		PAIRING_NOT_FOUND: "pairing_not_found",
		STORAGE_UNAVAILABLE: "storage_unavailable"
	},
	common: {
		RATE_LIMITED: "rate_limited",
		PROVIDER_UNAVAILABLE: "provider_unavailable",
		INVALID_REQUEST: "invalid_request",
		INVALID_BODY: "invalid_body",
		INVALID_PAYLOAD: "invalid_payload",
		UNKNOWN_ERROR: "unknown_error",
		VALIDATION_FAILED: "validation_failed",
		ADMIN_REQUIRED: "admin_required",
		MASTER_ONLY: "master_only",
		INVALID_URL: "invalid_url",
		INVALID_ROLE: "invalid_role",
		INVALID_PERMISSION: "invalid_permission",
		MISSING_URL: "missing_url",
		MISSING_NAME: "missing_name",
		MISSING_PUBLIC_KEY: "missing_public_key",
		MISSING_USER_ID: "missing_user_id",
		MISSING_SERVER_ID: "missing_server_id",
		NOT_SERVER_OWNER: "not_server_owner",
		NOT_FOUND: "not_found"
	},
	federation: {
		PEER_URL_EXISTS: "peer_url_exists",
		PEER_KEY_EXISTS: "peer_key_exists",
		PEER_NOT_FOUND: "peer_not_found",
		OFFER_NOT_FOUND: "offer_not_found",
		OFFER_ALREADY_RESPONDED: "offer_already_responded",
		DELEGATION_NOT_FOUND: "delegation_not_found",
		MISSING_PEER_ID: "missing_peer_id",
		MISSING_OFFER_ID: "missing_offer_id",
		MISSING_DELEGATION_ID: "missing_delegation_id",
		MISSING_LIBRARY_ID: "missing_library_id",
		MISSING_LIBRARY_NAME: "missing_library_name",
		LEAF_HUB_ID_ALREADY_BOUND: "leaf_hub_id_already_bound"
	},
	share: {
		NOT_FOUND: "share_not_found",
		MISSING_SHARE_ID: "missing_share_id",
		MISSING_COLLABORATOR_EMAIL: "missing_collaborator_email",
		EXISTS: "share_exists",
		NOT_OWNER: "not_share_owner",
		MISSING_PERMISSION: "missing_permission"
	},
	invite: {
		MISSING_LINK_ID: "missing_link_id",
		LINK_NOT_FOUND: "invite_link_not_found",
		NOT_LINK_OWNER: "not_link_owner",
		MISSING_TOKEN: "missing_token",
		INVALID: "invalid_invite",
		EXPIRED_OR_EXHAUSTED: "invite_expired_or_exhausted"
	},
	request: {
		INVALID_TYPE: "invalid_type",
		INVALID_TMDB_ID: "invalid_tmdb_id",
		MISSING_TITLE: "missing_title",
		MISSING_REQUEST_ID: "missing_request_id",
		NOT_FOUND: "request_not_found",
		NOT_OWNER: "not_request_owner",
		APPROVE_FAILED: "approve_failed",
		DENY_FAILED: "deny_failed"
	},
	admin: {
		USER_NOT_FOUND: "user_not_found",
		CANNOT_DELETE_SELF: "cannot_delete_self",
		LAST_ADMIN: "last_admin",
		CANNOT_DEMOTE_SELF: "cannot_demote_self",
		INVALID_QUOTA: "invalid_quota",
		INVALID_THROTTLE: "invalid_throttle"
	},
	updates: { CHECK_DISPATCH_FAILED: "update_check_dispatch_failed" },
	identity: {
		MISSING_ID: "identity.missing_id",
		NOT_FOUND: "identity.not_found",
		LAST_SIGN_IN_METHOD: "identity.last_sign_in_method",
		ALREADY_LINKED: "identity.already_linked",
		INVALID: "identity.invalid",
		LINK_UNAVAILABLE: "identity.link_unavailable",
		INVALID_LINK_STATE: "identity.invalid_link_state"
	},
	provider: {
		NOT_CONFIGURED: "provider.not_configured",
		UNKNOWN: "provider.unknown",
		NOT_FOUND: "provider.not_found",
		INVALID_TYPE: "provider.invalid_type",
		MISSING_CLIENT_ID: "provider.missing_client_id",
		MISSING_URL: "provider.missing_url",
		INVALID_URL: "provider.invalid_url"
	},
	oauth: {
		MISSING_CODE: "oauth.missing_code",
		MISSING_STATE: "oauth.missing_state",
		INVALID_STATE: "oauth.invalid_state",
		MISSING_REDIRECT_URI: "oauth.missing_redirect_uri",
		INVALID_REDIRECT_URI: "oauth.invalid_redirect_uri",
		CALLBACK_URL_NOT_CONFIGURED: "oauth.callback_url_not_configured"
	},
	ldap: {
		MISSING_HOST: "ldap.missing_host",
		MISSING_BASE_DN: "ldap.missing_base_dn",
		INVALID_PORT: "ldap.invalid_port",
		CONNECTION_FAILED: "ldap.connection_failed",
		BIND_FAILED: "ldap.bind_failed",
		ERROR: "ldap.error",
		RUNTIME_ERROR: "ldap.runtime_error"
	},
	syncplay: {
		CREATE_FAILED: "syncplay.create_failed",
		JOIN_FAILED: "syncplay.join_failed",
		LEAVE_FAILED: "syncplay.leave_failed",
		GROUP_LIMIT_REACHED: "syncplay.group_limit_reached",
		GROUP_NOT_FOUND: "syncplay.group_not_found",
		INVALID_PASSWORD: "syncplay.invalid_password",
		GROUP_FULL: "syncplay.group_full",
		QUEUE_LIMIT_EXCEEDED: "syncplay.queue_limit_exceeded"
	},
	legacy: {
		UNKNOWN_MESSAGE: "UNKNOWN_MESSAGE",
		HANDLER_ERROR: "HANDLER_ERROR",
		NOT_AUTHENTICATED: "NOT_AUTHENTICATED",
		NOT_IN_GROUP: "NOT_IN_GROUP",
		NOT_HOST: "NOT_HOST",
		INVALID_NEW_HOST: "INVALID_NEW_HOST",
		MEMBER_NOT_FOUND: "MEMBER_NOT_FOUND",
		SAME_HOST: "SAME_HOST",
		CREATE_FAILED: "CREATE_FAILED",
		JOIN_FAILED: "JOIN_FAILED",
		LEAVE_FAILED: "LEAVE_FAILED",
		PROTOCOL_VERSION_MISMATCH: "PROTOCOL_VERSION_MISMATCH"
	}
}, rr = u, d = /* @__PURE__ */ "auth.hub.claim.server.proxy.quota.stream.access.gateway.relay.mcp.mcp_token.alexa.tls.csrf.user.plugin.library.metadata.poster.profile.dlna.casting.quickconnect.common.federation.share.invite.request.admin.updates.identity.provider.oauth.ldap.syncplay.legacy".split("."), ir = Object.values(u.auth), ar = Object.values(u.hub), or = Object.values(u.claim), f = Object.values(u.server), p = Object.values(u.proxy), m = Object.values(u.quota), h = Object.values(u.stream), g = Object.values(u.access), _ = Object.values(u.gateway), v = Object.values(u.relay), y = Object.values(u.mcp), b = Object.values(u.mcp_token), x = Object.values(u.alexa), S = Object.values(u.tls), C = Object.values(u.csrf), w = Object.values(u.user), T = Object.values(u.plugin), E = Object.values(u.library), D = Object.values(u.metadata), O = Object.values(u.poster), k = Object.values(u.profile), A = Object.values(u.dlna), j = Object.values(u.casting), M = Object.values(u.quickconnect), N = Object.values(u.common), P = Object.values(u.federation), F = Object.values(u.share), sr = Object.values(u.invite), I = Object.values(u.request), L = Object.values(u.admin), R = Object.values(u.updates), z = Object.values(u.identity), B = Object.values(u.provider), V = Object.values(u.oauth), H = Object.values(u.ldap), U = Object.values(u.syncplay), W = Object.values(u.legacy), cr = {
	auth: ir,
	hub: ar,
	claim: or,
	server: f,
	proxy: p,
	quota: m,
	stream: h,
	access: g,
	gateway: _,
	relay: v,
	mcp: y,
	mcp_token: b,
	alexa: x,
	tls: S,
	csrf: C,
	user: w,
	plugin: T,
	library: E,
	metadata: D,
	poster: O,
	profile: k,
	dlna: A,
	casting: j,
	quickconnect: M,
	common: N,
	federation: P,
	share: F,
	invite: sr,
	request: I,
	admin: L,
	updates: R,
	identity: z,
	provider: B,
	oauth: V,
	ldap: H,
	syncplay: U,
	legacy: W
}, G = d.flatMap((e) => cr[e]), lr = new Set(G), ur = (e) => typeof e == "string" && lr.has(e), dr = [...W, ...U], ei = {
	"syncplay.create_failed": "CREATE_FAILED",
	"syncplay.group_limit_reached": "CREATE_FAILED",
	"syncplay.join_failed": "JOIN_FAILED",
	"syncplay.group_not_found": "JOIN_FAILED",
	"syncplay.invalid_password": "JOIN_FAILED",
	"syncplay.group_full": "JOIN_FAILED",
	"syncplay.leave_failed": "LEAVE_FAILED"
}, K = "X-Phlix-Device-ID", q = "X-Phlix-Device-Name", J = "X-Phlix-Device-Type", Y = "X-Phlix-Session-ID";
function ti(e) {
	let t = {
		[K]: e.deviceId,
		[q]: e.deviceName,
		[J]: e.deviceType
	};
	return e.sessionId !== void 0 && e.sessionId !== "" && (t[Y] = e.sessionId), e.token !== void 0 && e.token !== "" && (t.Authorization = `Bearer ${e.token}`), t;
}
// src/ticks.ts
var X = 1e7, Z = 6e8, Q = 36e9;
function ni(e) {
	return e / X;
}
function ri(e) {
	return Math.floor(e * X);
}
function ii(e) {
	return Math.floor(e / Z);
}
function ai(e) {
	let t = Math.floor(ni(Number.isFinite(e) && e > 0 ? e : 0)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = Math.floor(t % 60);
	return n > 0 ? `${n}:${r.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}` : `${r}:${i.toString().padStart(2, "0")}`;
}
function oi(e) {
	let t = ii(Number.isFinite(e) && e > 0 ? e : 0);
	return t < 60 ? `${t} min` : `${Math.floor(t / 60)}h ${t % 60}m`;
}
function si(e) {
	if (!e || !Number.isFinite(e) || e < 0) return "";
	let t = Math.floor(e / Q), n = Math.floor(e % Q / Z);
	return t > 0 ? `${t}h ${n}m` : `${n}m`;
}
// src/Rating.ts
function ci(e) {
	var t;
	if (typeof e.rating_score == "number") return e.rating_score;
	let n = (t = e.metadata_json) == null ? void 0 : t.rating;
	return typeof n == "number" ? n : null;
}
// src/Chapter.ts
var li = [
	"index",
	"title",
	"startSeconds",
	"endSeconds"
], ui = [
	"spritePath",
	"timelinePath",
	"cellWidth",
	"cellHeight",
	"columns",
	"rows"
], di = ["autoSkip", "showButtons"], ea = [
	"mediaItemId",
	"markers",
	"trickplay"
], ta = [
	"index",
	"title",
	"startSeconds",
	"endSeconds",
	"imageUrl"
], na = [
	"spritePath",
	"timelinePath",
	"cellWidth",
	"cellHeight",
	"columns",
	"rows"
], ra = [
	"markers",
	"introMarker",
	"outroMarker",
	"skipButtonSpec"
], ia = {
	marker: !0,
	sprite: !0,
	skipConfig: !0,
	track: !0,
	info: !0,
	trickplayInfo: !0,
	timeline: !0
}, aa = [
	"intro",
	"outro",
	"credits",
	"ad"
], oa = [
	"id",
	"type",
	"startMs",
	"endMs",
	"label"
], sa = [
	"skipIntroMs",
	"skipOutroMs",
	"playbackSpeed",
	"audioTrackId",
	"subtitleTrackId"
], ca = {
	marker: !0,
	prefs: !0,
	vocabulary: !0
};
// src/Audio.ts
function la(e, t) {
	if (!e.length || !t.length) return 0;
	for (let n of t) {
		let t = n.toLowerCase().split("-")[0], r = e.findIndex((e) => {
			var n;
			return ((n = e.language) == null ? void 0 : n.toLowerCase().split("-")[0]) === t;
		});
		if (r !== -1) return r;
	}
	return 0;
}
// src/SimilarItem.ts
var ua = [
	"id",
	"title",
	"posterUrl",
	"year",
	"score",
	"reason"
], da = { item: !0 }, eo = [
	"id",
	"title",
	"posterUrl",
	"year",
	"score",
	"reason",
	"computedAt"
], to = ["recommendations"], no = {
	item: !0,
	list: !0
}, ro = [
	"id",
	"name",
	"overview",
	"posterUrl",
	"backdropUrl",
	"items"
], io = [
	"id",
	"title",
	"posterUrl",
	"year",
	"mediaType",
	"order"
], ao = {
	boxSet: !0,
	member: !0
}, oo = [
	"id",
	"name",
	"is_host",
	"joined_at"
], so = [
	"media_id",
	"media_info",
	"added_at",
	"added_by"
], co = [
	"group_id",
	"group_name",
	"member_count",
	"members",
	"host_id",
	"current_media_id",
	"current_media_duration",
	"playback_position",
	"playback_state",
	"queue",
	"created_at",
	"last_activity_at"
], lo = [
	"id",
	"name",
	"member_count",
	"has_password",
	"current_media",
	"is_playing"
], uo = ["groups"], es = ["success", "group"], ts = ["group"], ns = ["success", "group"], rs = ["success", "message"], is = ["error"], as = {
	member: !0,
	queueItem: !0,
	group: !0,
	groupListItem: !0,
	listGroupsResponse: !0,
	createGroupResponse: !0,
	getGroupResponse: !0,
	joinGroupResponse: !0,
	leaveGroupResponse: !0,
	errorResponse: !0
}, os = [
	"profile_id",
	"max_concurrent_streams",
	"max_total_bandwidth_kbps"
], ss = [
	"id",
	"profile_id",
	"device_id",
	"session_id",
	"started_at",
	"last_heartbeat_at",
	"stream_type"
], cs = {
	profileStreamLimit: !0,
	activeStream: !0
}, ls = [
	["DELETE", "/api/v1/admin/backup/{id}"],
	["DELETE", "/api/v1/admin/livetv/recordings/{id}"],
	["DELETE", "/api/v1/admin/livetv/series-rules/{id}"],
	["DELETE", "/api/v1/admin/livetv/tuners/{id}"],
	["DELETE", "/api/v1/admin/plugins/catalog/sources"],
	["DELETE", "/api/v1/admin/plugins/{name}"],
	["DELETE", "/api/v1/admin/profiles/{id}"],
	["DELETE", "/api/v1/admin/profiles/{id}/pin"],
	["DELETE", "/api/v1/admin/profiles/{profileId}/schedules/{scheduleId}"],
	["DELETE", "/api/v1/admin/profiles/{profileId}/tags/{tagId}"],
	["DELETE", "/api/v1/admin/users/{id}"],
	["DELETE", "/api/v1/admin/webhooks/subscriptions/{id}"],
	["DELETE", "/api/v1/admin/webhooks/{id}"],
	["DELETE", "/api/v1/auth/sessions/{id}"],
	["DELETE", "/api/v1/collections/{id}"],
	["DELETE", "/api/v1/collections/{id}/items/{mediaItemId}"],
	["DELETE", "/api/v1/libraries/{id}"],
	["DELETE", "/api/v1/libraries/{id}/theme-media"],
	["DELETE", "/api/v1/me/recommendations/{mediaItemId}"],
	["DELETE", "/api/v1/me/webauthn/credentials/{id}"],
	["DELETE", "/api/v1/media/{id}"],
	["DELETE", "/api/v1/media/{id}/favorite"],
	["DELETE", "/api/v1/media/{id}/markers/{markerId}"],
	["DELETE", "/api/v1/media/{id}/rating"],
	["DELETE", "/api/v1/profiles/{profileId}"],
	["DELETE", "/api/v1/profiles/{profileId}/pin"],
	["DELETE", "/api/v1/profiles/{profileId}/schedules/{scheduleId}"],
	["DELETE", "/api/v1/profiles/{profileId}/tags/{tagId}"],
	["DELETE", "/api/v1/sessions/{id}"],
	["DELETE", "/api/v1/users/me/avatar"],
	["DELETE", "/api/v1/users/me/history"],
	["DELETE", "/api/v1/users/me/history/{mediaItemId}"],
	["DELETE", "/auth/identities/{id}"],
	["GET", "/.well-known/jwks.json"],
	["GET", "/admin/health/jobs"],
	["GET", "/api/v1"],
	["GET", "/api/v1/admin/auth-providers"],
	["GET", "/api/v1/admin/auth-providers/github/config"],
	["GET", "/api/v1/admin/auth-providers/github/schema"],
	["GET", "/api/v1/admin/auth-providers/ldap/config"],
	["GET", "/api/v1/admin/auth-providers/ldap/schema"],
	["GET", "/api/v1/admin/auth-providers/oidc/config"],
	["GET", "/api/v1/admin/auth-providers/oidc/schema"],
	["GET", "/api/v1/admin/auth-providers/{name}/config-schema"],
	["GET", "/api/v1/admin/backup/list"],
	["GET", "/api/v1/admin/backup/schedule"],
	["GET", "/api/v1/admin/dashboard/activity"],
	["GET", "/api/v1/admin/dashboard/now-playing"],
	["GET", "/api/v1/admin/dashboard/storage"],
	["GET", "/api/v1/admin/dashboard/top-media"],
	["GET", "/api/v1/admin/dashboard/top-users"],
	["GET", "/api/v1/admin/dlna/status"],
	["GET", "/api/v1/admin/fs/browse"],
	["GET", "/api/v1/admin/libraries/{id}/duplicates"],
	["GET", "/api/v1/admin/livetv/channels"],
	["GET", "/api/v1/admin/livetv/channels/{id}"],
	["GET", "/api/v1/admin/livetv/channels/{id}/stream"],
	["GET", "/api/v1/admin/livetv/guide"],
	["GET", "/api/v1/admin/livetv/guide/programs/{id}"],
	["GET", "/api/v1/admin/livetv/recordings"],
	["GET", "/api/v1/admin/livetv/recordings/series/{seriesId}"],
	["GET", "/api/v1/admin/livetv/recordings/upcoming"],
	["GET", "/api/v1/admin/livetv/recordings/{id}"],
	["GET", "/api/v1/admin/livetv/series-rules"],
	["GET", "/api/v1/admin/livetv/series-rules/{id}"],
	["GET", "/api/v1/admin/livetv/tuners"],
	["GET", "/api/v1/admin/livetv/tuners/scan"],
	["GET", "/api/v1/admin/livetv/tuners/{id}"],
	["GET", "/api/v1/admin/logs"],
	["GET", "/api/v1/admin/logs/tail"],
	["GET", "/api/v1/admin/logs/tail-all"],
	["GET", "/api/v1/admin/maintenance/jobs"],
	["GET", "/api/v1/admin/maintenance/jobs/{id}"],
	["GET", "/api/v1/admin/maintenance/tasks"],
	["GET", "/api/v1/admin/metadata/sources"],
	["GET", "/api/v1/admin/metrics/connections"],
	["GET", "/api/v1/admin/metrics/history"],
	["GET", "/api/v1/admin/metrics/routes"],
	["GET", "/api/v1/admin/metrics/snapshot"],
	["GET", "/api/v1/admin/plugins"],
	["GET", "/api/v1/admin/plugins/auto-update"],
	["GET", "/api/v1/admin/plugins/catalog"],
	["GET", "/api/v1/admin/plugins/catalog/channel"],
	["GET", "/api/v1/admin/plugins/jobs/{id}"],
	["GET", "/api/v1/admin/plugins/updates"],
	["GET", "/api/v1/admin/plugins/{name}"],
	["GET", "/api/v1/admin/profiles/{id}"],
	["GET", "/api/v1/admin/profiles/{profileId}/active-streams"],
	["GET", "/api/v1/admin/profiles/{profileId}/schedules"],
	["GET", "/api/v1/admin/profiles/{profileId}/schedules/{scheduleId}"],
	["GET", "/api/v1/admin/profiles/{profileId}/stream-limits"],
	["GET", "/api/v1/admin/profiles/{profileId}/tags"],
	["GET", "/api/v1/admin/remote/hub/status"],
	["GET", "/api/v1/admin/remote/portforward/candidates"],
	["GET", "/api/v1/admin/remote/portforward/status"],
	["GET", "/api/v1/admin/remote/relay/status"],
	["GET", "/api/v1/admin/remote/subdomain/status"],
	["GET", "/api/v1/admin/services/lastfm/status"],
	["GET", "/api/v1/admin/services/trakt/status"],
	["GET", "/api/v1/admin/settings"],
	["GET", "/api/v1/admin/stats/playback"],
	["GET", "/api/v1/admin/stats/storage"],
	["GET", "/api/v1/admin/stats/top-media"],
	["GET", "/api/v1/admin/stats/top-users"],
	["GET", "/api/v1/admin/sync/status"],
	["GET", "/api/v1/admin/telemetry/clients"],
	["GET", "/api/v1/admin/transcoding/accelerators"],
	["GET", "/api/v1/admin/transcoding/tone-mapping"],
	["GET", "/api/v1/admin/updates/status"],
	["GET", "/api/v1/admin/users"],
	["GET", "/api/v1/admin/users/{id}"],
	["GET", "/api/v1/admin/users/{userId}/profiles"],
	["GET", "/api/v1/admin/watch-history"],
	["GET", "/api/v1/admin/webhooks"],
	["GET", "/api/v1/admin/webhooks/deliveries"],
	["GET", "/api/v1/admin/webhooks/subscriptions"],
	["GET", "/api/v1/airplay/devices"],
	["GET", "/api/v1/airplay/devices/{id}/status"],
	["GET", "/api/v1/audiobooks"],
	["GET", "/api/v1/audiobooks/{id}"],
	["GET", "/api/v1/audiobooks/{id}/chapters"],
	["GET", "/api/v1/audiobooks/{id}/progress"],
	["GET", "/api/v1/audiobooks/{id}/read"],
	["GET", "/api/v1/audiobooks/{id}/stream"],
	["GET", "/api/v1/auth/me"],
	["GET", "/api/v1/auth/quick-connect/{code}/status"],
	["GET", "/api/v1/auth/sessions"],
	["GET", "/api/v1/books"],
	["GET", "/api/v1/books/{id}"],
	["GET", "/api/v1/books/{id}/cover"],
	["GET", "/api/v1/books/{id}/download"],
	["GET", "/api/v1/books/{id}/progress"],
	["GET", "/api/v1/books/{id}/read"],
	["GET", "/api/v1/cast/devices"],
	["GET", "/api/v1/cast/devices/{id}/status"],
	["GET", "/api/v1/collections"],
	["GET", "/api/v1/collections/{id}"],
	["GET", "/api/v1/dlna/renderers"],
	["GET", "/api/v1/dlna/renderers/{id}/status"],
	["GET", "/api/v1/health/network"],
	["GET", "/api/v1/health/relay"],
	["GET", "/api/v1/libraries"],
	["GET", "/api/v1/libraries/{id}"],
	["GET", "/api/v1/libraries/{id}/items"],
	["GET", "/api/v1/libraries/{id}/scan-history"],
	["GET", "/api/v1/libraries/{id}/scan-status"],
	["GET", "/api/v1/libraries/{id}/theme-media"],
	["GET", "/api/v1/libraries/{libraryId}/collections"],
	["GET", "/api/v1/livetv/channels"],
	["GET", "/api/v1/livetv/channels/{id}"],
	["GET", "/api/v1/livetv/guide"],
	["GET", "/api/v1/livetv/guide/programs/{id}"],
	["GET", "/api/v1/livetv/recordings"],
	["GET", "/api/v1/livetv/recordings/{id}"],
	["GET", "/api/v1/livetv/recordings/{id}/play"],
	["GET", "/api/v1/livetv/series-rules"],
	["GET", "/api/v1/livetv/series-rules/{id}"],
	["GET", "/api/v1/me/continue-watching"],
	["GET", "/api/v1/me/history"],
	["GET", "/api/v1/me/playback/preferences"],
	["GET", "/api/v1/me/recommendations"],
	["GET", "/api/v1/me/sessions"],
	["GET", "/api/v1/me/webauthn/credentials"],
	["GET", "/api/v1/media"],
	["GET", "/api/v1/media/facets"],
	["GET", "/api/v1/media/index"],
	["GET", "/api/v1/media/letter-index"],
	["GET", "/api/v1/media/most-watched"],
	["GET", "/api/v1/media/search"],
	["GET", "/api/v1/media/search/by-marker"],
	["GET", "/api/v1/media/{id}"],
	["GET", "/api/v1/media/{id}/chapters"],
	["GET", "/api/v1/media/{id}/chapters/{index}/thumbnail"],
	["GET", "/api/v1/media/{id}/collection"],
	["GET", "/api/v1/media/{id}/download"],
	["GET", "/api/v1/media/{id}/extras"],
	["GET", "/api/v1/media/{id}/extras/other"],
	["GET", "/api/v1/media/{id}/markers"],
	["GET", "/api/v1/media/{id}/markers/intro"],
	["GET", "/api/v1/media/{id}/markers/outro"],
	["GET", "/api/v1/media/{id}/markers/search"],
	["GET", "/api/v1/media/{id}/match/search"],
	["GET", "/api/v1/media/{id}/missing-episodes"],
	["GET", "/api/v1/media/{id}/playback"],
	["GET", "/api/v1/media/{id}/playback-info"],
	["GET", "/api/v1/media/{id}/posters"],
	["GET", "/api/v1/media/{id}/ratings"],
	["GET", "/api/v1/media/{id}/similar"],
	["GET", "/api/v1/media/{id}/subtitles"],
	["GET", "/api/v1/media/{id}/subtitles/external/{streamId}"],
	["GET", "/api/v1/media/{id}/subtitles/search"],
	["GET", "/api/v1/media/{id}/subtitles/{index}"],
	["GET", "/api/v1/media/{id}/trailers"],
	["GET", "/api/v1/media/{id}/trickplay"],
	["GET", "/api/v1/music/album"],
	["GET", "/api/v1/music/albums"],
	["GET", "/api/v1/music/albums/{mbid}"],
	["GET", "/api/v1/music/artist"],
	["GET", "/api/v1/music/artists"],
	["GET", "/api/v1/music/artists/{mbid}"],
	["GET", "/api/v1/music/now-playing"],
	["GET", "/api/v1/music/tracks"],
	["GET", "/api/v1/music/tracks/{id}"],
	["GET", "/api/v1/music/{id}/lyrics"],
	["GET", "/api/v1/oauth/lastfm"],
	["GET", "/api/v1/oauth/lastfm/callback"],
	["GET", "/api/v1/oauth/trakt"],
	["GET", "/api/v1/oauth/trakt/callback"],
	["GET", "/api/v1/people"],
	["GET", "/api/v1/people/{id}/items"],
	["GET", "/api/v1/people/{personId}/photo"],
	["GET", "/api/v1/photo/albums"],
	["GET", "/api/v1/photo/albums/{id}"],
	["GET", "/api/v1/photo/photos"],
	["GET", "/api/v1/photo/photos/{id}"],
	["GET", "/api/v1/photo/photos/{id}/full"],
	["GET", "/api/v1/photo/photos/{id}/thumbnail"],
	["GET", "/api/v1/photo/slideshow"],
	["GET", "/api/v1/profiles"],
	["GET", "/api/v1/profiles/{profileId}"],
	["GET", "/api/v1/profiles/{profileId}/active-streams"],
	["GET", "/api/v1/profiles/{profileId}/schedules"],
	["GET", "/api/v1/profiles/{profileId}/schedules/{scheduleId}"],
	["GET", "/api/v1/profiles/{profileId}/stream-limits"],
	["GET", "/api/v1/profiles/{profileId}/tags"],
	["GET", "/api/v1/roku/devices"],
	["GET", "/api/v1/roku/devices/{id}/status"],
	["GET", "/api/v1/servers"],
	["GET", "/api/v1/servers/{id}"],
	["GET", "/api/v1/sessions/{id}/progress"],
	["GET", "/api/v1/shows/{id}/markers/bulk"],
	["GET", "/api/v1/syncplay/groups"],
	["GET", "/api/v1/syncplay/groups/{id}"],
	["GET", "/api/v1/themes"],
	["GET", "/api/v1/themes/{id}"],
	["GET", "/api/v1/transcode/{jobId}/status"],
	["GET", "/api/v1/users/me/continue-watching"],
	["GET", "/api/v1/users/me/favorites"],
	["GET", "/api/v1/users/me/history"],
	["GET", "/api/v1/users/me/next-up"],
	["GET", "/api/v1/users/me/recently-watched"],
	["GET", "/api/v1/users/me/settings"],
	["GET", "/auth/github/authorize"],
	["GET", "/auth/github/callback"],
	["GET", "/auth/identities"],
	["GET", "/auth/identities/link/github"],
	["GET", "/auth/identities/link/oidc"],
	["GET", "/auth/logout"],
	["GET", "/auth/oidc/authorize"],
	["GET", "/auth/oidc/callback"],
	["GET", "/dash/{job_id}/manifest"],
	["GET", "/dash/{job_id}/{file}"],
	["GET", "/health"],
	["GET", "/hls/{job_id}/playlist"],
	["GET", "/hls/{job_id}/{file}"],
	["GET", "/livetv/recording/{id}/stream"],
	["GET", "/livetv/timeshift/{sessionId}/stream"],
	["GET", "/livetv/timeshift/{sessionId}/{segment}"],
	["GET", "/opds/v1.2"],
	["GET", "/opds/v1.2/books/{id}/cover"],
	["GET", "/opds/v1.2/books/{id}/download"],
	["GET", "/opds/v1.2/libraries"],
	["GET", "/opds/v1.2/libraries/{id}"],
	["GET", "/readiness"],
	["GET", "/stream/theme-media/item/{mediaItemId}"],
	["GET", "/stream/theme-media/{libraryId}/audio"],
	["GET", "/stream/theme-media/{libraryId}/video"],
	["GET", "/system/info"],
	["GET", "/trickplay/{jobId}/sprite.jpg"],
	["GET", "/trickplay/{jobId}/thumbs.bif"],
	["GET", "/trickplay/{jobId}/timeline.json"],
	["PATCH", "/api/v1/media/{id}/metadata"],
	["POST", "/api/v1/admin/auth-providers/github/config"],
	["POST", "/api/v1/admin/auth-providers/ldap/config"],
	["POST", "/api/v1/admin/auth-providers/ldap/test"],
	["POST", "/api/v1/admin/auth-providers/oidc/config"],
	["POST", "/api/v1/admin/auth-providers/{name}/disable"],
	["POST", "/api/v1/admin/auth-providers/{name}/enable"],
	["POST", "/api/v1/admin/backup/create"],
	["POST", "/api/v1/admin/backup/{id}/restore"],
	["POST", "/api/v1/admin/backup/{id}/upload-s3"],
	["POST", "/api/v1/admin/dlna/start"],
	["POST", "/api/v1/admin/dlna/stop"],
	["POST", "/api/v1/admin/livetv/guide/refresh"],
	["POST", "/api/v1/admin/livetv/recordings"],
	["POST", "/api/v1/admin/livetv/series-rules"],
	["POST", "/api/v1/admin/maintenance/cleanup-orphaned-stats"],
	["POST", "/api/v1/admin/maintenance/dedupe-paths"],
	["POST", "/api/v1/admin/maintenance/reap-scan-jobs"],
	["POST", "/api/v1/admin/maintenance/reap-transcode-jobs"],
	["POST", "/api/v1/admin/maintenance/storage-snapshot"],
	["POST", "/api/v1/admin/media/merge"],
	["POST", "/api/v1/admin/plugins/catalog/sources"],
	["POST", "/api/v1/admin/plugins/install"],
	["POST", "/api/v1/admin/plugins/updates/apply"],
	["POST", "/api/v1/admin/plugins/{name}/disable"],
	["POST", "/api/v1/admin/plugins/{name}/enable"],
	["POST", "/api/v1/admin/plugins/{name}/test"],
	["POST", "/api/v1/admin/plugins/{name}/update"],
	["POST", "/api/v1/admin/profiles/{id}/pin"],
	["POST", "/api/v1/admin/profiles/{profileId}/schedules"],
	["POST", "/api/v1/admin/profiles/{profileId}/tags"],
	["POST", "/api/v1/admin/remote/hub/complete"],
	["POST", "/api/v1/admin/remote/hub/heartbeat"],
	["POST", "/api/v1/admin/remote/hub/pair"],
	["POST", "/api/v1/admin/remote/hub/poll"],
	["POST", "/api/v1/admin/remote/hub/unenroll"],
	["POST", "/api/v1/admin/remote/portforward/disable"],
	["POST", "/api/v1/admin/remote/portforward/enable"],
	["POST", "/api/v1/admin/remote/relay/disable"],
	["POST", "/api/v1/admin/remote/relay/enable"],
	["POST", "/api/v1/admin/remote/relay/ping"],
	["POST", "/api/v1/admin/remote/subdomain/claim"],
	["POST", "/api/v1/admin/remote/subdomain/release"],
	["POST", "/api/v1/admin/restart"],
	["POST", "/api/v1/admin/services/lastfm/disconnect"],
	["POST", "/api/v1/admin/services/trakt/disconnect"],
	["POST", "/api/v1/admin/sync/trash-guides"],
	["POST", "/api/v1/admin/updates/check"],
	["POST", "/api/v1/admin/users"],
	["POST", "/api/v1/admin/users/{id}/approve"],
	["POST", "/api/v1/admin/users/{id}/disable"],
	["POST", "/api/v1/admin/users/{id}/reject"],
	["POST", "/api/v1/admin/users/{id}/reset-password"],
	["POST", "/api/v1/admin/users/{id}/set-admin"],
	["POST", "/api/v1/admin/users/{userId}/profiles"],
	["POST", "/api/v1/admin/webhooks"],
	["POST", "/api/v1/admin/webhooks/subscriptions"],
	["POST", "/api/v1/admin/webhooks/{id}/test"],
	["POST", "/api/v1/airplay/devices/{id}/pause"],
	["POST", "/api/v1/airplay/devices/{id}/resume"],
	["POST", "/api/v1/airplay/devices/{id}/stop"],
	["POST", "/api/v1/airplay/devices/{id}/stream"],
	["POST", "/api/v1/audiobooks/{id}/progress"],
	["POST", "/api/v1/auth/hub-token"],
	["POST", "/api/v1/auth/login"],
	["POST", "/api/v1/auth/logout"],
	["POST", "/api/v1/auth/me/password"],
	["POST", "/api/v1/auth/quick-connect/initiate"],
	["POST", "/api/v1/auth/quick-connect/{code}/approve"],
	["POST", "/api/v1/auth/quick-connect/{code}/token"],
	["POST", "/api/v1/auth/refresh"],
	["POST", "/api/v1/auth/register"],
	["POST", "/api/v1/auth/reset-password"],
	["POST", "/api/v1/auth/webauthn/login/options"],
	["POST", "/api/v1/auth/webauthn/login/verify"],
	["POST", "/api/v1/auth/webauthn/register/options"],
	["POST", "/api/v1/auth/webauthn/register/verify"],
	["POST", "/api/v1/books/{id}/progress"],
	["POST", "/api/v1/cast/devices/{id}/cast"],
	["POST", "/api/v1/cast/devices/{id}/pause"],
	["POST", "/api/v1/cast/devices/{id}/play"],
	["POST", "/api/v1/cast/devices/{id}/seek"],
	["POST", "/api/v1/cast/devices/{id}/stop"],
	["POST", "/api/v1/collections"],
	["POST", "/api/v1/collections/{id}/bulk-add"],
	["POST", "/api/v1/collections/{id}/items/{mediaItemId}"],
	["POST", "/api/v1/collections/{id}/refresh"],
	["POST", "/api/v1/dlna/renderers/{id}/pause"],
	["POST", "/api/v1/dlna/renderers/{id}/play"],
	["POST", "/api/v1/dlna/renderers/{id}/seek"],
	["POST", "/api/v1/dlna/renderers/{id}/stop"],
	["POST", "/api/v1/libraries"],
	["POST", "/api/v1/libraries/{id}/clear-artwork"],
	["POST", "/api/v1/libraries/{id}/clear-metadata"],
	["POST", "/api/v1/libraries/{id}/delete-all"],
	["POST", "/api/v1/libraries/{id}/match-metadata"],
	["POST", "/api/v1/libraries/{id}/prune"],
	["POST", "/api/v1/libraries/{id}/refresh-metadata"],
	["POST", "/api/v1/libraries/{id}/regenerate-assets"],
	["POST", "/api/v1/libraries/{id}/rescan"],
	["POST", "/api/v1/libraries/{id}/scan"],
	["POST", "/api/v1/libraries/{id}/theme-media/scan"],
	["POST", "/api/v1/media/{id}/favorite"],
	["POST", "/api/v1/media/{id}/markers"],
	["POST", "/api/v1/media/{id}/match/apply"],
	["POST", "/api/v1/media/{id}/ratings"],
	["POST", "/api/v1/media/{id}/subtitles/download"],
	["POST", "/api/v1/media/{id}/transcode"],
	["POST", "/api/v1/media/{id}/unwatched"],
	["POST", "/api/v1/media/{id}/watched"],
	["POST", "/api/v1/music/scan"],
	["POST", "/api/v1/playlists"],
	["POST", "/api/v1/playlists/import"],
	["POST", "/api/v1/playlists/{id}/export"],
	["POST", "/api/v1/profiles"],
	["POST", "/api/v1/profiles/{profileId}/avatar"],
	["POST", "/api/v1/profiles/{profileId}/pin"],
	["POST", "/api/v1/profiles/{profileId}/pin/verify"],
	["POST", "/api/v1/profiles/{profileId}/schedules"],
	["POST", "/api/v1/profiles/{profileId}/switch"],
	["POST", "/api/v1/profiles/{profileId}/tags"],
	["POST", "/api/v1/roku/devices/{id}/key/{keyName}"],
	["POST", "/api/v1/roku/devices/{id}/launch/{channelId}"],
	["POST", "/api/v1/roku/devices/{id}/send"],
	["POST", "/api/v1/sessions"],
	["POST", "/api/v1/sessions/{id}/complete"],
	["POST", "/api/v1/sessions/{id}/progress"],
	["POST", "/api/v1/shuffle"],
	["POST", "/api/v1/syncplay/groups"],
	["POST", "/api/v1/syncplay/groups/{id}/join"],
	["POST", "/api/v1/syncplay/groups/{id}/leave"],
	["POST", "/api/v1/telemetry/heartbeat"],
	["POST", "/api/v1/users/me/avatar"],
	["POST", "/auth/identities/link/hub"],
	["POST", "/auth/identities/link/ldap"],
	["POST", "/auth/login"],
	["POST", "/auth/logout"],
	["POST", "/auth/refresh"],
	["POST", "/auth/register"],
	["PUT", "/api/v1/admin/backup/schedule"],
	["PUT", "/api/v1/admin/livetv/channels/{id}"],
	["PUT", "/api/v1/admin/livetv/series-rules/{id}"],
	["PUT", "/api/v1/admin/livetv/tuners/{id}"],
	["PUT", "/api/v1/admin/plugins/auto-update"],
	["PUT", "/api/v1/admin/plugins/catalog/channel"],
	["PUT", "/api/v1/admin/plugins/{name}/settings"],
	["PUT", "/api/v1/admin/profiles/{id}"],
	["PUT", "/api/v1/admin/profiles/{profileId}/schedules/{scheduleId}"],
	["PUT", "/api/v1/admin/profiles/{profileId}/stream-limits"],
	["PUT", "/api/v1/admin/settings"],
	["PUT", "/api/v1/admin/sync/enable"],
	["PUT", "/api/v1/admin/transcoding/tone-mapping"],
	["PUT", "/api/v1/admin/updates/settings"],
	["PUT", "/api/v1/admin/users/{id}"],
	["PUT", "/api/v1/admin/webhooks/{id}"],
	["PUT", "/api/v1/collections/{id}"],
	["PUT", "/api/v1/libraries/{id}"],
	["PUT", "/api/v1/me/playback/preferences"],
	["PUT", "/api/v1/media/{id}/like"],
	["PUT", "/api/v1/media/{id}/poster"],
	["PUT", "/api/v1/media/{id}/rating"],
	["PUT", "/api/v1/profiles/{profileId}"],
	["PUT", "/api/v1/profiles/{profileId}/schedules/{scheduleId}"],
	["PUT", "/api/v1/profiles/{profileId}/stream-limits"],
	["PUT", "/api/v1/users/me/settings"]
], us = {
	serverSha: "7c78e57a4ffe3ac459ad3568df9fd718a20b2aab",
	generatedAt: "2026-12-11T02:44:49Z",
	generator: "scripts/generate-server-route-manifest.mjs",
	sources: [{
		file: "tests/Unit/Server/Core/ApplicationRouterWirePathGuardTest.php",
		count: 395
	}, {
		file: "tests/Unit/Server/WebPortal/WebPortalRouterWirePathGuardTest.php",
		count: 43
	}],
	shared: 2,
	total: 436
}, ds = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
for (let [e, t] of ls) {
	let n = $.get(e);
	n === void 0 ? $.set(e, [t]) : n.push(t);
}
var ec = /* @__PURE__ */ new Map([["HEAD", "GET"]]);
function tc(e, t) {
	var n;
	let r = $.get((n = ec.get(e)) == null ? e : n);
	return r !== void 0 && r.some((e) => {
		var n;
		return ((n = ds.get(e)) === void 0 && (n = RegExp(`^${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{[^}]*\\\}/g, "[^/]+")}$`), ds.set(e, n)), n).test(t);
	});
}
export { g as ACCESS_ERROR_CODES, ss as ACTIVE_STREAM_KEYS, L as ADMIN_ERROR_CODES, x as ALEXA_ERROR_CODES, rt as AUDIO_TRACK_KEYS, ir as AUTH_ERROR_CODES, ue as AUTO_QUALITY, j as CASTING_ERROR_CODES, ta as CHAPTER_INFO_KEYS, ia as CHAPTER_KEY_TIES, li as CHAPTER_MARKER_KEYS, ea as CHAPTER_TRACK_KEYS, or as CLAIM_ERROR_CODES, ln as CLAIM_REQUEST_KEYS, un as CLAIM_RESPONSE_KEYS, ro as COLLECTION_BOX_SET_KEYS, ao as COLLECTION_KEY_TIES, io as COLLECTION_MEMBER_KEYS, N as COMMON_ERROR_CODES, en as COOKIE_MODE, ct as CROSSFADE_KEYS, C as CSRF_ERROR_CODES, A as DLNA_ERROR_CODES, rr as ERROR_CODE, G as ERROR_CODES, d as ERROR_DOMAINS, er as EVENT, P as FEDERATION_ERROR_CODES, _ as GATEWAY_ERROR_CODES, on as HEARTBEAT_DTO_KEYS, an as HEARTBEAT_LIBRARY_KEYS, ar as HUB_ERROR_CODES, dn as HUB_KEY_TIES, z as IDENTITY_ERROR_CODES, sr as INVITE_ERROR_CODES, nn as JWT_AUD, tn as JWT_ISS, rn as JWT_TYPE, H as LDAP_ERROR_CODES, W as LEGACY_SYNCPLAY_ERROR_CODES, ae as LIBRARIES_RESPONSE_KEYS, E as LIBRARY_ERROR_CODES, ie as LIBRARY_KEYS, oe as LIBRARY_RESPONSE_KEYS, oa as MARKER_KEYS, ca as MARKER_KEY_TIES, ra as MARKER_TIMELINE_KEYS, aa as MARKER_TYPES, y as MCP_ERROR_CODES, l as MCP_SCOPE, tr as MCP_SCOPES, b as MCP_TOKEN_ERROR_CODES, nr as MCP_TOKEN_PREFIX, ee as MEDIA_FILE_ENTRY_KEYS, se as MEDIA_ITEMS_RESPONSE_KEYS, a as MEDIA_ITEM_DETAIL_ADDITION_KEYS, ne as MEDIA_ITEM_KEYS, ce as MEDIA_ITEM_RESPONSE_KEYS, i as MEDIA_ITEM_SUMMARY_KEYS, te as MEDIA_ITEM_USER_DATA_KEYS, le as MEDIA_KEY_TIES, e as MEDIA_PERSON_KEYS, r as MEDIA_STREAM_KEYS, n as MEDIA_STREAM_TYPES, D as METADATA_ERROR_CODES, V as OAUTH_ERROR_CODES, lt as PLAYBACK_CONSTRAINTS_KEYS, st as PLAYBACK_INFO_CHAPTER_KEYS, ut as PLAYBACK_INFO_KEYS, dt as PLAYBACK_INFO_KEY_TIES, sa as PLAYER_PREFS_KEYS, T as PLUGIN_ERROR_CODES, o as PLUGIN_EVENT, O as POSTER_ERROR_CODES, t as PRODUCTION_COMPANY_KEYS, k as PROFILE_ERROR_CODES, os as PROFILE_STREAM_LIMIT_KEYS, B as PROVIDER_ERROR_CODES, p as PROXY_ERROR_CODES, M as QUICKCONNECT_ERROR_CODES, m as QUOTA_ERROR_CODES, no as RECOMMENDATION_KEY_TIES, to as RECOMMENDATION_LIST_KEYS, v as RELAY_ERROR_CODES, de as RENDITION_KEYS, I as REQUEST_ERROR_CODES, f as SERVER_ERROR_CODES, cn as SERVER_INFO_DTO_KEYS, ls as SERVER_ROUTE_MANIFEST, us as SERVER_ROUTE_MANIFEST_PROVENANCE, sn as SERVER_STATUS, F as SHARE_ERROR_CODES, ua as SIMILAR_ITEM_KEYS, da as SIMILAR_ITEM_KEY_TIES, at as SKIP_BUTTON_SPEC_KEYS, di as SKIP_CONFIG_KEYS, h as STREAM_ERROR_CODES, cs as STREAM_SESSION_KEY_TIES, nt as SUBTITLE_TRACK_KEYS, dr as SYNCPLAY_ERROR_CODES, ei as SYNCPLAY_ERROR_CODE_TWINS, U as SYNCPLAY_TWIN_ERROR_CODES, es as SYNC_PLAY_CREATE_GROUP_RESPONSE_KEYS, is as SYNC_PLAY_ERROR_RESPONSE_KEYS, ts as SYNC_PLAY_GET_GROUP_RESPONSE_KEYS, co as SYNC_PLAY_GROUP_KEYS, lo as SYNC_PLAY_GROUP_LIST_ITEM_KEYS, ns as SYNC_PLAY_JOIN_GROUP_RESPONSE_KEYS, as as SYNC_PLAY_KEY_TIES, rs as SYNC_PLAY_LEAVE_GROUP_RESPONSE_KEYS, uo as SYNC_PLAY_LIST_GROUPS_RESPONSE_KEYS, oo as SYNC_PLAY_MEMBER_KEYS, so as SYNC_PLAY_QUEUE_ITEM_KEYS, Q as TICKS_PER_HOUR, Z as TICKS_PER_MINUTE, X as TICKS_PER_SECOND, ot as TIME_MARKER_KEYS, S as TLS_ERROR_CODES, it as TRACK_KEY_TIES, et as TRANSCODE_JOB_STATUS, na as TRICKPLAY_INFO_KEYS, ui as TRICKPLAY_SPRITE_KEYS, R as UPDATES_ERROR_CODES, re as USER_DATA_KEYS, w as USER_ERROR_CODES, eo as USER_RECOMMENDATION_KEYS, s as WEBHOOK_EVENT, c as WEBHOOK_EVENT_RESERVED, K as X_PHLIX_DEVICE_ID, q as X_PHLIX_DEVICE_NAME, J as X_PHLIX_DEVICE_TYPE, Y as X_PHLIX_SESSION_ID, ti as buildPhlixHeaders, si as formatDuration, oi as formatRuntime, ur as isErrorCode, tc as isServedRoute, la as pickDefaultAudio, tt as pickDefaultRendition, ci as pickDisplayRating, ri as secondsToTicks, ai as ticksToHms, ii as ticksToMinutes, ni as ticksToSeconds };

//# sourceMappingURL=phlix-contracts.js.map