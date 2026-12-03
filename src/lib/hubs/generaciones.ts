import type { HubData } from './types';

/**
 * Hub de decisión — "¿De qué generación soy?"
 * Arquetipo CÁLCULO DOMINANTE: una sola cuenta manda (`answer`, sin `cases`).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * FORMATO: acá NO hay plata. Todas las filas viajan con `format: 'unit'` o
 * `'plain'` y su `unit`, y el resultado declara `format: 'plain'`. El runtime
 * hace Object.assign sobre el formato base, así que una fila sin `format`
 * propio saldría con "$" adelante. `ref` queda para la fuente, no la unidad.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const hub: HubData = {
  slug: 'fechas/generaciones',
  title: 'Generaciones por edad 2026: ¿de qué generación soy?',
  description:
    'Calculá tu generación con la edad que tenés hoy o con tu año de nacimiento. Tabla de generaciones por edad 2026: Boomers, X, Millennials, Z, Alpha y Beta.',
  silo: 'Fechas',
  siloHref: '/fechas',

  eyebrow: 'Fechas y calendario',
  h1: 'Generaciones por edad y año de nacimiento',
  lede:
    'Poné tu año de nacimiento y te decimos de qué generación sos y qué edad cumplís en 2026. Abajo tenés la tabla completa de generaciones por año y edad.',
  stamps: ['Actualizado 20-11-2026', 'Rangos Pew Research · McCrindle', '17 calculadoras adentro'],

  resultLabel: 'Tu generación',

  inputsTitle: 'Poné tu año de nacimiento',
  inputsIntro: 'El país y el sexo sólo se usan para la esperanza de vida: la generación depende únicamente del año.',
  fields: [
    { id: 'anio', label: 'Año en que naciste', type: 'number', min: 1900, max: 2026, value: 1990 },
    {
      id: 'sexo',
      label: 'Sexo (para la tabla de mortalidad)',
      type: 'select',
      value: 'f',
      options: [
        { value: 'f', label: 'Femenino' },
        { value: 'm', label: 'Masculino' },
      ],
    },
    {
      id: 'pais',
      label: 'País donde vivís',
      type: 'select',
      value: 'argentina',
      options: [
        { value: 'argentina', label: 'Argentina' },
        { value: 'chile', label: 'Chile' },
        { value: 'colombia', label: 'Colombia' },
        { value: 'espana', label: 'España' },
        { value: 'mexico', label: 'México' },
        { value: 'uruguay', label: 'Uruguay' },
        { value: 'peru', label: 'Perú' },
        { value: 'brasil', label: 'Brasil' },
        { value: 'usa', label: 'Estados Unidos' },
        { value: 'japon', label: 'Japón' },
        { value: 'global', label: 'Promedio mundial' },
      ],
    },
  ],
  fineprint:
    'Los rangos generacionales son convenciones de investigación, no categorías legales: distintos institutos corren los cortes uno o dos años. La esperanza de vida es un promedio poblacional, no un pronóstico personal.',

  chart: {
    type: 'timeline',
    title: 'La línea de las generaciones',
    caption:
      'Cada franja es un tramo de años de nacimiento. El marcador señala dónde cae tu año dentro de la línea, entre la Generación Silenciosa y la Beta.',
  },
  breakdownTitle: 'Tu año, tu generación y tu tiempo',
  breakdownIntro: 'Cada fila muestra su propia unidad junto al número. Ninguna es plata.',

  answer: {
    title: 'Cómo se define una generación',
    copy:
      'Una generación es un tramo de años de nacimiento que comparte los mismos hitos históricos y tecnológicos en la misma etapa de la vida. Los cortes más usados son los de Pew Research Center para Boomer, X, Millennial y Z, y los de Mark McCrindle para Alpha y Beta. No hay una definición legal ni un organismo que las fije.',
    yes: [
      'Generación Silenciosa: 1928–1945. Depresión, Segunda Guerra y posguerra',
      'Baby Boomer: 1946–1964. El baby boom de posguerra, la TV y el rock',
      'Generación X: 1965–1980. Analógicos de chicos, digitales de adultos',
      'Millennial (Gen Y): 1981–1996. Los primeros nativos de internet',
      'Generación Z: 1997–2012 en la tabla adoptada por este sitio',
      'Generación Alpha: 2013–2024 aquí; McCrindle usa 2010–2024',
      'Generación Beta: 2025 en adelante, todavía en formación',
    ],
    warn: [
      'Los cortes varían: Pew ubica el fin de los Millennials en 1996, pero otros institutos lo estiran hasta 1997 o 2000.',
      'Si naciste en el primer o el último año de un tramo sos "cúspide" y solés reconocerte en las dos generaciones vecinas.',
      'La tabla muestra la edad que cumplís en 2026. Para calcular por edad actual, indicá si tu cumpleaños de este año todavía no pasó.',
      'La esperanza de vida es un promedio del país y del sexo, no una predicción individual: no incorpora tu salud ni tus hábitos.',
    ],
    plazo:
      'la Generación Beta arrancó el 1 de enero de 2025 y, según la convención de McCrindle, se extiende hasta 2039.',
  },

  faq: [
    { q: '¿Qué edad tiene la Generación X en 2026?', a: 'Con el rango 1965–1980, la Generación X cumple entre 46 y 61 años en 2026. Antes del cumpleaños tiene un año menos. Por ejemplo, alguien nacido en 1977 cumple 49 y pertenece a la Generación X según este criterio.' },
    { q: '¿Los Millennials de qué año a qué año son?', a: 'Pew Research Center usa 1981–1996: cumplen entre 30 y 45 años en 2026. Millennial y Generación Y nombran esa misma cohorte. La edad exacta de hoy depende del día y mes de nacimiento.' },
    { q: '¿Qué generación empieza en 1997?', a: 'En la clasificación utilizada aquí, 1997 marca el inicio de la Generación Z. Una persona nacida ese año cumple 29 en 2026. Para este sitio cerramos el tramo en 2012; los cortes de otras fuentes pueden ser diferentes.' },
    { q: '¿De qué generación soy si tengo 29 años en 2026?', a: 'Si ya cumpliste años en 2026, naciste en 1997 y sos de la Generación Z según esta tabla. Si todavía no cumpliste, naciste en 1996 y sos Millennial. Podés calcularlo con la opción Edad actual.' },
    { q: '¿Si nací en 2010 soy Generación Z o Alpha?', a: 'Depende de la convención: esta tabla usa Z hasta 2012 y Alpha desde 2013 para evitar superposiciones. McCrindle define Alpha desde 2010 hasta 2024. Por eso una persona nacida en 2010, 2011 o 2012 puede aparecer como Z o Alpha según la tabla consultada.' },
    {
      q: '¿De qué generación soy si nací en 1990?',
      a: 'Sos Millennial, también llamada Generación Y: el tramo va de 1981 a 1996 según Pew Research Center. En 2026 cumplís 36 años; el rango generacional se asigna por el año, no por tus hábitos tecnológicos.',
    },
    {
      q: '¿A qué generación pertenezco según mi año de nacimiento?',
      a: 'Generación Silenciosa 1928–1945; Baby Boomer 1946–1964; Generación X 1965–1980; Millennial 1981–1996; Generación Z 1997–2012; Generación Alpha 2013–2024; Generación Beta desde 2025. La tabla adopta cortes editoriales sin superposiciones. Pew fundamenta los tramos hasta Millennials y el inicio de Z en 1997; McCrindle sitúa Alpha en 2010–2024, mientras aquí usamos 2013–2024 para continuar después de Z.',
    },
    {
      q: '¿Un nacido en 1996 es Millennial o Gen Z?',
      a: 'Con el criterio de Pew, 1996 es el último año Millennial y 1997 el primero de la Gen Z. Es un caso típico de "cúspide": quienes nacieron entre 1994 y 1999 suelen identificarse con las dos, y algunos autores les dan el nombre informal de Zillennials.',
    },
    {
      q: '¿Qué es la Generación Alpha y qué la Beta?',
      a: 'En esta tabla Alpha abarca 2013–2024, una adaptación para no superponerla con Z (1997–2012); McCrindle usa 2010–2024. Beta es el nombre que esa consultora propone para 2025–2039. Son convenciones, no una clasificación oficial universal.',
    },
    {
      q: '¿Quién decide dónde empieza y termina una generación?',
      a: 'Nadie con autoridad oficial. Son convenciones de investigación social: Pew Research Center fijó 1946–1964 para los Boomers a partir del pico de natalidad de posguerra y definió los cortes siguientes; Mark McCrindle nombró a Alpha y Beta. Otros institutos usan cortes distintos, por eso hay tablas que difieren en uno o dos años.',
    },
    {
      q: '¿Qué porcentaje de mi vida llevo vivido?',
      a: 'Se divide tu edad actual por la esperanza de vida de tu país y sexo. Con 36 años y una esperanza de 79,7 (mujer, Argentina) llevás recorrido el 45,2%. Es una referencia estadística poblacional: no dice nada sobre tu caso particular, y la esperanza de vida sube a medida que la persona envejece.',
    },
    {
      q: '¿Cuántas horas de vida me quedan?',
      a: 'Se toman los años que faltan hasta la esperanza de vida, se multiplican por 365,25 días y por 24 horas. Sólo unas dos terceras partes de esas horas se viven despiertas: descontando unas 8 horas de sueño por día, queda alrededor del 67% del total.',
    },
    {
      q: '¿Cuál es la esperanza de vida en Argentina?',
      a: 'Alrededor de 73,2 años para varones y 79,7 para mujeres, según las tablas de mortalidad del INDEC y las estimaciones del Banco Mundial. La brecha por sexo de unos seis años es persistente y se repite en casi todos los países de la región.',
    },
    {
      q: '¿Qué edad tengo en otros planetas?',
      a: 'La edad no es más que la cantidad de vueltas al Sol que diste, así que cambia con el período orbital de cada planeta. Mercurio tarda 88 días terrestres en dar una vuelta, así que ahí tendrías cuatro veces más años; Marte tarda 1,88 años terrestres, así que tu edad marciana es tu edad dividida por 1,88.',
    },
    {
      q: '¿Las generaciones sirven para explicar la personalidad?',
      a: 'Poco. Investigadores como Bobby Duffy y el propio Pew advierten que las diferencias dentro de una generación son mayores que las diferencias entre generaciones, y que buena parte de lo que se atribuye a la cohorte es en realidad efecto de la edad o del momento histórico. Sirven para leer contextos compartidos, no para predecir cómo es alguien.',
    },
  ],

  sources: [
    {
      name: 'Defining generations: Where Millennials end and Generation Z begins',
      url: 'https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/',
      publisher: 'Pew Research Center',
      date: '17-01-2019',
    },
    {
      name: 'Generación Alpha y Generación Beta — definición de los tramos',
      url: 'https://mccrindle.com.au/article/topic/generation-alpha/generation-alpha-defined/',
      publisher: 'McCrindle Research',
    },
    {
      name: 'Tablas abreviadas de mortalidad y esperanza de vida por sexo',
      url: 'https://www.indec.gob.ar/indec/web/Nivel4-Tema-2-24-119',
      publisher: 'INDEC',
    },
    {
      name: 'Life expectancy at birth, total (years)',
      url: 'https://data.worldbank.org/indicator/SP.DYN.LE00.IN',
      publisher: 'Banco Mundial',
    },
    {
      name: 'Planetary Fact Sheet — períodos orbitales',
      url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
      publisher: 'NASA — NSSDC',
    },
  ],

  replaces: [
    '/calculadora-generacion-perteneces',
    '/calculadora-que-generacion-sos',
    '/calculadora-expectativa-vida',
    '/calculadora-horas-vida-restantes',
    '/calculadora-vida-utilizada-porcentaje',
    '/calculadora-edad-planeta',
    '/calculadora-biorhythm',
    '/calculadora-piedra-nacimiento',
    '/calculadora-angel-guardian-fecha',
    '/calculadora-planeta-regente',
    '/calculadora-numero-camino-vida',
    '/calculadora-love-calculator',
    '/calculadora-compatibilidad-nombres',
    '/calculadora-test-lenguaje-amor',
    '/calculadora-nombre-rapper',
    '/calculadora-nombre-estrella-wars',
    '/calculadora-nombre-elfo',
  ],

  lastReviewed: '2026-12-03',
  audience: 'global',
};

/** Año de referencia del cálculo de edad (edad que cumplís durante el año). */
export const ANIO_ACTUAL = 2026;

