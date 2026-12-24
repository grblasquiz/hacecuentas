import { describe, expect, it } from 'vitest';
import { SALARIO_MINIMO_2027, MEXICO_SM2027 } from '../src/lib/data/salario-minimo-2027';

// Guardas del tracker 2027: vigencia, novedades verificadas y enlaces válidos.
describe('trackers salario mínimo 2027', () => {
  const paises = Object.values(SALARIO_MINIMO_2027);

  it('cubre los 5 países con ficha completa', () => {
    expect(paises).toHaveLength(5);
    for (const p of paises) {
      expect(p.slug, p.pais).toMatch(/2027$/);
      expect(p.vigenteHoy.length, p.pais).toBeGreaterThan(5);
      expect(p.estado2027.length, p.pais).toBeGreaterThan(20);
      expect(p.queSeSabe.length, p.pais).toBeGreaterThanOrEqual(3);
      expect(p.historico.length, p.pais).toBeGreaterThanOrEqual(3);
      expect(p.fuentes.length, p.pais).toBeGreaterThanOrEqual(3);
      expect(p.advertencia.length, p.pais).toBeGreaterThan(20);
      expect(p.proximaRevision.length, p.pais).toBeGreaterThan(5);
    }
  });

  it('identifica los montos que siguen pendientes en Chile y Perú', () => {
    const señal = /NO está definido|no existe todavía|sin decreto|se conocerá|pendiente/i;
    for (const key of ['chile', 'peru']) {
      const p = SALARIO_MINIMO_2027[key];
      expect(señal.test(p.estado2027 + ' ' + p.advertencia), `${p.pais}: ${p.estado2027}`).toBe(true);
    }
  });

  it('Perú conserva la RMV anterior y distingue el segundo decreto pendiente', () => {
    const pe = SALARIO_MINIMO_2027.peru;
    expect(pe.vigenteHoy).toContain('S/ 1.230');
    expect(pe.vigenteHoy).toContain('1 de octubre de 2026');
    expect(pe.vigenteDetalle).toContain('S/ 1.130');
    expect(pe.estado2027).toContain('S/ 1.300');
    expect(pe.estado2027).toContain('requiere otro decreto');
    expect(pe.definicion).toContain('primer semestre de 2027');
    expect(pe.cronograma[1].hito).toContain('No hay fecha');
    expect(pe.fuentes[0].url).toBe('https://busquedas.elperuano.pe/dispositivo/EX/2559163-1');
    expect(pe.calcRelacionada).toBeUndefined();
    expect(1230 * 0.87).toBeCloseTo(1070.10, 2);
    expect(1230 * 0.1).toBe(123);
  });

  it('distingue los valores de México 2026 de la resolución 2027', () => {
    const mx = SALARIO_MINIMO_2027.mexico;
    expect(mx.vigenteHoy).toContain('31 de diciembre');
    expect(mx.estado2027).toContain('348,12');
    expect(mx.estado2027).toContain('462,91');
    expect(mx.estado2027).toContain('10.588,65');
    expect(mx.estado2027).toContain('14.080,18');
    expect(MEXICO_SM2027.generalDaily * 365 / 12).toBeCloseTo(MEXICO_SM2027.generalMonthly, 2);
    expect(MEXICO_SM2027.borderDaily * 365 / 12).toBeCloseTo(MEXICO_SM2027.borderMonthly, 2);
    expect(mx.fuentes.some(({url}) => url === MEXICO_SM2027.source)).toBe(true);
  });

  it('distingue el salario mínimo de Colombia y el auxilio de transporte 2027', () => {
    const co = SALARIO_MINIMO_2027.colombia;
    expect(co.vigenteHoy).toMatch(/31 de diciembre.*1\.750\.905.*249\.095/);
    expect(co.estado2027).toMatch(/1 de enero de 2027.*1\.927\.746.*294\.254.*2\.222\.000/);
    expect(co.queSeSabe.join(' ')).toContain('3.855.492');
    expect(co.advertencia).toContain('no es salario base ni sueldo neto');
    expect(1927746 + 294254).toBe(2222000);
    expect(1927746 * 2).toBe(3855492);
    expect(co.fuentes[0].url).toContain('1985');
    expect(co.fuentes[1].url).toContain('1986');
  });

  it('distingue el SBU vigente de Ecuador de los USD 500 dispuestos para enero de 2027', () => {
    const ec = SALARIO_MINIMO_2027.ecuador;
    expect(ec.vigenteHoy).toContain('USD 482');
    expect(ec.estado2027).toMatch(/Decreto Ejecutivo 538.*USD 500.*1 de enero de 2027/);
    expect(ec.advertencia).toContain('acuerdo ministerial');
    expect(ec.fuentes.some(({ url }) => url.endsWith('/tercer-suplemento-no-419/'))).toBe(true);
  });

  it('los links internos apuntan a rutas propias válidas', () => {
    for (const p of paises) {
      expect(p.slug2026, p.pais).toMatch(/^\/[a-z0-9/-]+$/);
      if (p.calcRelacionada) expect(p.calcRelacionada.href, p.pais).toMatch(/^\/[a-z0-9/-]+$/);
    }
  });
});
