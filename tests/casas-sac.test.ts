import { describe, expect, it } from 'vitest';
import { calcularSacCasas } from '../src/lib/casas-sac';
describe('SAC casas particulares, meses completos',()=>{
  it('half of highest monthly remuneration for full semester',()=>{
    expect(calcularSacCasas(519825.60,6)).toBe(259912.8);
    expect(calcularSacCasas(519825.60,4)).toBe(173275.2);
    expect(calcularSacCasas(0,6)).toBe(0);
    expect(calcularSacCasas(100000,0)).toBe(0);
  });
  it('rejects invalid amount and impossible or partial months',()=>{
    for(const [salary,months] of [[-1,6],[NaN,6],[100,7],[100,1.5],[100,-1]])expect(()=>calcularSacCasas(salary,months)).toThrow();
  });
});
