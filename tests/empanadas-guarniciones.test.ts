import { describe, expect, it } from 'vitest';
import { calcularEmpanadas, calcularTapas } from '../src/lib/formulas/empanadas-guarniciones';
import { HARINA_POR_TAPA, PORCIONES, POR_DOCENA, RELLENO_POR_EMPANADA_G, TAPAS_POR_PAQUETE } from '../src/lib/hubs/asado-resto';

const emp = (a: number, b: number, margin: number, weights: number[], role = 'principal') =>
  calcularEmpanadas(a, b, margin, weights, PORCIONES[role], POR_DOCENA, RELLENO_POR_EMPANADA_G);

describe('calculadora de empanadas y guarniciones', () => {
  it('separa la preparación, el relleno y las docenas enteras del ejemplo inicial', () => {
    expect(emp(16, 8, 10, [40,25,25,10])).toMatchObject({
      adult: 96, child: 40, base: 136, prepare: 150, dozens: 13, order: 156, filling: 6, flavors: [60,38,37,15],
    });
  });
  it('respeta los roles y redondea sólo el total con margen', () => {
    expect(emp(1, 1, 0, [1,0,0,0], 'picada')).toMatchObject({base: 4.5, prepare: 5});
    expect(emp(1, 1, 20, [1,0,0,0], 'picoteo')).toMatchObject({base: 3.5, prepare: 5});
  });
  it('no da unidades al sabor sin peso y distingue el reparto vacío', () => {
    expect(emp(2, 0, 0, [0,1,1,22]).flavors).toEqual([0,1,0,11]);
    expect(emp(2, 0, 0, [0,0,0,0]).flavors).toBeNull();
    expect(emp(0, 0, 0, [1,0,0,0])).toMatchObject({prepare:0, order:0, filling:0, flavors:[0,0,0,0]});
  });
  it('mantiene la suma del reparto exacta para distintos pesos y cantidades', () => {
    for (let n=1; n<=30; n++) for (const w of [[1,1,1,1],[0,1,1,22],[15.2,2.5,0,12],[1,0,1,0]]) {
      const result = emp(n, n % 7, 10, w);
      expect(result.flavors!.reduce((a,b) => a+b)).toBe(result.prepare);
      expect(result.flavors!.every((v,i) => Number.isInteger(v) && v>=0 && (w[i]>0 || v===0))).toBe(true);
    }
  });
  it('da 33 tapas criollas y 35 para freír por kg, o 24 por dos paquetes', () => {
    const dough = (n: number, type: string) => calcularTapas(n, type==='comprada', HARINA_POR_TAPA[type], TAPAS_POR_PAQUETE, RELLENO_POR_EMPANADA_G);
    expect(dough(1000,'casera_criolla')).toEqual({packages:0,units:33,filling:1.32});
    expect(dough(1000,'casera_frita')).toEqual({packages:0,units:35,filling:1.4});
    expect(dough(2,'comprada')).toEqual({packages:2,units:24,filling:.96});
  });
});
