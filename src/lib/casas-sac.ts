// Régimen de casas particulares: 50% de la mayor remuneración mensual del
// semestre, proporcional por meses completos de servicio (Ley 26.844 arts 26–28).
export const CASAS_SAC_FUENTE = 'https://www.argentina.gob.ar/trabajo/casasparticulares/empleador/remuneracionesyrecibos/aguinaldo';
export function calcularSacCasas(best: number, months: number): number {
  if (!Number.isFinite(best) || best < 0 || !Number.isFinite(months) || !Number.isInteger(months) || months < 0 || months > 6) {
    throw new Error('Ingresá una remuneración válida y entre 0 y 6 meses completos.');
  }
  return Math.round(Math.round(best*100)*months/12)/100;
}
