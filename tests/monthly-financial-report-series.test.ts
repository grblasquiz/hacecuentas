import { describe, expect, it } from 'vitest';
import { monthlyFinancialReportSeries as series, reportNewsDate } from '../src/lib/monthly-financial-report-series';

const slug = (month: string) => 'informe-financiero-argentina-' + month;
const reports = [
  { slug: slug('2026-12'), date: '2026-12-02' },
  { slug: slug('2026-10'), date: '2026-10-01' },
  { slug: slug('2027-01'), date: '2027-01-01' },
  { slug: slug('2026-11'), date: '2026-11-01' },
  { slug: slug('2026-13'), date: '2026-12-01' },
  { slug: 'otro-post', date: '2026-12-01' },
];
const now = '2026-12-07';

describe('ediciones publicadas del informe financiero argentino', () => {
  it('links prior edition directly to newest actual one, without duplicate next', () => {
    const nav = series(reports, slug('2026-11'), now)!;
    expect(nav.current.label).toBe('noviembre 2026');
    expect(nav.latest?.href).toBe('/blog/' + slug('2026-12'));
    expect(nav.previous?.label).toBe('octubre 2026');
    expect(nav.next).toBeUndefined();
  });
  it('lets latest edition link backwards, never to future or itself', () => {
    const nav = series(reports, slug('2026-12'), now)!;
    expect(nav.latest).toBeUndefined();
    expect(nav.next).toBeUndefined();
    expect(nav.previous?.href).toBe('/blog/' + slug('2026-11'));
  });
  it('preserves next edition and newest when there are multiple historical months', () => {
    const nav = series(reports, slug('2026-10'), now)!;
    expect(nav.next?.label).toBe('noviembre 2026');
    expect(nav.latest?.label).toBe('diciembre 2026');
  });
  it('does not introduce links for unrelated, invalid or not-yet-published pages', () => {
    expect(series(reports, 'otro-post', now)).toBeUndefined();
    expect(series(reports, slug('2026-13'), now)).toBeUndefined();
    expect(series(reports, slug('2027-01'), now)).toBeUndefined();
    expect(series(reports, slug('2026-12'), '2026-12-01')).toBeUndefined();
  });
});

it('uses the original publication date in News for a monthly refresh only',()=>{
  expect(reportNewsDate({slug:slug('2026-12'),date:'2026-12-02',updatedDate:'2026-12-06'})).toBe('2026-12-02');
  expect(reportNewsDate({slug:'otro-post',date:'2026-12-02',updatedDate:'2026-12-06'})).toBe('2026-12-06');
  expect(reportNewsDate({slug:slug('2026-12'),updatedDate:'2026-12-06'})).toBeUndefined();
});
