/** A scenario based solely on the person's own RPM and its matching view base. */
export function estimateCreatorViews(views: number, qualifiedPct: number, rpm: number | null): { qualifiedViews: number; income: number } | null {
  if (!Number.isSafeInteger(views) || views < 0 || views > 10_000_000_000 ||
    !Number.isFinite(qualifiedPct) || qualifiedPct < 0 || qualifiedPct > 100 ||
    rpm === null || !Number.isFinite(rpm) || rpm < 0 || rpm > 1_000) return null;
  const qualifiedViews = Math.round(views * qualifiedPct / 100);
  return { qualifiedViews, income: Math.round((qualifiedViews / 1000 * rpm + Number.EPSILON) * 100) / 100 };
}
