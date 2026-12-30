import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { compareRent, parsePesos } from '../src/lib/rent-comparison';

describe('comparación de ingresos después del alquiler', () => {
  it('compensa los aumentos por importe', () => {
    expect(compareRent([1200000,420000,1300000,550000])).toEqual({before:780000,after:750000,change:-30000,breakEven:1330000});
    expect(compareRent([0,100,50,150])?.change).toBe(0);
    expect(compareRent([200,250,300,100])?.change).toBe(250);
    expect(compareRent([0,0,0,0])?.after).toBe(0);
  });
  it('no transforma importes incompletos, negativos o con centavos en otro importe', () => {
    expect(parsePesos('$ 1.000.000')).toBe(1000000);
    for (const value of ['', '1,90', '-3', '20.0', '12e2', '1000000000000']) {
      expect(compareRent([parsePesos(value),1,2,3])).toBeNull();
    }
  });
});
it('mantiene la propiedad de AdSense sin activar el cargador en páginas excluidas', () => {
  const layout = readFileSync('src/layouts/Layout.astro', 'utf8');
  const ads = readFileSync('public/ads.txt', 'utf8');
  const publisher = ads.match(/^google\.com, (pub-\d{16}), DIRECT, f08c47fec0942fa0\n$/)?.[1];
  expect(publisher).toBeTruthy();
  expect(layout).toContain('name="google-adsense-account" content="ca-' + publisher + '"');
  expect(layout).toMatch(/ADSENSE_SERVING_ENABLED && !effectiveNoAds && \(\s*<script async src="https:\/\/pagead2/);
  expect(layout.match(/adsbygoogle\.js/g)).toHaveLength(1);
});
