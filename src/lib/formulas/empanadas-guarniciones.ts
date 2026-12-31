export function formatoEmpanadas(value: number, max = 1) {
  return new Intl.NumberFormat('es-AR', { maximumFractionDigits: max }).format(value);
}

export function calcularEmpanadas(adults: number, kids: number, margin: number, weights: number[],
  portion: { adulto: number; nino: number }, dozen: number, fillingGrams: number) {
  const adult = adults * portion.adulto, child = kids * portion.nino, base = adult + child;
  const prepare = Math.ceil(base * (100 + margin) / 100);
  const dozens = Math.ceil(prepare / dozen);
  const filling = prepare * fillingGrams / 1000;
  const scale = Math.max(...weights);
  const ratios = scale > 0 ? weights.map(w => w / scale) : null;
  let flavors: number[] | null = null;
  if (ratios) {
    const sum = ratios.reduce((a, b) => a + b, 0);
    const exact = ratios.map(w => prepare * w / sum);
    flavors = exact.map(Math.floor);
    const rest = prepare - flavors.reduce((a, b) => a + b, 0);
    const rank = exact.map((v, i) => ({ i, fraction: v - Math.floor(v) }))
      .filter(({ i }) => weights[i] > 0)
      .sort((a, b) => b.fraction - a.fraction || a.i - b.i);
    for (const { i } of rank.slice(0, rest)) flavors[i]++;
  }
  return { adult, child, base, prepare, dozens, order: dozens * dozen, filling, flavors };
}

export function calcularTapas(input: number, purchased: boolean, grams: number, packSize: number, fillingGrams: number) {
  const packages = purchased ? Math.floor(input) : 0;
  const units = purchased ? packages * packSize : Math.floor(input / grams);
  return { packages, units, filling: units * fillingGrams / 1000 };
}
