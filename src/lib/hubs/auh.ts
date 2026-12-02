import type { HubData } from './types';
import { ASIGNACIONES_DIC_2026 as A } from '../data/asignaciones-anses-diciembre-2026';

// Escalas de diciembre 2026, zona general. SUAF según Anexo I.
export const ASIGNACIONES = { ...A, tramos: A.suaf.tramos, topeIgf: A.suaf.topeIgf };
export const CASE_MATH = ASIGNACIONES;

const fmtArs = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

/** Texto del disclaimer YMYL (getCalculatorDisclaimer, dominio 'general'). */
const DISCLAIMER =
  'Resultado estimado a partir de los datos ingresados. Verificá los supuestos y la fuente indicada si lo usás para una decisión importante.';

export const hub: HubData = {
  slug: 'familia/asignaciones-anses',
  title: 'AUH y asignaciones familiares: ¿cuánto cobro? — Montos, tramos y el 20% de la Libreta',
  description:
    'Cuánto paga ANSES por hijo según tu situación: AUH si no tenés trabajo registrado, asignación familiar por tramo de ingreso si estás en blanco, cómo se acredita el 20% de AUH, la ayuda escolar y el Complemento Leche.',
  silo: 'Familia',
  siloHref: '/familia',

  eyebrow: 'Guía ANSES · asignaciones',
  h1: 'AUH y asignaciones familiares: ¿cuánto cobro?',
  lede:
    'ANSES paga por un hijo de formas distintas y por ventanillas distintas, y de ahí viene casi toda la confusión: sin trabajo registrado puede corresponder AUH, y el 20% se acredita al validar los requisitos; si estás en blanco cobrás asignación familiar y el monto baja a medida que sube el ingreso del grupo. Elegí tu caso y mirá el número que te toca.',
  stamps: [
    `AUH ${fmtArs(ASIGNACIONES.auhGeneral)} por hijo`,
    `Cobro mensual ${fmtArs(ASIGNACIONES.auhGeneral * 0.8)} (80%)`,
    `Retenido ${fmtArs(ASIGNACIONES.auhGeneral * ASIGNACIONES.pctRetenido)}`,
    `AUH con CUD ${fmtArs(ASIGNACIONES.auhDiscapacidad)}`,
    '5 calculadoras adentro',
  ],

  resultLabel: 'Lo que cobrás por mes',

  cases: {
    title: '¿Cuál es tu situación?',
    intro:
      'Partimos del caso más consultado: si no hay trabajo registrado, puede corresponder AUH. Si trabajás en blanco, si estás por presentar la Libreta o si estás embarazada, cambialo: el monto se calcula distinto.',
    items: [
      {
        id: 'auh',
        label: 'No tengo trabajo registrado',
        hint: 'AUH — el caso más frecuente',
        answer:
          'Si reunís los requisitos de AUH, el 80% es el pago mensual habitual. ANSES acredita el resto al validar los requisitos.',
        yes: [
          'El monto bruto por cada hijo, con y sin Certificado Único de Discapacidad',
          'Cuánto te depositan realmente por mes (el 80%)',
          'Cuánto se te acumula retenido y cuándo se libera',
          'Qué datos revisar antes de consultar tu liquidación',
        ],
        warn: [
          DISCLAIMER,
          'La AUH se paga por cada hijo que cumpla los requisitos, sin tope de cantidad',
          'Los topes de ingreso de SUAF no se usan para calcular AUH',
          'La AUH es incompatible con cobrar asignación familiar (SUAF) por el mismo hijo: es una o la otra, no las dos',
        ],
        plazo:
          'se cobra por el calendario de ANSES según la terminación del DNI; el alta se puede pedir en cualquier momento del año.',
      },
      {
        id: 'suaf',
        label: 'Trabajo registrado en relación de dependencia',
        hint: 'SUAF — el monto depende del ingreso',
        answer:
          'Con trabajo registrado cobrás asignación familiar por hijo, y el monto baja por tramos a medida que sube el ingreso del grupo familiar.',
        yes: [
          'En qué tramo de ingreso cae tu grupo familiar',
          'Cuánto se cobra por hijo en ese tramo',
          'El total mensual por todos tus hijos',
          'Si el ingreso del grupo pasó el tope y dejaste de cobrar',
        ],
        warn: [
          DISCLAIMER,
          'El ingreso que mira ANSES es el del GRUPO familiar (IGF), no sólo el tuyo: sumá los dos sueldos de la pareja',
          'El tramo 1 paga casi cinco veces más que el tramo 4: un aumento de sueldo puede hacerte perder más asignación de lo que ganás',
          'La asignación por hijo con discapacidad no tiene tope de ingresos: se cobra en cualquier tramo',
        ],
        plazo:
          'el tramo se recalcula cuando ANSES actualiza el IGF del grupo; si cambiaste de trabajo o de ingreso, actualizá los datos en Mi ANSES para no cobrar de menos.',
      },
      {
        id: 'libreta',
        label: 'Cobro AUH y quiero el 20% retenido',
        hint: 'Libreta AUH: vacunas, salud y escuela',
        answer:
          'El 20% se acredita al verificar salud, vacunación y, desde los 5 años, escolaridad. Si faltan datos, consultá por la Libreta.',
        yes: [
          'Cuánto te retienen por mes y cuánto llevás acumulado',
          'Una estimación ilustrativa del 20% pendiente',
          'Qué te van a pedir: vacunas del Calendario Nacional, controles de salud y certificado de alumno regular',
        ],
        warn: [
          DISCLAIMER,
          'La estimación valúa todos los meses retenidos al monto vigente hoy. El pago real se liquida con el valor que tenía la AUH en cada mes retenido, así que si hubo aumentos va a salir algo menos',
          'La Libreta exige el esquema de vacunación del Calendario Nacional completo para la edad del chico: si faltan dosis, no se acredita el pago',
          'Desde los 5 años también hay que acreditar la escolaridad. ANSES puede usar registros oficiales',
        ],
        plazo:
          'si ANSES no dispone de los datos o necesitás reclamar, consultá en Mi ANSES por la Libreta. No hay un mes único garantizado de cobro.',
      },
      {
        id: 'escolar',
        label: 'Empieza el ciclo lectivo',
        hint: 'Ayuda escolar anual',
        answer:
          'La ayuda escolar anual es un pago único por hijo escolarizado al inicio del ciclo lectivo, aparte de la asignación mensual.',
        yes: [
          'El monto por hijo escolarizado',
          'El total por todos tus hijos en edad escolar',
          'Cómo se suma a lo que ya cobrás por mes',
        ],
        warn: [
          DISCLAIMER,
          'Es un pago ÚNICO anual, no un monto mensual: no lo sumes doce veces',
          'Requiere presentar el certificado de alumno regular; sin eso ANSES no lo liquida',
          'El importe se actualiza en marzo de cada ciclo lectivo: verificá el vigente en anses.gob.ar antes de contar con el número',
        ],
        plazo:
          'se paga al inicio del ciclo lectivo y el certificado escolar se puede cargar durante el año en Mi ANSES; se liquida cuando queda acreditado.',
      },
      {
        id: 'embarazo',
        label: 'Estoy embarazada o tengo un hijo menor de 5',
        hint: 'Prenatal + Complemento Leche',
        answer:
          'En el embarazo se cobra la asignación prenatal, y el Complemento Leche se paga según las reglas del Plan 1000 Días.',
        yes: [
          'El monto de la asignación prenatal, que equivale a la asignación por hijo de tu situación',
          'El Complemento Leche mensual',
          'El total mensual mientras dura el beneficio',
        ],
        warn: [
          DISCLAIMER,
          'El prenatal se cobra desde el tercer mes de embarazo y hay que inscribirse: no se otorga solo',
          'El Complemento Leche exige los controles médicos al día, igual que la Libreta',
          'La AUE es distinta del prenatal contributivo. Su 20% se acredita con el fin del embarazo y los controles requeridos, no con la Libreta AUH',
        ],
        plazo:
          'consultá el trámite de AUE o prenatal en Mi ANSES según tu situación.',
      },
    ],
  },

  inputsTitle: 'Tus datos familiares',
  inputsIntro:
    'Cada rama usa sólo los campos que le sirven. El ingreso del grupo familiar es la suma de todos los ingresos registrados de la casa, no sólo el tuyo.',
  fields: [
    { id: 'hijos', label: 'Cantidad de hijos a cargo', type: 'number', min: 0, max: 15, suffix: 'hijos', value: 2 },
    {
      id: 'hijosCud',
      label: 'De esos, con Certificado Único de Discapacidad',
      type: 'number',
      min: 0,
      max: 15,
      suffix: 'hijos',
      value: 0,
      help: 'Los hijos con CUD cobran un monto mucho mayor y no tienen tope de cantidad.',
    },
    {
      id: 'ingreso',
      label: 'Ingreso mensual del grupo familiar',
      prefix: '$',
      value: '900000',
      thousands: true,
      help: 'IGF: la suma de los ingresos registrados de todo el grupo. Define el tramo de la asignación familiar y el acceso a la AUH.',
    },
    {
      id: 'integrantes',
      label: 'Integrantes del grupo familiar',
      type: 'number',
      min: 1,
      max: 15,
      suffix: 'personas',
      value: 4,
      help: 'Se usa para el tope de ingreso de la AUH: el tope sube por cada integrante.',
    },
    {
      id: 'mesesRetenidos',
      label: 'Meses con el 20% retenido',
      type: 'number',
      min: 1,
      max: 12,
      suffix: 'meses',
      value: 12,
      help: 'Meses cuyo 20% aún figura pendiente en Mi ANSES.',
    },
    {
      id: 'bono',
      label: '¿ANSES está pagando bono de refuerzo?',
      type: 'select',
      value: 'no',
      options: [
        { value: 'no', label: 'No / no sé' },
        { value: 'si', label: 'Sí, hay bono vigente' },
      ],
      help: 'El bono se paga por hijo y no sufre la retención del 20%. ANSES lo activa por decreto, mes a mes.',
    },
  ],
  fineprint:
    'Resultado estimado a partir de los datos ingresados. Verificá los supuestos y la fuente indicada si lo usás para una decisión importante. Los montos de ANSES se actualizan todos los meses por movilidad: confirmá el valor vigente en anses.gob.ar antes de tomar una decisión con esta plata.',

  chart: {
    type: 'donut',
    title: 'Cómo se reparte lo que te corresponde',
    caption:
      'Muestra qué parte del total te llega efectivamente cada mes y qué parte queda retenida o se paga aparte. En la AUH la porción retenida es real: son tus pesos, que se acredita cuando ANSES valida los requisitos.',
  },
  breakdownTitle: 'El monto, número por número',
  breakdownIntro:
    'Las barras comparan cada valor con el mayor del listado. Fijate la unidad de cada fila: hay pesos, cantidades de hijos y meses.',

  faq: [
    {
      q: '¿Cuánto es la AUH por hijo?',
      a: `En diciembre de 2026, zona general, la AUH es de ${fmtArs(ASIGNACIONES.auhGeneral)} brutos por hijo sin discapacidad, y ${fmtArs(ASIGNACIONES.auhDiscapacidad)} por hijo con Certificado Único de Discapacidad. De ese bruto ANSES deposita el 80% todos los meses —${fmtArs(ASIGNACIONES.auhGeneral * 0.8)} por hijo— y el 20% se acredita al validar los requisitos. En menores de 5, ANSES puede liquidarlo junto con el pago mensual si ya los validó. Los montos se actualizan mensualmente por movilidad, así que conviene confirmar el vigente.`,
    },
    {
      q: '¿Por qué me depositan menos AUH de lo que dice la noticia?',
      a: "El bruto incluye el 80% mensual habitual y el 20% restante. Para AUH general de diciembre de 2026, el 20% es $32.615 por hijo. ANSES lo acredita al validar los requisitos.",
    },
    {
      q: '¿Qué pide la Libreta AUH?',
      a: "Se verifican salud y vacunas y, desde los 5 años, también escolaridad. ANSES puede usar registros oficiales. Si faltan datos o necesitás reclamar, revisá cómo presentar la Libreta en Mi ANSES.",
    },
    {
      q: '¿Cuándo se cobra el 20% retenido?',
      a: "No hay un mes único garantizado. El pago toma el valor de cada mes pendiente, no el importe actual. Desde el 1 de noviembre de 2026 ANSES puede validar escolaridad con sus datos para reservas puestas al pago desde esa fecha.",
    },
    {
      q: '¿Cuál es la diferencia entre AUH y asignación familiar?',
      a: 'La AUH es para quien no tiene trabajo registrado: monotributistas sociales, trabajadores de casas particulares, informales y desocupados. La asignación familiar (SUAF) es para el trabajador en relación de dependencia y el monotributista, y su monto depende del tramo de ingreso del grupo familiar. Son incompatibles por el mismo hijo: se cobra una o la otra. Cuando alguien de la casa entra en blanco, ANSES suele migrar el beneficio automáticamente.',
    },
    {
      q: '¿Cuánto se cobra de asignación familiar según el sueldo?',
      a: `Para trabajo registrado y zona general, en diciembre de 2026, por tramos de ingreso del grupo familiar (IGF): hasta ${fmtArs(ASIGNACIONES.tramos[0].limite)} se cobran ${fmtArs(ASIGNACIONES.tramos[0].asignacion)} por hijo; hasta ${fmtArs(ASIGNACIONES.tramos[1].limite)}, ${fmtArs(ASIGNACIONES.tramos[1].asignacion)}; hasta ${fmtArs(ASIGNACIONES.tramos[2].limite)}, ${fmtArs(ASIGNACIONES.tramos[2].asignacion)}; y hasta ${fmtArs(ASIGNACIONES.tramos[3].limite)}, ${fmtArs(ASIGNACIONES.tramos[3].asignacion)}. El tope individual es ${fmtArs(A.suaf.topeIndividual)}. Los topes no aplican para hijo con discapacidad, que usa una escala aparte. El tramo 1 paga casi cinco veces más que el tramo 4.`,
    },
    {
      q: '¿Qué ingreso mira ANSES para el tramo?',
      a: 'El ingreso del grupo familiar completo (IGF), no el tuyo solo. Suma los ingresos registrados de ambos integrantes de la pareja. Además hay un tope individual: si alguien supera el límite, queda excluida la asignación ordinaria aunque la suma esté dentro del tope grupal. Esto no excluye la asignación por discapacidad. Es la razón por la que un aumento de sueldo a veces termina costando plata.',
    },
    {
      q: '¿Hasta cuántos hijos paga la AUH?',
      a: `La AUH se paga por cada hijo que reúna los requisitos, sin tope de cantidad. Para hijos con discapacidad no hay límite de edad si cumplen los requisitos y tienen autorización de ANSES. En SUAF, la asignación por discapacidad usa una escala aparte sin los topes ordinarios.`,
    },
    {
      q: '¿Cuánto es la ayuda escolar anual?',
      a: `Es un pago único por hijo escolarizado al inicio del ciclo lectivo, con una base general de ${fmtArs(A.ayudaEscolar)} por hijo, más un refuerzo por única vez que lleva el total a ${fmtArs(A.pisoAyudaEscolarCiclo2026)} para el ciclo 2026 cuando corresponde. Se cobra tanto con AUH como con asignación familiar, y requiere presentar el certificado de alumno regular. El refuerzo no es mensual ni se cobra dos veces por el mismo ciclo.`,
    },
    {
      q: '¿Qué es el Complemento Leche de ANSES?',
      a: `Es un pago mensual del Plan 1000 Días para titulares de AUE y AUH durante el embarazo y hasta el mes en que el hijo cumple 3 años. Consultá la liquidación vigente en Mi ANSES → Hijos → Mis Asignaciones.`,
    },
    {
      q: '¿La AUH se puede cobrar estando embarazada?',
      a: "Si cumplís los requisitos, la Asignación por Embarazo (AUE) paga el 80% mensual desde la semana 12 hasta el fin del embarazo. El 20% acumulado exige acreditar los controles y el fin del embarazo. No se usa la Libreta AUH.",
    },
    {
      q: '¿La AUH usa los mismos topes de ingreso que SUAF?',
      a: 'No. La tabla de rangos e ingreso del grupo familiar corresponde a SUAF. Para AUH, ANSES evalúa principalmente la situación laboral y previsional, la residencia y los datos del grupo familiar; un monto de ingreso aislado no alcanza para decidir el acceso. Confirmalo en Mi ANSES antes de modificar el beneficio.',
    },
    {
      q: '¿El bono previsional de $70.000 se paga con la AUH?',
      a: 'No. El Decreto 824/2026 incluye jubilaciones y pensiones contributivas, PUAM y pensiones no contributivas; no incluye AUH ni AUE. Por eso el bono no se suma en esta calculadora.',
    },
  ],

  sources: [
    { name: 'Resolución ANSES 328/2026 · cuadros de diciembre', url: A.fuente },
    { name: 'Resolución ANSES 508/2026 · acreditación de AUH', url: 'https://www.argentina.gob.ar/normativa/nacional/norma-430200/texto' },
    { name: 'Resolución ANSES 290/2026 · validación escolar', url: 'https://www.boletinoficial.gob.ar/detalleAviso/primera/348233/20260930' },
    {
      name: 'Asignación Universal por Hijo — montos y requisitos',
      url: 'https://www.anses.gob.ar/asignacion-universal-por-hijo',
      publisher: 'ANSES',
    },
    {
      name: 'Libreta AUH — cómo presentarla',
      url: 'https://www.anses.gob.ar/tramite/libreta-auh',
      publisher: 'ANSES',
    },
    {
      name: 'Asignaciones familiares para trabajadores en relación de dependencia (SUAF)',
      url: 'https://www.anses.gob.ar/asignaciones-familiares-para-trabajadores-en-relacion-de-dependencia',
      publisher: 'ANSES',
    },
    {
      name: 'Ayuda escolar anual',
      url: 'https://www.anses.gob.ar/prestacion/ayuda-escolar-anual',
      publisher: 'ANSES',
    },
    {
      name: 'Ley 24.714 — Régimen de Asignaciones Familiares',
      url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/40000-44999/40416/texact.htm',
      publisher: 'InfoLeg',
      date: 'texto ordenado vigente',
    },
    {
      name: 'DNU 274/2024 — movilidad mensual por IPC',
      url: 'https://www.boletinoficial.gob.ar/detalleAviso/primera/305691',
      publisher: 'Boletín Oficial',
      date: '26-03-2024',
    },
    {
      name: 'Calendario Nacional de Vacunación',
      url: 'https://www.argentina.gob.ar/salud/vacunas/calendario',
      publisher: 'Ministerio de Salud de la Nación',
    },
  ],

  replaces: [
    '/calculadora-asignacion-universal-hijo-auh-2026-monto',
    '/calculadora-auh-libreta-20-por-ciento-retenido-cobro',
    '/calculadora-asignacion-familiar-empleado-registrado-anses',
    '/calculadora-asignacion-familiar-anses-2026-tramos-ingreso',
    '/calculadora-ayuda-escolar-anual-asignacion',
    '/calculadora-anses-complemento-leche-maternidad',
    // Absorbida SÓLO por URL: es el Calendario Nacional de Vacunación, no una
    // asignación. Comparte "ANSES" en el slug porque la Libreta AUH exige las
    // vacunas al día, y el hub lo cubre en la rama "libreta" y en la FAQ, pero
    // no calcula ningún monto de vacunas.
    '/calculadora-vacuna-calendario-nacional-anses',
  ],

  lastReviewed: '2026-07-27',
  audience: 'AR',
};
