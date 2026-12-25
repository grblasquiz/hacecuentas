import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { hub, TRAMITE_MATH } from '../src/lib/hubs/tramites-auto';
const source = readFileSync(new URL('../src/components/generated/TramitesAutoExperience.astro', import.meta.url), 'utf8');
const script = source.match(/<script is:inline>\s*([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error('Falta el runtime de trámites');
function mount() {
  const callbacks = new Map<string, Function>();
  const nodes = new Map<string, any>();
  const values: Record<string,string> = {
    transferValue:'18000000', transferProvince:'caba', transferSellosBase:'', transferRate:'',
    transferChannel:'presencial', transferMRPA:'',
    newValue:'30000000', newProvince:'caba', registerSellosBase:'', registerRate:'',
    registerChannel:'presencial', registerMRPA:'',
    licenseType:'18000', licenseCat:'1', infraction:'50,100,5', uf:'1336',
  };
  function node(id: string) {
    if (!nodes.has(id)) nodes.set(id, {
      value: values[id] ?? '', textContent:'', innerHTML:'', classList:{toggle() {}},
      addEventListener(event: string, cb: Function) { callbacks.set(id+':'+event,cb); },
    });
    return nodes.get(id);
  }
  const modes = ['transfer','register','license','fine'].map(id=>Object.assign(node(id),{dataset:{mode:id}}));
  const fields = ['transfer','register','license','fine'].map(id=>Object.assign(node(id+'Fields'),{dataset:{fields:id}}));
  const root = {
    matches:()=>true,
    querySelector:(sel:string)=>node(sel.slice(1)),
    querySelectorAll:(sel:string)=>sel==='.case'?modes:sel==='.fields'?fields:Object.keys(values).map(node),
  };
  runInNewContext(script, {document:{currentScript:{previousElementSibling:root}},window:{},clearTimeout,setTimeout});
  return {
    set(id:string,value:string){node(id).value=value; callbacks.get(id+':input')?.();},
    mode(id:string){ callbacks.get(id+':click')?.();},
    text(id:string){return node(id).textContent;},
    amount(id:string){return Number(node(id).textContent.replace(/[^0-9]/g,''));},
  };
}
describe('trámites del auto: únicamente componentes confirmados',()=>{
  it('usa 3% CABA y 1% nacional ordinario; no presenta total cerrado',()=>{
    const ui=mount();
    expect(ui.amount('t1v')).toBe(180000);
    expect(ui.amount('t2v')).toBe(540000);
    expect(ui.amount('resultValue')).toBe(720000);
    expect(ui.text('resultSub')).toContain('no incluye el mínimo');
    expect(ui.text('t3v')).toBe('A consultar');
    ui.mode('register');
    expect(ui.amount('t1v')).toBe(300000);
    expect(ui.amount('t2v')).toBe(900000);
    expect(ui.amount('resultValue')).toBe(1200000);
    expect(ui.text('resultBadge')).toContain('Subtotal parcial');
  });
  it('diferencia mínimo de 32/26 y 52/42 MRPA y la vía RUNA',()=>{
    const ui=mount();
    ui.set('transferMRPA','1100');ui.set('transferValue','100000');
    expect(ui.amount('t1v')).toBe(35200);
    ui.set('transferChannel','runa'); expect(ui.amount('t1v')).toBe(28600);
    ui.mode('register');ui.set('registerMRPA','1100');ui.set('newValue','100000');
    expect(ui.amount('t1v')).toBe(57200);
    ui.set('registerChannel','runa');expect(ui.amount('t1v')).toBe(46200);
    ui.set('newValue','30000000');expect(ui.amount('t1v')).toBe(240000);
    expect(ui.amount('t2v')).toBe(900000);
  });
  it('separa bases y no inventa tasas locales ni ceros faltantes',()=>{
    const ui=mount();
    ui.set('transferSellosBase','20000000'); expect(ui.amount('t2v')).toBe(600000);
    ui.set('transferProvince','pba');expect(ui.text('resultValue')).toBe('A confirmar');
    expect(ui.text('t2v')).toBe('A consultar');
    expect(ui.amount('t1v')).toBe(180000);
    ui.set('transferRate','2.5'); expect(ui.amount('t2v')).toBe(500000);
    ui.set('transferRate','-1'); expect(ui.text('t2v')).toBe('A consultar');
    ui.set('transferProvince','caba');ui.set('transferValue','-1');
    expect(ui.text('t1v')).toBe('A confirmar');
    expect(ui.text('resultValue')).toBe('A confirmar');
  });
  it('mantiene licencia y multa intactas',()=>{
    const ui=mount();ui.mode('license');
    expect(ui.amount('resultValue')).toBe(18000);
    ui.mode('fine');expect(ui.amount('resultValue')).toBe(100200);
    expect(ui.amount('t1v')).toBe(66800);
    expect(ui.amount('t2v')).toBe(133600);
  });
  it('FAQ, fuentes y constantes no conservan los ejemplos falsos',()=>{
    const copy=JSON.stringify(hub);
    expect(copy).not.toContain('$775.000');
    expect(copy).not.toContain('$225.000');
    expect(copy).toContain('$900.000');
    expect(copy).toContain('586/2026');
    expect(copy).toContain('4 de enero de 2027');
    expect(TRAMITE_MATH.transferencia.minMrpa).toBe(32);
    expect(TRAMITE_MATH.patentamiento.minRunaMrpa).toBe(42);
  });
});
