import { describe,it,expect } from 'vitest';
import { estimateCreatorViews } from '../src/lib/hubs/creator-view-income';
describe('comparador de vistas y RPM del usuario',()=>{
  it('calcula un millón de vistas con 100% y RPM 0,05',()=>expect(estimateCreatorViews(1_000_000,100,.05)).toEqual({qualifiedViews:1_000_000,income:50}));
  it('distingue vistas aplicables y evita doble comisión o sumar plataformas',()=>expect(estimateCreatorViews(1_000_000,50,.15)).toEqual({qualifiedViews:500_000,income:75}));
  it('distingue RPM faltante de ingreso o RPM cero',()=>{expect(estimateCreatorViews(1_000_000,100,null)).toBeNull();expect(estimateCreatorViews(1_000_000,100,0)?.income).toBe(0);expect(estimateCreatorViews(1_000_000,0,.15)?.income).toBe(0)});
  it('rechaza datos inválidos',()=>{expect(estimateCreatorViews(-1,100,.15)).toBeNull();expect(estimateCreatorViews(1e6,101,.15)).toBeNull();expect(estimateCreatorViews(1e6,100,Infinity)).toBeNull();expect(estimateCreatorViews(1.5,100,.15)).toBeNull();expect(estimateCreatorViews(1e6,100,-1)).toBeNull();});
});
