import { execFileSync } from 'node:child_process';
import { relative, resolve } from 'node:path';

// A functional change and a human editorial review are different signals.
// Opt in only after verifying a meaningful, user-visible formula change. The
// evidence must point to a real ancestor commit that touched both the formula
// and its content JSON. With no proof (including shallow history), fall back
// to the existing editorial/data policy rather than invent a date.
export function verifiedFormulaRevisionDate(
  calc: any,
  contentFile: string,
  repoRoot: string,
  today: string,
): string | null {
  const proof = calc?.lastFunctionalChange;
  if (!proof || typeof proof.date !== 'string' || typeof proof.commit !== 'string') return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(proof.date) || proof.date > today || !/^[0-9a-f]{40}$/.test(proof.commit)) return null;
  const formulaId = calc?.formulaId || calc?.slug;
  if (typeof formulaId !== 'string' || !/^[a-z0-9-]+$/.test(formulaId)) return null;
  const contentPath = relative(resolve(repoRoot), resolve(contentFile)).replace(/\\/g, '/');
  if (!/^src\/content\/calcs(?:-[a-z-]+)?\/[a-z0-9-]+\.json$/.test(contentPath)) return null;
  const formulaPath = `src/lib/formulas/${formulaId}.ts`;
  const git = (args: string[]) => execFileSync('git', args, {
    cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000,
  }).trim();
  try {
    git(['merge-base', '--is-ancestor', proof.commit, 'HEAD']);
    if (git(['show', '-s', '--format=%cs', proof.commit]) !== proof.date) return null;
    const touched = new Set(git(['diff-tree', '--no-commit-id', '--name-only', '-r', proof.commit, '--', formulaPath, contentPath]).split('\n'));
    if (!touched.has(formulaPath) || !touched.has(contentPath)) return null;
    return proof.date;
  } catch {
    // An unavailable or unverifiable commit is not evidence of a page update.
    return null;
  }
}
