import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colombiaLaborDataDate } from '../scripts/lib/colombia-labor-lastmod';

describe('fecha de fuentes compartidas Colombia',()=>{
  it('preserves the verified labor revision for unrelated document edits',()=>{
    const text=readFileSync('src/lib/data/colombia-2026.ts','utf8');
    for(const slug of ['co/datos-salario-minimo-colombia-2026','co/trabajo/planilla-de-recargos']){
      expect(colombiaLaborDataDate(slug,text)).toBe('2026-12-02');
      expect(colombiaLaborDataDate(slug,text+'\n// other document update')).toBe('2026-12-02');
      expect(colombiaLaborDataDate(slug,text.replace('smlmv: 1_750_905','smlmv: 1_750_906'))).toBeNull();
    }
    expect(colombiaLaborDataDate('co/vida/documentos-y-pasaporte',text)).toBeNull();
  });
});
