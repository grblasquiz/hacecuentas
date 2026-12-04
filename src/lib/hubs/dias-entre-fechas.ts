import type { HubData } from './types';
import { FERIADOS_AR_2026 } from '../data/feriados-ar-2026';

/**
 * Hub de decisión — "¿Cuántos días hay entre dos fechas?"
 * Arquetipo: CÁLCULO DOMINANTE (sin `cases`, con `answer`).
 *
 * Absorbe 4 calculadoras sueltas de fechas y horas (ver `replaces`).
 */
export const hub: HubData = {
  slug: 'fechas/dias-entre-fechas',
  title: '¿Cuántos días hay entre dos fechas? Corridos, hábiles y feriados 2026',
  description:
    'Sumá o restá días corridos o de lunes a viernes a una fecha. Consultá el calendario argentino para descontar feriados y revisá qué regla aplica a tu vencimiento.',
  silo: 'Fechas',
  siloHref: '/fechas',

  eyebrow: 'Calendario y tiempo',
  h1: '¿Cuántos días hay entre dos fechas?',
  lede:
    'Elegí una fecha base y sumá o restá días corridos o de lunes a viernes. Si necesitás descontar feriados, usá el calendario de feriados y elegí el que corresponda.',
  stamps: ['Actualizado 04-12-2026', 'Feriados AR 2026 (Ley 27.399)', '4 calculadoras adentro'],

  resultLabel: 'Días entre las dos fechas',

  inputsTitle: 'Cargá el período',
  inputsIntro:
    'Las fechas van en formato día/mes/año. Los horarios son opcionales: dejalos como están si sólo querés contar días.',
  fields: [
    { id: 'desde', label: 'Fecha de inicio', type: 'date', value: '2026-07-27' },
    { id: 'hasta', label: 'Fecha de fin', type: 'date', value: '2026-12-25' },
    { id: 'horaDesde', label: 'Hora de inicio (opcional)', type: 'text', value: '09:00', help: 'Formato 24 h, por ejemplo 09:00' },
    { id: 'horaHasta', label: 'Hora de fin (opcional)', type: 'text', value: '18:30', help: 'Formato 24 h, por ejemplo 18:30' },
    {
      id: 'modo',
      label: '¿Contamos el día de fin?',
      type: 'select',
      value: 'excluir',
      options: [
        { value: 'excluir', label: 'No — diferencia entre fechas (lo habitual)' },
        { value: 'incluir', label: 'Sí — contar ambos extremos (días de licencia)' },
      ],
    },
  ],
  fineprint:
    'Los feriados se descuentan con el calendario nacional argentino 2026. Para fechas de otros años el conteo de feriados queda en cero y sólo se descuentan sábados y domingos.',

  chart: {
    type: 'bars',
    title: 'Cómo se reparte el período',
    caption:
      'La barra parte los días corridos en tres: los hábiles netos, los sábados y domingos, y los feriados o días no laborables que caen en día de semana. Los feriados salen del calendario nacional argentino 2026: si tus fechas caen fuera de ese año, ese tramo aparece en cero y el corte es sólo hábiles contra fin de semana.',
  },
  breakdownTitle: 'El período, medido de todas las formas',
  breakdownIntro: 'Cada fila es el mismo período expresado en otra unidad. Las barras comparan cada valor con el mayor.',

  answer: {
    title: 'Días corridos y días hábiles no son lo mismo.',
    copy:
      'Los días corridos cuentan todo. El modo de lunes a viernes de esta página saltea sólo sábados y domingos. Para descontar feriados, usá el calendario que corresponde a tu caso.',
    yes: [
      'Días corridos: todos los días del calendario, incluidos fines de semana y feriados',
      'Modo de lunes a viernes: no descuenta feriados ni días no laborables.',
      'Calendario de feriados: ofrece el modo nacional, el que incluye los días no laborables turísticos y el bancario.',
      'El día de la semana de la fecha que resulta de sumar o restar el plazo.',
    ],
    warn: [
      'En el procedimiento administrativo nacional suelen contar los días hábiles administrativos, desde el día siguiente a la notificación, con las excepciones que correspondan.',
      'Para plazos judiciales, provinciales o bancarios, verificá las reglas y el calendario de la autoridad correspondiente.',
      'No des por hecho que un vencimiento en sábado, domingo o feriado se traslada.',
      'Los años bisiestos suman un 29 de febrero: usar “meses × 30” para períodos largos te desvía varios días',
    ],
    plazo:
      'Revisá la norma del trámite o el contrato. El cómputo civil cuenta días corridos por defecto (Código Civil y Comercial, art. 6); el procedimiento administrativo nacional cuenta días hábiles administrativos salvo excepción (Ley 19.549, art. 1 bis, inc. g).',
  },

  faq: [
    {
      q: '¿Cuántos días corridos hay entre dos fechas?',
      a: 'Para calcular la diferencia, restá la fecha inicial a la final: del 1 al 10 hay 9 días de diferencia. Si necesitás contar ambas fechas, hay 10 días. Revisá qué extremos incluye la regla que estás aplicando.',
    },
    {
      q: '¿Qué diferencia hay entre días corridos y contar de lunes a viernes?',
      a: 'Los días corridos incluyen sábados, domingos y feriados. El modo de lunes a viernes de esta calculadora sólo saltea sábados y domingos, aunque alguno de los días de semana sea feriado.',
    },
    {
      q: '¿Dónde puedo contar días hábiles descontando feriados?',
      a: 'En la página Feriados podés elegir el calendario nacional, el que incluye los días no laborables turísticos o el bancario. Para plazos judiciales, administrativos o provinciales, verificá el calendario específico del organismo.',
    },
    {
      q: '¿El 7 y el 8 de diciembre de 2026 son feriados nacionales?',
      a: 'El lunes 7 es día no laborable con fines turísticos. El martes 8 es feriado nacional por la Inmaculada Concepción de María. El calendario bancario del BCRA excluye ambos días.',
    },
    {
      q: '¿Un plazo que vence en día inhábil pasa al día hábil siguiente?',
      a: 'No hay una regla única. En el cómputo civil los días inhábiles se incluyen, salvo que la ley o las partes dispongan otro criterio (Código Civil y Comercial, art. 6). En el procedimiento administrativo nacional se cuentan días hábiles administrativos, salvo excepción (Ley 19.549, art. 1 bis, inc. g). Revisá la regla aplicable al trámite o contrato.',
    },
    {
      q: '¿Se pueden usar dos horas de gracia para presentar un escrito?',
      a: 'El art. 25, inc. d, del Decreto 1759/1972 contempla las primeras dos horas de atención del día hábil inmediato para ciertos escritos presentados en la oficina correspondiente. No cuentes con esa prórroga en Trámites a Distancia (TAD) ni en otros sistemas que reciben documentación las 24 horas. Revisá la regla de tu presentación.',
    },
    {
      q: '¿Se cuenta el día inicial de un plazo?',
      a: 'En el cómputo civil de plazos en días, el día fijado como inicio se excluye. Para el procedimiento administrativo nacional, el cómputo generalmente parte del día siguiente a la notificación. Verificá siempre si rige una regla especial.',
    },
  ],

  sources: [
    {
      name: 'Código Civil y Comercial de la Nación, art. 6',
      url: 'https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion',
    },
    {
      name: 'Ley 19.549, art. 1 bis, inc. g',
      url: 'https://www.argentina.gob.ar/normativa/nacional/ley-19549-22363/actualizacion',
    },
    {
      name: 'Decreto 1759/1972, art. 25, inc. d',
      url: 'https://www.argentina.gob.ar/normativa/nacional/21715/actualizacion',
    },
    {
      name: 'Calendario oficial de feriados y días no laborables',
      url: 'https://www.argentina.gob.ar/feriados',
    },
    {
      name: 'BCRA: feriados bancarios 2026',
      url: 'https://www.bcra.gob.ar/consulta-feriados-bancarios-2026/',
    },
  ],

  replaces: [
    '/dias-entre-dos-fechas',
    '/calculadora-de-horas',
    '/calculadora-que-dia-de-la-semana',
    '/sumar-restar-horas-minutos',
    // Absorbidas en el cierre del catálogo (27-07-2026): ya no existen como calc suelta.
    '/calculadora-aniversario-pareja',
    '/calculadora-dias-juntos-pareja',
  ],

  lastReviewed: '2026-12-04',
  audience: 'AR',
};

/**
 * Fechas ISO no laborables (feriados + puentes + no laborables) del calendario
 * nacional argentino 2026. Se serializa al cliente para el compute() del hub.
 */
export const FERIADOS_ISO: string[] = FERIADOS_AR_2026.map((f) => f.fecha);
