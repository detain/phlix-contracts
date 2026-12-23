/**
 * wireParityDocCurrency.test — the doc-currency pin for
 * `.claude/rules/wire-parity-gates.md` (phlix-contracts-006, S-ctr-006).
 *
 * The rules file carries a literal tuple count ("436 `[method,
 * pathTemplate]` tuples at this writing") beside a sentence naming
 * `provenance.total` as the live authority. A frozen number in prose is
 * drift bait — the file's own regeneration law rotates it, but nothing
 * used to NOTICE a forgotten rotation, which is exactly how 418 sat there
 * three regens past its shelf life. This suite pins the prose to the
 * bytes: the count cited in the rule text must equal the committed
 * manifest's `provenance.total`, and the rule file must be TRACKED — the
 * finding's core defect was the blanket `.claude/` ignore leaving the
 * law file un-honor-able on a fresh clone while committed CHANGELOG prose
 * cited it as part of the move-set.
 * @copyright 2026 Joe Huss <detain@interserver.net>
 */

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const RULE_PATH = join(ROOT, '.claude', 'rules', 'wire-parity-gates.md');
const DIST_JSON_PATH = join(ROOT, 'dist', 'server-route-manifest.json');

const ruleText = readFileSync(RULE_PATH, 'utf8');
const provenance = (
  JSON.parse(readFileSync(DIST_JSON_PATH, 'utf8')) as {
    provenance: { total: number };
  }
).provenance;

describe('wire-parity-gates.md doc currency (phlix-contracts-006)', () => {
  it('cites a tuple count that equals provenance.total', () => {
    // Anti-vacuity: the shape itself must be present, or a re-worded
    // figure escapes the pin.
    const cited = ruleText.match(/\((\d+) `\[method, pathTemplate\]` tuples/)?.[1];
    expect(cited, 'rule text must cite its tuple count in the pinned shape').toBeDefined();
    expect(Number(cited)).toBe(provenance.total);
  });

  it('names provenance.total as the live authority beside the figure', () => {
    expect(ruleText).toContain('`provenance.total` in `dist/server-route-manifest.json` is');
    expect(ruleText).toContain('the live authority');
  });

  it('is tracked by git so a fresh clone carries the law file', () => {
    const gitDir = spawnSync('git', ['rev-parse', '--git-dir'], { cwd: ROOT, stdio: 'pipe' });
    if (gitDir.status !== 0) {
      // Non-git venue (tarball install): the count pin above still
      // guards; there is no index here to check.
      return;
    }
    const tracked = spawnSync(
      'git',
      ['ls-files', '--error-unmatch', '.claude/rules/wire-parity-gates.md'],
      { cwd: ROOT, stdio: 'pipe' },
    );
    expect(tracked.status, 'wire-parity-gates.md must be tracked (S-ctr-006)').toBe(0);
  });
});
