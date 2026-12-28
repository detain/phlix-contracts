/**
 * mechanicalCouplings.test — the two same-commit rotation laws, guarded
 * directly (phlix-contracts-023 + phlix-contracts-026 /
 * phlix-contracts::S-ctr-009).
 *
 * This package carries literal PAIRS that the contribution law says must be
 * rotated in the SAME commit. Until now each member was pinned only against
 * the shared bytes, never against its partner — transitively coupled in the
 * full suite, but the law itself had no single test naming it. These guards
 * close that gap, and each is plant-proved: a one-sided rotation reddens
 * (in-memory mutation, disk untouched), while the legal same-commit
 * two-sided rotation stays green — the guard fires on the COUPLING, not on
 * any particular value, so it survives every future rotation unchanged.
 *
 *  1. manifest-md5 pair — the route-currency.yml `--expected-md5` literal
 *     and CS22_MANIFEST_MD5 in test/routeManifest.test.ts. The law is
 *     spelled out at scripts/check-route-snapshot-currency.php:233 ("an
 *     intentional re-vendor rotates this literal AND
 *     test/routeManifest.test.ts CS22_MANIFEST_MD5 in the same commit") and
 *     in the workflow's own rotation-lineage comment. The byte side of the
 *     triangle is already pinned twice (routeCurrencyWiring.test.ts
 *     workflow-literal == computed dist md5; routeManifest.test.ts
 *     CS22 == computed dist md5); what was missing was the DIRECT pair
 *     equality asserted here.
 *
 *  2. version↔CHANGELOG pair — package.json `version` and the topmost
 *     non-[Unreleased] CHANGELOG heading. The release ritual folds
 *     [Unreleased] into a new version heading and moves the package
 *     version; a commit doing only one half leaves the package claiming a
 *     release the CHANGELOG does not carry (or the reverse).
 *
 * The README tuple-figure arm (this seat's optional pin) is mechanized in
 * the form S-ctr-011's prose pass left on disk: the README carries NO
 * literal count to compare — it DEFERS to code — so the pin is that the
 * deferral phrases stay present and no numeric tuple/route figure ever
 * creeps back into the prose to rot.
 *
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const WORKFLOW_PATH = join(ROOT, '.github/workflows', 'route-currency.yml');
const MANIFEST_TEST_PATH = join(ROOT, 'test', 'routeManifest.test.ts');
const PKG_PATH = join(ROOT, 'package.json');
const CHANGELOG_PATH = join(ROOT, 'CHANGELOG.md');
const README_PATH = join(ROOT, 'README.md');

const workflow = readFileSync(WORKFLOW_PATH, 'utf8');
const manifestTest = readFileSync(MANIFEST_TEST_PATH, 'utf8');
const pkgText = readFileSync(PKG_PATH, 'utf8');
const changelog = readFileSync(CHANGELOG_PATH, 'utf8');
const readme = readFileSync(README_PATH, 'utf8');

/* --------------------------------------------------------- md5 pair (023) */

/** The workflow's scheduled-gate literal ('' when absent or malformed). */
const wfLiteral = (text: string): string =>
  text.match(/--expected-md5 ([0-9a-f]{32})/)?.[1] ?? '';

/** The suite's byte-freeze constant ('' when absent or malformed). */
const suiteLiteral = (text: string): string =>
  text.match(/CS22_MANIFEST_MD5 = '([0-9a-f]{32})'/)?.[1] ?? '';

/**
 * The coupling: both pair members extracted and equal. A missing member is
 * NOT-OK — a renamed constant is exactly how a pair silently un-pairs — and
 * the verdict is a plain boolean so the plant cases can prove the guard
 * fires without wrapping failing assertions.
 */
const pairAgrees = (wfText: string, suiteText: string): boolean => {
  const wf = wfLiteral(wfText);
  const cs = suiteLiteral(suiteText);
  return wf !== '' && cs !== '' && wf === cs;
};

const rotateWf = (text: string, next: string): string =>
  text.replace(/--expected-md5 [0-9a-f]{32}/, `--expected-md5 ${next}`);

const rotateSuite = (text: string, next: string): string =>
  text.replace(/CS22_MANIFEST_MD5 = '[0-9a-f]{32}'/, `CS22_MANIFEST_MD5 = '${next}'`);

