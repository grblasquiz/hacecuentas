export type UvaPoint = { fecha: string; valor: number };

const argentinaDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Argentina/Buenos_Aires',
  year: 'numeric', month: '2-digit', day: '2-digit',
});

export function effectiveUvaRows(rows: UvaPoint[], now = new Date()): UvaPoint[] {
  const today = argentinaDate.format(now);
  return rows
    .filter((row) => /^\d{4}-\d{2}-\d{2}$/.test(row?.fecha) &&
      row.fecha <= today && Number.isFinite(row.valor) && row.valor > 0)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
}
