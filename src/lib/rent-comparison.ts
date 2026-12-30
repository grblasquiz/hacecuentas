/** ARS enteros por mes. Alquiler y expensas se ingresan juntos, una vez por período. */
export function compareRent(values: readonly number[]) {
  if (values.length !== 4 || values.some(n => !Number.isSafeInteger(n) || n < 0 || n > 999_999_999_999)) return null;
  const [income, rent, nextIncome, nextRent] = values;
  const before = income - rent;
  const after = nextIncome - nextRent;
  return { before, after, change: after - before, breakEven: nextRent + before };
}

export function parsePesos(value: string) {
  const raw = value.trim().replace(/^\$\s*/, '');
  return /^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(raw) ? Number(raw.replaceAll('.', '')) : NaN;
}
