import { createHash } from 'node:crypto';

// Direct labor-page data was unchanged from b9639e4c1c18 (published sitemap
// 2026-12-02 UTC). Passport data moved to a separate module. Preserve that
// real revision only while the labor exports remain byte-identical, not a
// permanent lastmod override; any change to the relevant exports falls back
// to the normal source-file date.
const VERIFIED_FINGERPRINT = 'bffcc0c7de8f5b16491522ef440e6a74a878375b5290e9ca7ab11f144d06c020';
const LABOR_ROUTES = new Set(['co/datos-salario-minimo-colombia-2026','co/trabajo/planilla-de-recargos']);
export function colombiaLaborDataDate(slug: string, source: string): string | null {
  if(!LABOR_ROUTES.has(slug))return null;
  const blocks:string[]=[];
  for(const name of ['COLOMBIA_2026_SALARY_SOURCES','COLOMBIA_2026']){
    const start=source.indexOf('export const '+name+' = {');
    if(start<0)return null;
    const end=source.indexOf('\n} as const;',start);
    if(end<0)return null;
    blocks.push(source.slice(start,end+'\n} as const;'.length));
  }
  const fingerprint=createHash('sha256').update(blocks.join('\n')).digest('hex');
  return fingerprint===VERIFIED_FINGERPRINT?'2026-12-02':null;
}
