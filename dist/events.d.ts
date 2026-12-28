/**
 * Event payload interfaces + name constants.
 *
 * Two distinct event vocabularies live here, matching `phlix-shared`:
 *
 *  1. PSR-14 plugin events (`Phlix\Shared\Events\**`) — in-process events with
 *     a `phlix.*` "manifest alias". Their payloads are the constructor props of
 *     the PHP event classes (camelCase). Every concrete event also carries a
 *     `timestamp` (UNIX seconds) from `AbstractEvent`.
 *  2. Webhook event types (`phlix-shared/schemas/webhook-events.json`) — the
 *     dotted vocabulary a webhook subscription may select. DISTINCT from the
 *     plugin aliases.
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */
import type { MediaType } from './media.js';
/** Common base every PSR-14 event carries (`AbstractEvent::$timestamp`). */
export interface PhlixEvent {
    /** UNIX seconds at event construction time. */
    timestamp: number;
}
export interface PlaybackStartedEvent extends PhlixEvent {
    sessionId: string;
    userId: string;
    mediaItemId: string;
    deviceId: string;
    /** Initial playback position in 100-ns ticks. */
    positionTicks: number;
}
export interface PlaybackPausedEvent extends PhlixEvent {
    sessionId: string;
    userId: string;
    mediaItemId: string;
    deviceId: string;
    positionTicks: number;
}
export interface PlaybackResumedEvent extends PhlixEvent {
    sessionId: string;
    userId: string;
    mediaItemId: string;
    deviceId: string;
    positionTicks: number;
}
export interface PlaybackStoppedEvent extends PhlixEvent {
    sessionId: string;
    userId: string;
    mediaItemId: string;
    deviceId: string;
    /** Final playback position in 100-ns ticks. */
    finalPositionTicks: number;
    /** True when the item should be treated as fully watched. */
    reachedEnd: boolean;
}
export interface LibraryScanStartedEvent extends PhlixEvent {
    libraryId: string;
    libraryName: string;
    path: string;
}
export interface LibraryScanCompletedEvent extends PhlixEvent {
    libraryId: string;
    itemsAdded: number;
    itemsUpdated: number;
    itemsRemoved: number;
    /** Wall-clock scan duration in milliseconds. */
    durationMs: number;
}
export interface MediaItemAddedEvent extends PhlixEvent {
    mediaItemId: string;
    libraryId: string;
    path: string;
    /**
     * Closed union (S-ctr-003 / contracts-010): the `media_items.type` ENUM the
     * scanner dispatches verbatim. Server evidence: both dispatch sites pass the
     * persisted row's type (`phlix-server/src/Media/Library/MediaScanner.php:3815`,
     * `src/Media/Music/MusicLibraryScanner.php:4001`), and that column's ENUM —
     * `migrations/001_initial_schema.sql:45` widened by `011_music_library.sql:18`
     * and `034_media_items_type_audiobook.sql:41` — is exactly the 13
     * {@link MediaType} members. The PHP docblock's `image` is the scanner-side
     * label that never reaches the wire (see the media.ts landmine / server#527).
     */
    type: MediaType;
}
export interface MediaItemUpdatedEvent extends PhlixEvent {
    mediaItemId: string;
    /** Ordered list of changed column/field names. */
    changedFields: string[];
}
export interface MediaItemRemovedEvent extends PhlixEvent {
    mediaItemId: string;
    libraryId: string;
}
export interface UserCreatedEvent extends PhlixEvent {
    userId: string;
    username: string;
    email: string;
}
export interface UserLoggedInEvent extends PhlixEvent {
    userId: string;
    sessionId: string;
    /** Client IP, "" when unavailable. */
    ipAddress: string;
    /** Raw User-Agent, "" when unavailable. */
    userAgent: string;
}
export interface UserLoggedOutEvent extends PhlixEvent {
    userId: string;
    sessionId: string;
    reason: string;
}
/**
 * PSR-14 plugin event "manifest aliases" — the `phlix.*` names plugins
 * subscribe to. Mirrors the `Manifest alias` of each `Phlix\Shared\Events\**`
 * class.
 */
