import type { HubData } from './types';

/**
 * Hub para EMPLEADORES de personal de casas particulares (ley 26.844).
 *
 * Cubre el día a día: sueldo por hora o mensual según la escala de la CNTCP,
 * aportes y contribuciones a ARCA/AFIP por tramo de horas, ART y las
 * provisiones de aguinaldo y vacaciones.
 *
 * ALCANCE: NO liquida el egreso. La renuncia y el despido de casas
 * particulares ya viven en /trabajo/liquidacion-final. Acá se los nombra y se
 * linkea, pero no se duplica el cálculo.
 *
 * La escala horaria y los importes de aportes/ART se IMPORTAN del módulo real
 * (src/lib/formulas/aportes-empleada-domestica-casas-particulares-empleador.ts)
 * desde la página. Nunca se copian acá: la CNTCP los mueve varias veces al año.
 */
export const hub: HubData = {
  slug: 'trabajo/empleada-domestica',
  title: 'Empleada doméstica: ¿cuánto le pago? — Sueldo y aportes 2026',
  description:
    'Calculá cuánto te sale por mes tener empleada doméstica registrada: valor hora de la escala CNTCP por categoría, con o sin retiro, sueldo mensual, aportes y contribuciones a ARCA por tramo de horas, ART y provisión de aguinaldo y vacaciones (ley 26.844).',
  silo: 'Trabajo',
  siloHref: '/trabajo',

  eyebrow: 'Guía y estimación para empleadores',
  h1: 'Empleada doméstica: ¿cuánto le pago?',
  lede:
    'El sueldo lo fija la escala de la CNTCP por categoría, por hora y según trabaje con o sin retiro. Encima va lo que pagás vos: aportes y contribuciones a ARCA según las horas semanales, la ART y las provisiones de aguinaldo y vacaciones. Partimos del caso más común y lo ajustás con tus datos.',
  stamps: ['Actualizado 03-12-2026', 'Ley 26.844 · Escala CNTCP vigente', 'Aportes según tu volante ARCA'],

  resultLabel: 'Lo que te sale por mes (costo total)',

  cases: {
    title: '¿Cómo la tenés contratada?',
    intro: 'Partimos del caso más frecuente. Si el tuyo es distinto, cambialo.',
    items: [
      {
        id: 'hora-sin-retiro',
        label: 'Por hora, sin retiro (vive en la casa)',
        hint: 'El caso más común',
        answer: 'Pagás el valor hora sin retiro de su categoría por las horas trabajadas, más aportes y ART.',
        yes: [
          'Valor hora de la escala CNTCP de su categoría, en la columna SIN RETIRO',
          'Presupuesto mensual = valor hora × horas semanales × 52/12; liquidá las horas reales',
          'Aportes y contribuciones a ARCA (ex AFIP) según el tramo de horas semanales que trabaje para vos',
          'Cuota mensual de ART: es obligatoria aunque venga pocas horas',
          'Provisión de aguinaldo (un doceavo del sueldo por mes) y de vacaciones',
        ],
        warn: [
          'La escala de la CNTCP es un PISO: podés pagar más, nunca menos',
          'Si trabaja en varias casas, cada empleador registra y aporta por sus propias horas',
          'Con menos de 16 hs semanales para vos los aportes son menores, pero no le dan obra social plena',
          'La categoría la define la tarea real, no el nombre que le pongan al puesto',
        ],
        plazo: 'la escala de la CNTCP se actualiza varias veces al año: revisá el valor hora vigente cada vez que se firma un acuerdo.',
      },
      {
        id: 'hora-con-retiro',
        label: 'Por hora, con retiro (no vive en la casa)',
        hint: 'Personal con retiro',
        answer: 'Usá la columna con retiro cuando la persona no vive en el domicilio de trabajo.',
        yes: [
          'Valor hora de la escala CNTCP en la columna CON RETIRO de su categoría',
          'La escala fija mínimos distintos por modalidad',
          'El volante de ARCA incluye ART; no la sumes dos veces',
          'Le corresponde descanso semanal de 35 horas corridas',
        ],
        warn: [
          'Caseros: el anexo publica un único mínimo sin retiro',
          'La modalidad no permite descontar alojamiento o comida del salario mínimo',
          'La jornada no puede superar 8 horas diarias ni 48 semanales, con o sin retiro',
        ],
        plazo: 'el descanso semanal es de 35 horas corridas, desde el sábado a las 13 hasta el lunes a la misma hora, salvo pacto en contrario.',
      },
      {
        id: 'mensual',
        label: 'Le pago un sueldo mensual fijo',
        hint: 'Jornada completa o monto pactado',
        answer: 'El sueldo mensual pactado nunca puede quedar por debajo del piso de la escala CNTCP.',
        yes: [
          'Podés pactar un monto mensual fijo si la jornada es estable',
          'En CABA, para más de 24 horas semanales se usa el mensual de escala proporcional a una jornada de 48 horas; fuera de CABA confirmá el criterio local',
          'La estimación separa el sueldo, la reserva para aguinaldo y el monto que ingreses para vacaciones',
          'Los aportes a ARCA siguen dependiendo de las HORAS semanales, no del monto pactado',
        ],
        warn: [
          'Si el mensual pactado queda debajo del piso de escala, la diferencia se le adeuda',
          'Un aumento de la CNTCP puede dejar tu monto fijo por debajo del piso de un mes para el otro',
          'Las horas por encima de 8 diarias o 48 semanales se pagan con recargo del 50% (100% sábados después de las 13, domingos y feriados)',
        ],
        plazo: 'el sueldo se paga hasta el cuarto día hábil del mes siguiente si es mensual, y el aguinaldo en junio y diciembre.',
      },
      {
        id: 'aportes',
        label: 'Sólo quiero saber cuánto pago de aportes',
        hint: 'ARCA + ART',
        answer: 'Los aportes de casas particulares son importes fijos por tramo de horas semanales, más la ART.',
        yes: [
          'No es un porcentaje del sueldo: es un importe fijo mensual según el tramo de horas semanales',
          'Tres tramos: menos de 12 hs, de 12 a menos de 16 hs, y 16 hs o más por semana',
          'Con 16 hs o más el aporte le da obra social plena y cómputo jubilatorio completo',
          'Se paga con el formulario de Casas Particulares en ARCA (ex AFIP), junto con la cuota de ART',
        ],
        warn: [
          'Los importes de ARCA y la cuota de ART se actualizan sin previo aviso: los de abajo son referenciales y editables',
          'La ART es obligatoria desde la primera hora, incluso con jornadas mínimas',
          'Podés deducir de Ganancias lo pagado en sueldo y contribuciones, hasta el tope de la ganancia no imponible anual',
        ],
        plazo: 'el pago de aportes vence a mediados del mes siguiente, según la terminación de tu CUIT.',
      },
    ],
  },

  inputsTitle: 'Completá lo que sepas',
  inputsIntro: 'Podés dejar los valores de ejemplo y volver después.',
  fields: [
    {
      id: 'categoria',
      label: 'Categoría del personal (CNTCP)',
      type: 'select',
      value: 'tareas-gen',
      options: [
        { value: 'tareas-gen', label: 'Tareas generales (limpieza)' },
        { value: 'cuidado-per', label: 'Asistencia y cuidado de personas' },
        { value: 'cocinera', label: 'Tareas específicas (cocina)' },
        { value: 'caseros', label: 'Caseros' },
        { value: 'supervisor', label: 'Supervisor/a' },
      ],
      help: 'La define la tarea real, no el nombre del puesto.',
    },
    { id: 'horas', label: 'Horas por semana que trabaja para vos', type: 'number', min: 1, max: 48, value: 12, suffix: 'hs/sem' },
    {
      id: 'sueldoPactado',
      label: 'Sueldo mensual pactado (si arreglaste un monto fijo)',
      prefix: '$',
      value: '0',
      thousands: true,
      help: 'Dejalo en 0 para que use el piso de la escala CNTCP.',
    },
    { id: 'antiguedad', label: 'Años de antigüedad', type: 'number', min: 0, max: 50, value: 2, suffix: 'años' },
    {
      id: 'art',
      label: 'Cuota mensual de ART',
      prefix: '$',
      value: '3.500',
      thousands: true,
      help: 'Varía por aseguradora: poné la de tu póliza.',
    },
  ],
  fineprint:
    'Es un presupuesto bruto, no un recibo ni una liquidación del sueldo neto. Ingresá el pago de ARCA (con ART) del período. Confirmá el valor vigente y posibles retenciones antes de liquidar.',

  chart: {
    type: 'stacked',
    title: 'Lo que cobra ella vs. lo que pagás vos',
    caption:
      'La barra parte el costo mensual: el sueldo de bolsillo que cobra ella y, al lado, lo que sale de tu bolsillo aparte —aportes a ARCA, ART y las provisiones de aguinaldo y vacaciones—. Ese segundo bloque es el que casi siempre se subestima.',
  },
  breakdownTitle: 'Cómo se arma lo que te sale por mes',
  breakdownIntro: 'Las barras comparan cada concepto con el rubro más grande.',

  faq: [
    {
      q: '¿Cuánto se le paga por hora a una empleada doméstica en 2026?',
      a: 'Depende de la categoría y de si trabaja con o sin retiro. La escala la fija la Comisión Nacional de Trabajo en Casas Particulares (CNTCP) y se actualiza varias veces al año: la calculadora de arriba usa el valor hora vigente de cada categoría, con tareas generales como caso base y supervisión como el más alto. Usa el anexo 5 rectificado de diciembre de 2026; para caseros el anexo sólo informa la modalidad sin retiro.',
    },
    {
      q: '¿Por qué el valor hora sin retiro es más alto que el de con retiro?',
      a: 'Sin retiro significa que la persona reside en el domicilio donde trabaja; con retiro, que no vive allí (art. 1 de la Ley 26.844). La comisión fija mínimos distintos para cada modalidad cuando la categoría los distingue. Para caseros, la escala publica un único valor.',
    },
    {
      q: '¿Cuánto pago de aportes por una empleada de casas particulares?',
      a: 'No es un porcentaje del sueldo. Son importes fijos mensuales por tramo de horas semanales: menos de 12 hs, de 12 a menos de 16 hs, y 16 hs o más. El importe total del volante de ARCA incluye ART. Revisá el período y la situación de la persona antes de usar un importe de referencia.',
    },
    {
      q: '¿Cuál es el costo total real de tener empleada doméstica registrada?',
      a: 'Para presupuestar, separá la remuneración bruta, el pago ARCA que incluye ART, una reserva mensual para aguinaldo y el monto que decidas prever para vacaciones o reemplazo. Para liquidar el costo y el neto reales, usá tu recibo y no cuentes dos veces los aportes retenidos.',
    },
    {
      q: '¿Cuántos días de vacaciones le corresponden?',
      a: 'El art. 29 de la Ley 26.844 prevé 14 días corridos para más de 6 meses y hasta 5 años, 21 para más de 5 y hasta 10, 28 para más de 10 y hasta 20 y 35 para más de 20. El art. 30 exige la regularidad allí prevista; cuando no se cumple, corresponde un día por cada 20 de trabajo efectivo. Se pagan antes de comenzar (art. 32).',
    },
    {
      q: '¿Cómo le pago el aguinaldo?',
      a: 'Los arts. 26 a 28 de la Ley 26.844 fijan el 50% de la mayor remuneración mensual devengada en el semestre y prevén el proporcional si termina el contrato. Las cuotas se pagan en la última jornada laboral de junio y de diciembre. Un doceavo del sueldo actual sirve sólo como reserva aproximada, no como liquidación.',
    },
    {
      q: '¿Cómo cobra una niñera por hora nocturna o de fin de semana?',
      a: 'La niñera encuadra en la categoría de asistencia y cuidado de personas, así que el piso es el valor hora de esa categoría. Sobre ese piso, las horas que exceden la jornada de 8 diarias o 48 semanales se pagan con un recargo del 50%, y del 100% los sábados después de las 13, domingos y feriados. En el mercado informal es habitual además un plus por más de un chico o por zona, pero eso es acuerdo entre partes, no escala.',
    },
    {
      q: 'Si la despido, ¿cuánto le tengo que pagar de indemnización?',
      a: 'Eso no entra en esta estimación, que cubre el sueldo y los aportes del día a día. El despido sin causa del régimen de casas particulares paga un mes de sueldo por año o fracción mayor a 3 meses (art. 48), preaviso (art. 42) e integración del mes (art. 43), sin tope de convenio. La liquidación del egreso —renuncia o despido— está en el hub de liquidación final.',
    },
    {
      q: '¿Qué pasa si le pago menos que la escala?',
      a: 'La escala de la CNTCP es un piso de orden público: lo que pagues de menos se le adeuda y puede reclamarse con intereses, más las multas por registración deficiente. El riesgo típico no es pagar mal a propósito, sino quedarse con un monto fijo pactado hace meses después de que la Comisión aumentó la escala.',
    },
    {
      q: '¿Puedo deducir lo que le pago de Ganancias?',
      a: 'Sí. El personal de casas particulares es deducible de Impuesto a las Ganancias: se computan el sueldo y las contribuciones patronales efectivamente pagados en el año, con tope en el monto de la ganancia no imponible anual. Para poder deducirlo necesitás tenerla registrada y los pagos hechos con el formulario correspondiente de ARCA.',
    },
    {
      q: '¿Tengo que pagar ART si viene sólo unas horas por semana?',
      a: 'Sí. La cobertura de riesgos del trabajo es obligatoria para todo el personal de casas particulares desde la primera hora contratada, sin mínimo de jornada. Usá el total que muestra ARCA para tu período, con ART incluida, sin volver a sumarla.',
    },
  ],

  sources: [
    {
      name: 'Ley 26.844 — Régimen Especial de Contrato de Trabajo para el Personal de Casas Particulares',
      url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/210000-214999/210489/norma.htm',
      publisher: 'InfoLeg',
      date: 'texto vigente',
    },
    {
      name: 'Decreto 467/2014 — reglamentación de la ley 26.844',
      url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/225000-229999/228633/norma.htm',
      publisher: 'InfoLeg',
      date: '2014',
    },
    {
      name: 'Comisión Nacional de Trabajo en Casas Particulares (CNTCP) — escala salarial vigente por categoría y zona',
      url: 'https://www.argentina.gob.ar/sites/default/files/infoleg/res7-2-430250.pdf',
      publisher: 'Ministerio de Capital Humano',
    },
    {
      name: 'Casas Particulares — aportes, contribuciones y registro del empleador',
      url: 'https://www.afip.gob.ar/casas-particulares/',
      publisher: 'ARCA (ex AFIP)',
    },
    {
      name: 'Ley 24.557 de Riesgos del Trabajo — cobertura obligatoria de ART',
      url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/25000-29999/27971/texact.htm',
      publisher: 'InfoLeg',
    },
  ],

  replaces: [
    '/calculadora-sueldo-empleada-domestica-horas-retiro',
    '/calculadora-vacaciones-empleada-casa-particular-antiguedad-dias',
    '/calculadora-ninera-hora-noche-fin-de-semana-tarifa',
    '/calculadora-indemnizacion-empleada-casa-particular-ley-26844-despido',
    '/calculadora-aportes-empleada-domestica-casas-particulares-empleador',
  ],

  lastReviewed: '2026-12-03',
  audience: 'AR',
};

