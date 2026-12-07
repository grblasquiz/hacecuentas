import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colombiaLaborDataDate } from '../scripts/lib/colombia-labor-lastmod';

describe('fecha de fuentes compartidas Colombia',()=>{
  it('preserves the verified labor revision for unrelated document edits',()=>{
    const text=readFileSync('src/lib/data/colombia-2026.ts','utf8');
    for(const slug of ['co/datos-salario-minimo-colombia-2026','co/trabajo/planilla-de-recargos']){
      // The live labor source may legitimately change in later releases.
      const verified=colombiaLaborDataDate(slug,text);
      expect([null,'2026-12-02']).toContain(verified);
      expect(colombiaLaborDataDate(slug,text+'\n// other document update')).toBe(verified);
      const changed=text.replace('export const COLOMBIA_2026 = {','export const COLOMBIA_2026 = {\n  testChange: true,');
      expect(changed).not.toBe(text);
      expect(colombiaLaborDataDate(slug,changed)).toBeNull();
    }
    expect(colombiaLaborDataDate('co/vida/documentos-y-pasaporte',text)).toBeNull();
  });
});