export declare const PLUGIN_EVENT: {
    readonly PLAYBACK_STARTED: "phlix.playback.started";
    readonly PLAYBACK_PAUSED: "phlix.playback.paused";
    readonly PLAYBACK_RESUMED: "phlix.playback.resumed";
    readonly PLAYBACK_STOPPED: "phlix.playback.stopped";
    readonly LIBRARY_SCAN_STARTED: "phlix.library.scan.started";
    readonly LIBRARY_SCAN_COMPLETED: "phlix.library.scan.completed";
    readonly LIBRARY_ITEM_ADDED: "phlix.library.item.added";
    readonly LIBRARY_ITEM_UPDATED: "phlix.library.item.updated";
    readonly LIBRARY_ITEM_REMOVED: "phlix.library.item.removed";
    readonly USER_CREATED: "phlix.user.created";
    readonly USER_LOGGED_IN: "phlix.user.logged_in";
    readonly USER_LOGGED_OUT: "phlix.user.logged_out";
};
export type PluginEventName = (typeof PLUGIN_EVENT)[keyof typeof PLUGIN_EVENT];
/**
 * Webhook event types a subscription may select. DISTINCT from {@link PLUGIN_EVENT}.
 *
 * Authorities (verified 2026-11-24): the `events[]` of
 * `phlix-shared/schemas/webhook-events.json` (schema 9cc4083e, widened by
 * S-contracts-08 to carry the three account-lifecycle events) and the server's
 * `WebhookEventCatalog`, whose 10 names the schema now mirrors exactly. This
 * object mirrors the schema EXCEPT `MEDIA_ADDED`, which is a legacy alias: the
 * schema does not list `media.added`, and the server normalizes it to
 * `library.updated` via `WebhookEventCatalog::LEGACY_ALIASES`.
 * Prefer `LIBRARY_UPDATED`; removal of `MEDIA_ADDED` is a breaking change
 * reserved for a tag-wave decision — removal target: the `v0.6.0` breaking
 * window (0.x minors may break), no earlier than 2027-03-31. Zero estate
 * importers of the alias as of the 2026-12-27 consumer census; the removal
 * lands with a consumer-target note in that release's CHANGELOG entry per
 * the release law in CONTRIBUTING.md.
 */
export declare const WEBHOOK_EVENT: {
    readonly PLAYBACK_STARTED: "playback.started";
    readonly PLAYBACK_ENDED: "playback.ended";
    readonly LIBRARY_UPDATED: "library.updated";
    readonly DOWNLOAD_COMPLETE: "download.complete";
    readonly RECORDING_STARTED: "recording.started";
    readonly RECORDING_STOPPED: "recording.stopped";
    /** @deprecated Legacy alias of `library.updated` (not in the shared schema). */
    readonly MEDIA_ADDED: "media.added";
    readonly ALERT: "alert";
    readonly USER_LOGIN: "user.login";
    readonly USER_LOGOUT: "user.logout";
    readonly USER_CREATED: "user.created";
};
export type WebhookEventType = (typeof WEBHOOK_EVENT)[keyof typeof WEBHOOK_EVENT];
/**
 * Reserved internal webhook event, fired only by the admin "Test webhook"
 * action; not user-subscribable.
 */
export declare const WEBHOOK_EVENT_RESERVED: {
    readonly TEST: "webhook.test";
};
/**
 * The aggregate constants object spec requires (the single `EVENT` export
 * grouping plugin + webhook vocabularies).
 */
export declare const EVENT: {
    readonly plugin: {
        readonly PLAYBACK_STARTED: "phlix.playback.started";
        readonly PLAYBACK_PAUSED: "phlix.playback.paused";
        readonly PLAYBACK_RESUMED: "phlix.playback.resumed";
        readonly PLAYBACK_STOPPED: "phlix.playback.stopped";
        readonly LIBRARY_SCAN_STARTED: "phlix.library.scan.started";
        readonly LIBRARY_SCAN_COMPLETED: "phlix.library.scan.completed";
        readonly LIBRARY_ITEM_ADDED: "phlix.library.item.added";
        readonly LIBRARY_ITEM_UPDATED: "phlix.library.item.updated";
        readonly LIBRARY_ITEM_REMOVED: "phlix.library.item.removed";
        readonly USER_CREATED: "phlix.user.created";
        readonly USER_LOGGED_IN: "phlix.user.logged_in";
        readonly USER_LOGGED_OUT: "phlix.user.logged_out";
    };
    readonly webhook: {
        readonly PLAYBACK_STARTED: "playback.started";
        readonly PLAYBACK_ENDED: "playback.ended";
        readonly LIBRARY_UPDATED: "library.updated";
        readonly DOWNLOAD_COMPLETE: "download.complete";
        readonly RECORDING_STARTED: "recording.started";
        readonly RECORDING_STOPPED: "recording.stopped";
        /** @deprecated Legacy alias of `library.updated` (not in the shared schema). */
        readonly MEDIA_ADDED: "media.added";
        readonly ALERT: "alert";
        readonly USER_LOGIN: "user.login";
        readonly USER_LOGOUT: "user.logout";
        readonly USER_CREATED: "user.created";
    };
    readonly webhookReserved: {
        readonly TEST: "webhook.test";
    };
};