/**
 * Parámetros por rama.
 *  - retiro: qué columna de la escala CNTCP usar ('con' | 'sin' | null si la
 *    rama parte de un mensual pactado).
 *  - foco: qué muestra el total ('costo' = costo total del empleador,
 *    'aportes' = sólo lo que va a ARCA + ART).
 */
export const CASE_MATH: Record<string, { retiro: 'con' | 'sin'; foco: 'costo' | 'aportes'; nota: string }> = {
  'hora-sin-retiro': {
    retiro: 'sin',
    foco: 'costo',
    nota: 'valor hora sin retiro de la escala CNTCP',
  },
  'hora-con-retiro': {
    retiro: 'con',
    foco: 'costo',
    nota: 'valor hora con retiro (incluye alojamiento y comida)',
  },
  mensual: {
    retiro: 'sin',
    foco: 'costo',
    nota: 'mensual pactado, controlado contra el piso de escala',
  },
  aportes: {
    retiro: 'sin',
    foco: 'aportes',
    nota: 'aportes y contribuciones a ARCA + ART',
  },
};

/** Semanas promedio por mes que usa la liquidación horaria del régimen. */
export const SEMANAS_MES = 4.33;

/** Días de vacaciones por antigüedad — art. 30 ley 26.844. */
export const TRAMOS_VACACIONES = [
  { hastaAnios: 5, dias: 14 },
  { hastaAnios: 10, dias: 21 },
  { hastaAnios: 20, dias: 28 },
  { hastaAnios: 999, dias: 35 },
];

/** Divisor del día de vacaciones (art. 155 LCT por analogía, dec. 467/2014). */
export const DIVISOR_VACACIONES = 25;
