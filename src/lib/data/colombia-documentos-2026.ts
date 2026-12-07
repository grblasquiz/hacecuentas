/** COP; fuentes oficiales consultadas el 7/12/2026.
 * Resolución Cancillería 03969/2026, tabla de costos; Registraduría 1500/2026;
 * Migración Colombia 0599/2026. No suponer tarifas departamentales ni exenciones.
 */
export const PASAPORTE_2026 = {
  bogota: { ordinario: 116_600, ejecutivo: 256_400, impuestoTimbre: 79_000 },
} as const;
export const CEDULA_2026 = {
  digital: 76_100,
  amarilla: 67_350,
  extranjeriaGeneral: 294_000,
} as const;
export const DOCUMENTOS_CO_SOURCES = {
  passport: 'https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago',
  passportFaq: 'https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes',
  cedula: 'https://www.registraduria.gov.co/tarifas-vigentes.html',
  digital: 'https://www.registraduria.gov.co/Cedula-digital-Primera-vez-7585.html',
  foreign: 'https://www.migracioncolombia.gov.co/tramites-y-servicios/tramites-generales/cedula-de-extranjeria',
} as const;

export function passportCost(tipo: string, lugar: string, cargo?: unknown) {
  const ejecutivo = tipo === 'ejecutivo' || tipo === 'executive';
  const bogota = lugar === 'bogota' || !lugar;
  const libreta = ejecutivo ? PASAPORTE_2026.bogota.ejecutivo : PASAPORTE_2026.bogota.ordinario;
  const timbre = PASAPORTE_2026.bogota.impuestoTimbre;
  const base = libreta + timbre;
  const hasCargo = cargo !== '' && cargo !== null && cargo !== undefined;
  const estampillas = bogota ? 0 : hasCargo ? Number(cargo) : null;
  if (estampillas !== null && (!Number.isFinite(estampillas) || estampillas < 0 || !Number.isInteger(estampillas))) {
    throw new Error('Ingresá los cargos departamentales confirmados en pesos enteros, sin valores negativos.');
  }
  return { libreta, timbre, base, estampillas, total: estampillas === null ? null : base + estampillas,
    entrega: bogota ? '24–48 horas' : '48 horas; confirmar sede', paginas: ejecutivo ? 48 : 32 };
}

export function cedulaCost(tipo: string, formato: string, edad: number) {
  const digital = formato !== 'amarilla';
  const validity = digital ? '10 años (digital)' : 'Amarilla vigente';
  const base = { costo: null as number|null, entrega: 'Consultar sede', vigencia: 'Consultar documento', requisito: 'Confirmar el trámite con la entidad', cita: 'Según sede', nota: '', aplica: true };
  if (!Number.isFinite(edad) || edad < 0 || edad > 120) throw new Error('Ingresá una edad válida entre 0 y 120 años.');
  if (tipo === 'extranjeria') {
    if (edad < 7) return { ...base, aplica: false, nota: 'De 0 a 6 años corresponde registro de visa, no cédula de extranjería.' };
    return { ...base, costo: CEDULA_2026.extranjeriaGeneral, entrega: '10 días hábiles desde el pago', vigencia: 'Según visa y documento', requisito: 'Pasaporte, visa y formulario FUT', cita: 'Previa', nota: 'Tarifa general de expedición inicial. Hay tarifas especiales y exenciones según nacionalidad y caso; confirmar con Migración Colombia.' };
  }
  if (edad < 18) return { ...base, aplica: false, nota: 'La cédula de ciudadanía se tramita desde los 18 años. Para menores corresponde el documento de identificación según edad.' };
  if (tipo === 'primera_vez') return { ...base, costo: 0, vigencia: '10 años (digital)', requisito: 'Registro civil o tarjeta de identidad y enrolamiento presencial', cita: 'Sin cita, primera vez digital', nota: 'Primera vez al cumplir los 18 años: gratuita, según Registraduría.' };
  if (tipo === 'duplicado' || tipo === 'rectificacion') return { ...base, costo: digital ? CEDULA_2026.digital : CEDULA_2026.amarilla, vigencia: validity, requisito: tipo === 'duplicado' ? 'Verificar identificación y requisitos del duplicado' : 'Documentación que respalde la rectificación', nota: 'Tarifa nacional según formato. La disponibilidad del formato depende del trámite; confirmar con Registraduría. No se calcula un nuevo vencimiento por duplicado.' };
  return { ...base, nota: 'La tarifa depende del motivo y formato de renovación. No se presupone un valor; consultá el trámite oficial.' };
}