describe('manifest-md5 pair: route-currency.yml literal == CS22_MANIFEST_MD5', () => {
  it('finds both pair members on disk', () => {
    expect(wfLiteral(workflow)).toMatch(/^[0-9a-f]{32}$/);
    expect(suiteLiteral(manifestTest)).toMatch(/^[0-9a-f]{32}$/);
  });

  it('pins the pair to the SAME figure (rotate-in-same-commit law)', () => {
    expect(pairAgrees(workflow, manifestTest)).toBe(true);
  });

  it('reddens a WORKFLOW-SIDE-only rotation (plant-proved)', () => {
    const rotated = rotateWf(workflow, 'f'.repeat(32));
    expect(rotated).not.toBe(workflow); // the plant actually planted
    expect(pairAgrees(rotated, manifestTest)).toBe(false);
  });

  it('reddens a SUITE-SIDE-only rotation (plant-proved)', () => {
    const rotated = rotateSuite(manifestTest, 'e'.repeat(32));
    expect(rotated).not.toBe(manifestTest);
    expect(pairAgrees(workflow, rotated)).toBe(false);
  });

  it('stays GREEN on a same-commit two-sided rotation (the legal re-vendor)', () => {
    const next = 'd'.repeat(32);
    expect(pairAgrees(rotateWf(workflow, next), rotateSuite(manifestTest, next))).toBe(true);
  });

  it('reddens when either member is renamed away (a pair cannot rot silently)', () => {
    expect(pairAgrees(workflow.replace('--expected-md5', '--expect-md5'), manifestTest)).toBe(false);
    expect(pairAgrees(workflow, manifestTest.replace('CS22_MANIFEST_MD5', 'CS23_MANIFEST_MD5'))).toBe(false);
  });
});

/* -------------------------------------------------- version↔CHANGELOG (026) */

/** package.json's declared version ('' when absent). */
const pkgVersion = (text: string): string => {
  const parsed = JSON.parse(text) as { version?: string };
  return parsed.version ?? '';
};

/** Topmost non-[Unreleased] `## [label]` heading, label only ('' when none). */
const topVersionedHeading = (text: string): string => {
  for (const m of text.matchAll(/^## \[([^\]]+)\]/gm)) {
    const label = m[1] ?? '';
    if (label === 'Unreleased') continue;
    return label;
  }
  return '';
};

/** The coupling, same boolean shape as pairAgrees — plants need the verdict. */
const versionAgrees = (pkg: string, log: string): boolean => {
  const v = pkgVersion(pkg);
  const h = topVersionedHeading(log);
  return v !== '' && h !== '' && v === h;
};

const FAKE = '999.999.999';

describe('version currency: package.json version == top non-[Unreleased] CHANGELOG heading', () => {
  it('finds both pair members on disk', () => {
    expect(pkgVersion(pkgText)).toMatch(/^\d+\.\d+\.\d+$/);
    expect(topVersionedHeading(changelog)).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('pins the pair to the SAME version (release-fold law)', () => {
    expect(versionAgrees(pkgText, changelog)).toBe(true);
  });

  it('reddens a PACKAGE-SIDE-only bump (plant-proved)', () => {
    const bumped = pkgText.replace(/"version": "[^"]+"/, `"version": "${FAKE}"`);
    expect(bumped).not.toBe(pkgText);
    expect(versionAgrees(bumped, changelog)).toBe(false);
  });

  it('reddens a CHANGELOG-SIDE-only release heading (plant-proved)', () => {
    const folded = changelog.replace(
      /^## \[Unreleased\]$/m,
      `## [Unreleased]\n\n## [${FAKE}] - 2026-01-01`,
    );
    expect(folded).not.toBe(changelog);
    expect(versionAgrees(pkgText, folded)).toBe(false);
  });

  it('stays GREEN on a same-commit two-sided fold (the legal release)', () => {
    const bumped = pkgText.replace(/"version": "[^"]+"/, `"version": "${FAKE}"`);
    const folded = changelog.replace(
      /^## \[Unreleased\]$/m,
      `## [Unreleased]\n\n## [${FAKE}] - 2026-01-01`,
    );
    expect(versionAgrees(bumped, folded)).toBe(true);
  });
});

/* ------------------------------------------------- README figure (optional) */

describe('README route-table figure defers to code (S-ctr-011 posture)', () => {
  it('points the tuple count at SERVER_ROUTE_MANIFEST.length / provenance.total', () => {
    expect(readme).toContain('SERVER_ROUTE_MANIFEST.length');
    expect(readme).toContain('provenance.total');
  });

  it('carries NO numeric tuple/route count that could silently rot', () => {
    // The seat's literal form ("README figure == SERVER_ROUTE_MANIFEST.length")
    // is void on purpose: S-ctr-011 replaced the figure with a code pointer.
    // What this pins is the inverse hazard — a re-introduced prose number.
    expect(readme).not.toMatch(/\d[\d,]*\s+(?:\*\*)?(?:tuples?|routes?)\b/i);
  });
});
