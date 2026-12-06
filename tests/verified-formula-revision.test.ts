import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { verifiedFormulaRevisionDate } from '../scripts/lib/verified-formula-revision';

const root = resolve(import.meta.dirname, '..');
const content = resolve(root, 'src/content/calcs-mx/calculadora-factor-integracion-salarial-imss-mexico.json');
const calc = JSON.parse(readFileSync(content, 'utf8'));
const today = '2026-12-05';
const verified = (data: any, path = content, asOf = today) => verifiedFormulaRevisionDate(data, path, root, asOf);

describe('lastmod de cambios funcionales comprobados', () => {
  it('usa la fecha histórica del commit de aniversario IMSS sin aprobar revisión humana', () => {
    expect(calc.editorialReviewMethod).toBe('automated');
    expect(calc.editorialReview).toBe('pending');
    expect(calc.dataUpdate.lastUpdated).toBe('2026-06-24');
    expect(verified(calc)).toBe('2026-11-25');
  });
  it('no convierte lastReviewed automatizado en una fecha funcional sin opt-in', () => {
    const { lastFunctionalChange, ...withoutProof } = calc;
    expect(verified(withoutProof)).toBeNull();
  });
  it('rechaza fechas futuras y una fecha que no corresponde al commit', () => {
    expect(verified(calc, content, '2026-11-24')).toBeNull();
    expect(verified({ ...calc, lastFunctionalChange: { ...calc.lastFunctionalChange, date: '2026-12-05' } })).toBeNull();
  });
  it('requiere un commit real, ancestral y con ambos archivos', () => {
    expect(verified({ ...calc, lastFunctionalChange: { ...calc.lastFunctionalChange, commit: '0'.repeat(40) } })).toBeNull();
    expect(verified({ ...calc, formulaId: 'gasto-tarjeta-sube-mensual' })).toBeNull();
    expect(verified(calc, resolve(root, 'src/content/calcs-mx/otra-calculadora.json'))).toBeNull();
  });
  it('rechaza identificadores y rutas ajenas al catálogo', () => {
    expect(verified({ ...calc, formulaId: '../otra' })).toBeNull();
    expect(verified(calc, resolve(root, 'package.json'))).toBeNull();
  });
});
