const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const REPORT = /^informe-financiero-argentina-(\d{4})-(0[1-9]|1[0-2])$/;

type BlogDate = { slug: string; date?: string };
type ReportLink = { slug: string; href: string; label: string; month: string };

function toReport(post: BlogDate, asOf: string): ReportLink | undefined {
  const match = REPORT.exec(post.slug);
  if (!match || !/^\d{4}-\d{2}-\d{2}$/.test(post.date || '') || post.date! > asOf) return;
  const month = match[1] + '-' + match[2];
  if (month > asOf.slice(0, 7)) return;
  return {
    slug: post.slug,
    href: '/blog/' + post.slug,
    label: MONTHS[Number(match[2]) - 1] + ' ' + match[1],
    month,
  };
}

/** Use only existing, published monthly reports; do not guess future URL slugs. */
export function monthlyFinancialReportSeries(posts: BlogDate[], currentSlug: string, asOf: string) {
  if (!REPORT.test(currentSlug)) return undefined;
  const reports = [...new Map(posts.map(p => toReport(p, asOf)).filter((p): p is ReportLink => Boolean(p)).map(p => [p.slug, p])).values()]
    .sort((a, b) => a.month.localeCompare(b.month));
  const currentIndex = reports.findIndex(p => p.slug === currentSlug);
  if (currentIndex < 0) return undefined;
  const current = reports[currentIndex];
  const latest = reports[reports.length - 1];
  return {
    current,
    latest: current.slug !== latest.slug ? latest : undefined,
    previous: reports[currentIndex - 1],
    next: reports[currentIndex + 1]?.slug !== latest.slug ? reports[currentIndex + 1] : undefined,
  };
}

/** Monthly updates keep their first publication for News, not the latest data cut. */
export function reportNewsDate(post: { slug: string; date?: string; updatedDate?: string }) {
  return REPORT.test(post.slug) ? post.date : (post.updatedDate || post.date);
}