/**
 * Tramos generacionales. Cortes de Pew Research Center (Silenciosa → Z) y de
 * McCrindle Research (Alpha y Beta).
 */
export const GENERACIONES: Array<{ nombre: string; corto: string; desde: number; hasta: number }> = [
  { nombre: 'Generación Silenciosa', corto: 'Silenciosa', desde: 1928, hasta: 1945 },
  { nombre: 'Baby Boomer', corto: 'Boomer', desde: 1946, hasta: 1964 },
  { nombre: 'Generación X', corto: 'X', desde: 1965, hasta: 1980 },
  { nombre: 'Millennial (Gen Y)', corto: 'Millennial', desde: 1981, hasta: 1996 },
  { nombre: 'Generación Z', corto: 'Z', desde: 1997, hasta: 2012 },
  { nombre: 'Generación Alpha', corto: 'Alpha', desde: 2013, hasta: 2024 },
  { nombre: 'Generación Beta', corto: 'Beta', desde: 2025, hasta: 2039 },
];

/** Esperanza de vida al nacer por país y sexo (Banco Mundial / INDEC). */
export const ESPERANZA_VIDA: Record<string, { m: number; f: number }> = {
  argentina: { m: 73.2, f: 79.7 },
  chile: { m: 77.5, f: 82.8 },
  colombia: { m: 74.1, f: 80.3 },
  espana: { m: 81.2, f: 86.3 },
  mexico: { m: 73.1, f: 78.8 },
  uruguay: { m: 74.0, f: 81.3 },
  peru: { m: 73.5, f: 78.5 },
  brasil: { m: 73.2, f: 80.2 },
  usa: { m: 76.3, f: 81.4 },
  japon: { m: 81.5, f: 87.6 },
  global: { m: 71.0, f: 76.0 },
};

/** Período orbital de Marte en años terrestres (NASA Planetary Fact Sheet). */
export const PERIODO_MARTE = 1.8809;
/** Período orbital de Mercurio en años terrestres. */
export const PERIODO_MERCURIO = 0.2408;
/** Proporción del tiempo que se vive despierto (~16 h de 24). */
export const FRACCION_DESPIERTO = 0.67;
