export const CASAS_MES = 'Diciembre de 2026';
export const CASAS_FUENTE = 'https://www.argentina.gob.ar/sites/default/files/infoleg/res7-2-430250.pdf';
export const CASAS_ZONA = 0.31;
// Resolución CNTCP 7/2026, anexo 5 rectificado: hora con/sin retiro, mes con/sin retiro.
export const CASAS_ESCALA = [
  { key: 'supervisor', label: 'Supervisión', rates: [5002.21, 5424.50, 624013.75, 688207.61] },
  { key: 'cocinera', label: 'Tareas específicas', rates: [4770.72, 5175.33, 584026.01, 643289.43] },
  { key: 'caseros', label: 'Caseros', rates: [null, 4518.27, null, 571280.64] },
  { key: 'cuidado-per', label: 'Asistencia y cuidado de personas', rates: [4518.27, 4997.36, 571280.64, 629727.77] },
  { key: 'tareas-gen', label: 'Tareas generales', rates: [4237.25, 4518.27, 519825.60, 571280.64] },
] as const;
export function pesosCasas(n: number | null) {
  return n === null ? '—' : '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
