import { describe, expect, it } from 'vitest';
import { hub, SABER11_CALENDARIO_2027, SABER11 } from '../src/lib/hubs/co/estudiar-en-colombia';

describe('Cronograma oficial ICFES Saber 11 2027', () => {
  it('keeps the two calendars and their separate official milestones', () => {
    const [b, a] = SABER11_CALENDARIO_2027.periods;
    expect(b.ordinary).toBe('1 de diciembre de 2026 al 29 de enero de 2027');
    expect(b.exam).toBe('18 de abril de 2027');
    expect(b.results).toBe('11 de junio de 2027');
    expect(a.ordinary).toBe('15 de marzo al 30 de abril de 2027');
    expect(a.exam).toBe('22 de agosto de 2027');
    expect(a.results).toBe('22 de octubre de 2027');
    expect(b.pdf).toContain('V1_2027_Calendario11B.pdf');
    expect(a.pdf).toContain('V1_2027_Calendario11A.pdf');
  });
  it('keeps FAQ answers linked to the same published facts without changing the formula', () => {
    expect(hub.faq.find(f => f.q.includes('calendario B de 2027'))?.a).toContain(SABER11_CALENDARIO_2027.periods[0].exam);
    expect(hub.faq.find(f => f.q.includes('calendario A de 2027'))?.a).toContain(SABER11_CALENDARIO_2027.periods[1].results);
    expect(hub.sources.some(s => s.url === SABER11_CALENDARIO_2027.source)).toBe(true);
    expect(hub.lastReviewed).toBe('2026-07-28');
    expect(hub.lastContentUpdate).toBe('2026-12-06');
    expect(SABER11.divisor).toBe(13);
    expect(SABER11.maxGlobal).toBe(500);
  });
});
