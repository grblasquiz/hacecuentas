import { describe, expect, it } from 'vitest';
import { effectiveUvaRows } from '../src/lib/uva-effective';

const rows = [
  { fecha: '2026-12-18', valor: 2249.32 },
  { fecha: '2026-12-16', valor: 2247.16 },
  { fecha: '2026-12-17', valor: 2248.24 },
];

describe('UVA effective date in Argentina', () => {
  it('does not show tomorrow’s UVA after midnight UTC but before midnight ART', () => {
    expect(effectiveUvaRows(rows, new Date('2026-12-18T02:59:00Z')).at(-1)).toEqual(rows[2]);
  });
  it('uses the new value at local midnight', () => {
    expect(effectiveUvaRows(rows, new Date('2026-12-18T03:00:00Z')).at(-1)).toEqual(rows[0]);
  });
  it('uses the last effective valid row without mutating the feed', () => {
    expect(effectiveUvaRows([...rows, { fecha: '2026-12-19', valor: 0 }], new Date('2026-12-19T03:00:00Z')).at(-1)).toEqual(rows[0]);
    expect(rows[0].fecha).toBe('2026-12-18');
  });
  it('returns no current data when all rows are future or unavailable', () => {
    expect(effectiveUvaRows(rows, new Date('2026-12-16T02:59:00Z'))).toEqual([]);
    expect(effectiveUvaRows([])).toEqual([]);
  });
});
