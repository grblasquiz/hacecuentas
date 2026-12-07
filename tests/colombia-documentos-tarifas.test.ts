import { describe, expect, it } from 'vitest';
import { passportCost, cedulaCost } from '../src/lib/data/colombia-documentos-2026';
import { compute as passportLegacy } from '../src/lib/formulas/costo-pasaporte-colombia-2026';
import { compute as cedulaLegacy } from '../src/lib/formulas/curp-colombia-cedula-ciudadania-extranjeria-validez';

describe('tarifas oficiales de documentos de Colombia 2026',()=>{
  it('reproduce Bogotá y distingue libreta del timbre',()=>{
    expect(passportCost('ordinario','bogota')).toMatchObject({libreta:116600,timbre:79000,total:195600,estampillas:0});
    expect(passportCost('ejecutivo','bogota').total).toBe(335400);
    expect(passportLegacy({tipo:'ordinario',lugar:'bogota'}).total_a_pagar).toContain('195.600');
  });
  it('no inventa cargos de Valle ni otros departamentos',()=>{
    expect(passportCost('ordinario','valle_del_cauca','').total).toBeNull();
    expect(passportCost('ejecutivo','otro_departamento',undefined)).toMatchObject({base:335400,total:null,estampillas:null});
    expect(passportCost('ordinario','valle_del_cauca',153700).total).toBe(349300);
    expect(passportCost('ordinario','otro_departamento',0).total).toBe(195600);
    expect(()=>passportCost('ordinario','otro_departamento',-1)).toThrow();
    expect(()=>passportCost('ordinario','otro_departamento','x')).toThrow();
    expect(passportLegacy({tipo:'ordinario',lugar:'valle_del_cauca'}).total_a_pagar).toContain('Subtotal nacional');
  });
  it('separa formato, ciudadanía y extranjería, sin factores departamentales',()=>{
    expect(cedulaCost('primera_vez','digital',18).costo).toBe(0);
    expect(cedulaCost('primera_vez','digital',17).aplica).toBe(false);
    expect(cedulaCost('duplicado','digital',25).costo).toBe(76100);
    expect(cedulaCost('rectificacion','amarilla',25).costo).toBe(67350);
    expect(cedulaCost('extranjeria','digital',25)).toMatchObject({costo:294000,vigencia:'Según visa y documento'});
    expect(cedulaCost('extranjeria','digital',6).aplica).toBe(false);
    expect(cedulaCost('renovacion','digital',25).costo).toBeNull();
    expect(cedulaLegacy({tipo_tramite:'duplicado',departamento:'vaupes',edad:25,expedicion_anterior:'si'}).costo_tramite).toBe(76100);
  });
});
