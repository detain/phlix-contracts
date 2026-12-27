/**
 * Audio track helpers for playback.
 *
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */

import type { AudioTrack } from './playback.js';

/**
 * Select the best audio track matching user's preferred languages.
 *
 * Iterates through the user's preferred languages in order and returns the
 * index of the first audio track whose language matches. Language matching
 * is case-insensitive and compares the PRIMARY language subtag of the track
 * tag against the preference's primary subtag by EQUALITY (e.g., "en-US"
 * matches "en", and "enx" never matches "en" — a prefix test would let an
 * "enx" row steal a real "en" row, contracts-012). Falls back to the first
 * track (index 0) if no match is found.
 *
 * S404: retyped from the `StreamAudioTrack` DB mirror to the playback-info
 * WIRE `AudioTrack` (playback.ts) — the documented input ("tracks from
 * playback-info") is only honest against the wire shape, and the function
 * reads nothing but `language`. No estate consumer passed the DB mirror
 * (grep-verified), so the retype breaks no caller. The `?.` below stays as a
 * runtime guard: `AudioTrack.language` is typed `string` (the server coerces
 * `'und'`), but hand-built JS arrays can still carry a hole.
 *
 * @param tracks - Available audio tracks from playback-info (`audio_tracks[]`)
 * @param preferredLanguages - Ordered array of BCP47 language tags
 *                            (e.g., ['en-US', 'de-DE'])
 * @returns The selected track index, or 0 for first track as fallback
 */
export function pickDefaultAudio(
  tracks: AudioTrack[],
  preferredLanguages: string[]
): number {
  if (!tracks.length) return 0;
  if (!preferredLanguages.length) return 0;

  for (const prefLang of preferredLanguages) {
    // S-contracts-05: under noUncheckedIndexedAccess this read types as
    // `string | undefined`, but String.prototype.split ALWAYS returns at
    // least one segment — a language invariant, asserted rather than given a
    // runtime `??` arm the emitted JS could never take (keeps the bundle byte-identical).
    const normalizedPref = prefLang.toLowerCase().split('-')[0]!; // 'en-US' -> 'en'
    // contracts-012: compare PRIMARY SUBTAGS for equality. The previous
    // `startsWith(normalizedPref)` tested the preference against the track's
    // FULL tag, so preference 'en' selected a track tagged 'enx' (English sign
    // language) and first-match-wins let an 'enx' row steal a real 'en' row.
    // The `?.` stays: a hand-built array can carry a language-less hole, and
    // `undefined === normalizedPref` is false, so such a row is skipped.
    const idx = tracks.findIndex(t =>
      t.language?.toLowerCase().split('-')[0] === normalizedPref
    );
    if (idx !== -1) return idx;
  }
  return 0; // fallback to first track
}
