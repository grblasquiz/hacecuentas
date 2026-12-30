import type { HubData } from './types';

export const hub: HubData = {
  slug: 'auto/tramites',
  title: 'Trámites del auto 2026: transferencia, patentamiento, licencia y multas',
  description:
    'Cuánto sale cada trámite del auto en Argentina: transferir un usado, patentar un 0km, sacar o renovar la licencia de conducir y pagar una multa. Arancel DNRPA, sellos provinciales, formularios y gestoría, con el desglose de quién cobra qué.',
  silo: 'Auto',
  siloHref: '/auto',

  eyebrow: 'Guía y estimación de costos',
  h1: 'Transferencia, licencia y multas: ¿cuánto sale cada trámite?',
  lede:
    'Para transferir o patentar un auto, distinguí el arancel registral nacional del impuesto de Sellos de la jurisdicción y de otros cargos. La estimación muestra componentes y no reemplaza la liquidación oficial.',
  stamps: ['Transferencia y 0 km revisados 30-12-2026', 'DNRPA · Ley 24.449 · sellos provinciales', '7 calculadoras adentro'],

  resultLabel: 'Componentes estimados del trámite',

  cases: {
    title: '¿Qué trámite estás haciendo?',
    intro: 'Partimos de la transferencia, que es la consulta más frecuente. Si el tuyo es otro, cambialo.',
    items: [
      {
        id: 'transferir',
        label: 'Transferir un auto usado',
        hint: 'El trámite más consultado',
        answer: 'La transferencia común tiene un arancel registral del 1% (0,8% por RUNA si corresponde), con mínimo en MRPA, más el impuesto de Sellos y otros cargos aplicables.',
        yes: [
          'Arancel nacional: 1% en Registro Seccional (mínimo 32 MRPA), o 0,8% por RUNA (mínimo 26 MRPA), cuando esa vía esté habilitada',
          'Impuesto de Sellos según jurisdicción y base imponible; CABA 3% en compraventa general de usados en 2026 y 2027',
          'Verificación policial cuando corresponda, documentación del vehículo e informe de dominio',
          'El arancel general incluye envío de legajo y alta o baja impositiva por cambio de radicación; otros cargos se verifican aparte',
        ],
        warn: [
          'Para el arancel nacional considerá la tabla de valuación DNRPA y el valor declarado; se aplica el mayor que corresponda. Sellos puede tener otra base',
          'Consultá deudas, patentes e infracciones antes de comprar: en RUNA Ciudadano son obligaciones separadas del trámite nacional',
          'La gestoría es opcional; pedí cotización y confirmá qué incluye',
          'Sin la transferencia hecha, las multas y la responsabilidad civil siguen cayendo en el vendedor',
        ],
        plazo:
          'la guía oficial de transferencia indica 30 días desde la firma del formulario 08; verificá los requisitos antes del trámite.',
      },
      {
        id: 'patentar',
        label: 'Patentar un 0km',
        hint: 'Inscripción inicial DNRPA',
        answer: 'Inscribir un 0 km común tiene un arancel del 1% (0,8% por RUNA si corresponde), con mínimo en MRPA, más Sellos y otros cargos aplicables.',
        yes: [
          'Arancel nacional del 1% (mínimo 52 MRPA), o 0,8% por RUNA (mínimo 42 MRPA) cuando esté habilitado',
          'Impuesto de Sellos según jurisdicción: CABA 3% en autos nuevos en 2026 y 2027',
          'Placas, cédula y título están incluidos en el arancel general de inscripción inicial según su modalidad',
          'Lo suele gestionar la concesionaria, pero lo pagás vos y va aparte del precio de lista',
        ],
        warn: [
          'El precio de lista publicado casi nunca incluye gastos de patentamiento: preguntá el total antes de señar',
          'Confirmá la base, la alícuota y las exenciones aplicables con tu jurisdicción; no se presupone una tasa para otras provincias',
          'Si vas a radicar el auto en otra provincia que la del concesionario, los sellos se pagan en la de radicación',
        ],
        plazo:
          'la inscripción inicial se presenta dentro de los plazos que fija la concesionaria; sin ella no podés circular con chapas definitivas.',
      },
      {
        id: 'licencia',
        label: 'Sacar o renovar la licencia',
        hint: 'Categorías A a E',
        answer: 'Una licencia nueva categoría B ronda los $40.000; las categorías profesionales pagan un recargo.',
        yes: [
          'Arancel municipal del trámite: cambia si es licencia nueva, renovación, duplicado o ampliación',
          'Recargo por categoría: la C (carga) y la D (transporte de pasajeros) exigen exámenes extra',
          'Curso teórico obligatorio, examen psicofísico y examen práctico',
          'Certificado de Legalidad de la ANSV, que se emite al terminar el trámite',
        ],
        warn: [
          'El arancel lo fija cada municipio: dos ciudades vecinas pueden diferir bastante',
          'Las categorías profesionales piden además libreta sanitaria y antecedentes penales',
          'La vigencia es de 5 años para la primera licencia y baja a 3 o 1 año a partir de los 65',
          'Si tenés multas firmes impagas en el sistema, el municipio puede frenarte la renovación',
        ],
        plazo:
          'podés renovar desde 180 días antes del vencimiento; vencida, hay que rendir de nuevo el examen teórico.',
      },
      {
        id: 'multa',
        label: 'Pagar una multa',
        hint: 'Unidades Fijas y puntos',
        answer: 'La multa se mide en Unidades Fijas: el monto es la cantidad de UF por el valor vigente de la UF.',
        yes: [
          'Cantidad de Unidades Fijas de la infracción según la Ley 24.449 y su decreto reglamentario',
          'Valor de la UF vigente en tu jurisdicción, atado al precio de la nafta premium',
          'Puntos que se descuentan del Scoring: son 20 y a los 20 te suspenden la licencia',
          'Descuento por pago voluntario, que en la mayoría de las jurisdicciones llega al 50%',
        ],
        warn: [
          'El rango de UF de cada infracción es amplio: el juez de faltas fija el monto exacto dentro del rango',
          'La reincidencia duplica el monto y, en las infracciones graves, agrega inhabilitación',
          'Pagar la multa es reconocer la infracción: si la vas a apelar, no pagues el voluntario',
          'Consultá el efecto de las multas impagas según el trámite y la jurisdicción; en RUNA Ciudadano no impiden por sí solas finalizar el trámite registral nacional',
        ],
        plazo:
          'el pago voluntario con descuento suele vencer a los 30 días de notificada; después va a juzgado de faltas.',
      },
    ],
  },

  inputsTitle: 'Completá lo que sepas',
  inputsIntro: 'Cada trámite usa los campos que le corresponden; el resto podés dejarlos como están.',
  fields: [
    {
      id: 'valor',
      label: 'Valuación fiscal o valor del auto',
      prefix: '$',
      value: '15.000.000',
      thousands: true,
      help: 'Ingresá el valor computable según la tabla DNRPA o el precio declarado/facturado, el mayor aplicable; verificá la base de Sellos por separado.',
    },
    {
      id: 'provincia',
      label: 'Provincia donde se radica el auto',
      type: 'select',
      value: 'caba',
      options: [
        { value: 'caba', label: 'CABA' },
        { value: 'pba', label: 'Buenos Aires' },
        { value: 'cba', label: 'Córdoba' },
        { value: 'sfe', label: 'Santa Fe' },
      ],
      help: 'Define la jurisdicción para consultar la alícuota de Sellos.',
    },
    {
      id: 'radicacion',
      label: '¿El auto cambia de jurisdicción?',
      type: 'select',
      value: 'misma',
      options: [
        { value: 'misma', label: 'No, sigue en el mismo registro' },
        { value: 'cambio', label: 'Sí, cambia de radicación' },
      ],
      help: 'Solo para transferencia: verificá si corresponde algún cargo local adicional.',
    },
    {
      id: 'licenciaTipo',
      label: 'Tipo de trámite de licencia',
      type: 'select',
      value: 'nueva',
      options: [
        { value: 'nueva', label: 'Licencia nueva' },
        { value: 'renov', label: 'Renovación' },
        { value: 'duplicado', label: 'Duplicado' },
        { value: 'ampliacion', label: 'Ampliación de categoría' },
      ],
    },
    {
      id: 'licenciaCat',
      label: 'Categoría de licencia',
      type: 'select',
      value: 'b',
      options: [
        { value: 'a', label: 'A — motos' },
        { value: 'b', label: 'B — auto particular' },
        { value: 'c', label: 'C — camiones' },
        { value: 'd', label: 'D — transporte de pasajeros' },
        { value: 'e', label: 'E — maquinaria especial' },
      ],
    },
    {
      id: 'infraccion',
      label: 'Infracción cometida',
      type: 'select',
      value: '1',
      options: [
        { value: '1', label: 'Exceso de velocidad leve (hasta 20 km/h)' },
        { value: '2', label: 'Exceso de velocidad grave (20 a 40 km/h)' },
        { value: '3', label: 'Cruzar semáforo en rojo' },
        { value: '4', label: 'Estacionar en lugar prohibido' },
        { value: '5', label: 'Sin cinturón o usar el celular' },
        { value: '6', label: 'Alcoholemia positiva (más de 0,5 g/l)' },
        { value: '7', label: 'VTV vencida' },
        { value: '8', label: 'Sin seguro obligatorio' },
      ],
    },
    {
      id: 'valorUf',
      label: 'Valor de la Unidad Fija (UF)',
      type: 'number',
      min: 100,
      step: 50,
      value: 500,
      help: 'Equivale al litro de nafta premium: varía por jurisdicción, ~$400 a $600 en 2026.',
    },
  ],
  fineprint:
    'La transferencia e inscripción inicial muestran un subtotal parcial basado en la Resolución 586/2026, no una liquidación. Consultá mínimos y otros cargos en el estimador oficial. Las licencias y multas dependen de cada jurisdicción.',

  chart: {
    type: 'donut',
    title: 'Quién cobra qué',
    caption:
      'El desglose distingue arancel DNRPA y Sellos; los formularios, verificaciones y la gestoría se consultan aparte.',
  },
  breakdownTitle: 'Cómo se arma el costo del trámite',
  breakdownIntro: 'Las barras comparan cada concepto con el rubro más grande del trámite.',

  faq: [
    {
      q: '¿Cuánto sale transferir un auto en 2026?',
      a: 'En la compraventa común, desde el 2 de diciembre de 2026 el arancel nacional es 1% (mínimo 32 MRPA), o 0,8% (mínimo 26 MRPA) a través de RUNA si está habilitado. En CABA, Sellos es 3% para usados comunes en 2026 y 2027. Sobre una base imponible de $15.000.000, Sellos es $450.000 y el componente porcentual nacional ordinario $150.000, antes de verificar el mínimo y otros cargos. La suma de $600.000 es sólo un subtotal hipotético, no el total del trámite. Consultá el estimador oficial.',
    },
    {
      q: '¿Quién paga la transferencia, el comprador o el vendedor?',
      a: 'La ley no lo impone: es materia de acuerdo entre las partes. En la práctica el comprador paga el trámite completo porque es quien necesita el título a su nombre, y el vendedor asume la verificación y el libre deuda. Lo importante para el vendedor es que el trámite se presente: hasta que no se inscribe, las multas y la responsabilidad civil siguen a su nombre.',
    },
    {
      q: '¿Sobre qué valor se calculan el arancel y los sellos?',
      a: 'Para el arancel nacional, la Resolución 586/2026 establece la base computable de la tabla DNRPA y el valor declarado para usados o el precio de venta con gastos e impuestos de la factura para nuevos, tomando el mayor que corresponda. El impuesto de Sellos tiene sus propias bases y exenciones locales; no necesariamente coinciden.',
    },
    {
      q: '¿Cuánto cuesta patentar un 0km?',
      a: 'El arancel nacional general es 1% (mínimo 52 MRPA), o 0,8% por RUNA cuando corresponda (mínimo 42 MRPA). Si la base imponible de Sellos de un auto nuevo es $30.000.000 en CABA, sólo ese impuesto al 3% asciende a $900.000 (2026 y 2027). La parte porcentual del arancel ordinario sobre la misma base sería $300.000 antes de verificar el mínimo. No es una liquidación total: consultá el estimador oficial por tu operación.',
    },
    {
      q: '¿Cómo cambia el arancel con RUNA y qué es el MRPA?',
      a: 'La Resolución 586/2026 diferencia el trámite en Registro Seccional (1%) del trámite remoto por RUNA (0,8%). El mínimo se expresa en MRPA, cuyo valor cambia cuatrimestralmente según la Resolución 308/2026. El Ministerio anunció RUNA Ciudadano desde el 4 de enero de 2027 para transferir usados sin prenda e inscribir 0 km sin prenda por cuenta propia. Verificá que esté habilitado antes de elegir la vía. La diferencia del 20% corresponde a las alícuotas nacionales antes de aplicar mínimos; no es una rebaja del costo total ni del impuesto de Sellos.',
    },
    {
      q: '¿Qué necesito para transferir por RUNA Ciudadano?',
      a: 'Según la DNRPA, el lanzamiento está anunciado para el 4 de enero de 2027. Para un auto o moto usados sin prenda, inicia el titular registral y completa los datos el comprador. Ambos requieren identidad validada y firma digital vigente compatible; para la biometría necesitás DNI, internet y cámara. En un 0 km sin prenda, la concesionaria debe generar y firmar digitalmente el formulario 01D. Consultá los requisitos oficiales y verificá que el trámite esté disponible.',
    },
    {
      q: '¿RUNA Ciudadano incluye los impuestos y las deudas del vehículo?',
      a: 'No. La plataforma cobra el arancel registral nacional. Según la DNRPA, no es requisito pagar Sellos, patentes, multas ni otros cargos locales para finalizar la inscripción nacional por esta vía; esas obligaciones no se extinguen y deben regularizarse ante la jurisdicción correspondiente. La verificación policial se exige en los casos indicados por la DNRPA, incluido cuando la solicita el comprador.',
    },
    {
      q: '¿El 3% de Sellos de CABA tiene excepciones?',
      a: 'Los artículos 32 y 33 de las leyes impositivas 6.927 y 7.020 fijan el 3% para transferencias generales de autos usados y nuevos. El 1,5% de usados corresponde a la adquisición por agencias o concesionarios registrados como comerciantes habitualistas para reventa, no a la compraventa común de un particular. Esta estimación no contempla regímenes especiales ni exenciones.',
    },
    {
      q: '¿Cuánto sale la licencia de conducir y cada cuánto se renueva?',
      a: 'El arancel lo fija cada municipio. Como referencia, una licencia nueva categoría B ronda los $40.000 y una renovación unos $25.000; las categorías profesionales C y D pagan un recargo del 40% al 50% por los exámenes adicionales. La primera licencia dura 5 años, y a partir de los 65 años la vigencia baja a 3 años y luego a 1.',
    },
    {
      q: '¿Cómo se calcula el monto de una multa de tránsito?',
      a: 'Las multas se expresan en Unidades Fijas (UF), y cada UF equivale al precio de un litro de nafta premium en la jurisdicción. El monto es la cantidad de UF de la infracción por el valor vigente de la UF. Cada infracción tiene un rango: un semáforo en rojo va de 100 a 500 UF, así que con la UF a $500 la multa cae entre $50.000 y $250.000, y el juez de faltas fija el punto exacto.',
    },
    {
      q: '¿Cuántos puntos me descuentan y cuándo pierdo la licencia?',
      a: 'El Scoring nacional arranca con 20 puntos. Estacionar mal descuenta 1, el exceso leve o el celular 3, el semáforo en rojo o el exceso grave 5 y la alcoholemia positiva 10. Al llegar a 20 puntos descontados la licencia queda inhabilitada. Los puntos se recuperan a los dos años sin infracciones nuevas.',
    },
    {
      q: '¿Qué es el certificado de libre deuda y cuánto cuesta?',
      a: 'Sirve para consultar si hay patentes o infracciones pendientes. Los requisitos, canales, plazos y costos dependen de la jurisdicción y del trámite. Consultalos antes de concretar la compra. En RUNA Ciudadano, la DNRPA distingue esas obligaciones locales del trámite registral nacional: su pago no es requisito para finalizar la inscripción por esta vía, pero las deudas no desaparecen.',
    },
    {
      q: 'Si el auto cambia de provincia, ¿qué trámite extra hay que hacer?',
      a: 'Si cambia la radicación durante una transferencia, el arancel general incluye el envío del legajo y las altas o bajas impositivas previstas. Verificá con el Registro y la jurisdicción los requisitos y eventuales cargos adicionales; no corresponde sumar automáticamente una segunda alícuota ni un monto fijo universal.',
    },
    {
      q: '¿Puedo hacer los trámites del auto sin gestor?',
      a: 'Sí. La transferencia y el cambio de radicación se pueden gestionar ante el Registro Seccional; con RUNA Ciudadano, los trámites habilitados también pueden hacerse por cuenta propia en línea. Consultá el libre deuda en la jurisdicción correspondiente. El trámite de licencia es personal. La gestoría cuesta entre $80.000 y $200.000 y lo que compra es tiempo: sirve sobre todo cuando el legajo tiene observaciones o hay que cambiar de jurisdicción.',
    },
    {
      q: '¿Qué pasa si no transfiero el auto que vendí?',
      a: 'Seguís figurando como titular registral, así que las multas, las patentes y la responsabilidad civil por accidentes te siguen alcanzando. La herramienta para cortar eso es la denuncia de venta, que se presenta en el registro con el 08 firmado y limita tu responsabilidad hacia adelante, aunque no transfiere el dominio.',
    },
  ],

  sources: [
    {
      name: 'Resolución 586/2026, Anexo I Automotor (vigente desde 2/12/2026)',
      url: 'https://www.dnrpa.gov.ar/portal_dnrpa/guia_tramites/RESOL-2026-586-anexo1_7866588.pdf',
      publisher: 'DNRPA — Ministerio de Justicia',
    },
    {
      name: 'Resolución MJ 308/2026: valor y periodicidad del MRPA',
      url: 'https://www.argentina.gob.ar/normativa/nacional/norma-427475/texto',
      publisher: 'Ministerio de Justicia',
    },
    {
      name: 'RUNA Ciudadano: lanzamiento anunciado para el 4 de enero de 2027',
      url: 'https://www.argentina.gob.ar/noticias/el-ministerio-de-justicia-presento-runa-ciudadano-el-nuevo-registro-unico-nacional-del',
      publisher: 'Ministerio de Justicia',
    },
    {
      name: 'RUNA Ciudadano: requisitos, firma digital e impuestos locales',
      url: 'https://www.dnrpa.gov.ar/portal_dnrpa/runa/RUNA_Ciudadano.php',
      publisher: 'DNRPA',
    },
    {
      name: 'Estimador de costos de inscripción inicial y transferencia',
      url: 'https://www.argentina.gob.ar/propiedadautomotor',
      publisher: 'DNRPA',
    },
    {
      name: 'CABA Ley 6.927, artículos 32 y 33 (2026)',
      url: 'https://www.cedom.gob.ar/legislacion/normas/leyes/RepoLeyes/anexos/al6927.html',
      publisher: 'Legislatura CABA',
    },
    {
      name: 'CABA Ley 7.020, anexo I artículos 32 y 33 (2027)',
      url: 'https://www.agip.gob.ar/filemanager/source/PL-LEY-LCABA-LCBA-7020-26-ANX.pdf',
      publisher: 'AGIP',
    },
    {
      name: 'Transferencia de automotor — requisitos y formularios',
      url: 'https://www.argentina.gob.ar/dnrpa/tramites/transferencia',
      publisher: 'DNRPA',
    },
    {
      name: 'Ley 24.449 de Tránsito y Seguridad Vial — régimen de sanciones y Unidades Fijas',
      url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/35000-39999/38287/texact.htm',
      publisher: 'InfoLeg',
    },
    {
      name: 'Licencia Nacional de Conducir — categorías, vigencia y Certificado de Legalidad',
      url: 'https://www.argentina.gob.ar/seguridadvial/licencianacionaldeconducir',
      publisher: 'Agencia Nacional de Seguridad Vial',
    },
    {
      name: 'Sistema Nacional de Antecedentes de Tránsito (Scoring) — puntos por infracción',
      url: 'https://www.argentina.gob.ar/seguridadvial/sinat',
      publisher: 'Agencia Nacional de Seguridad Vial',
    },
    {
      name: 'Impuesto de sellos y libre deuda de patentes — CABA',
      url: 'https://www.agip.gob.ar/impuestos/sellos',
      publisher: 'AGIP',
    },
    {
      name: 'Impuesto automotor y libre deuda — Provincia de Buenos Aires',
      url: 'https://www.arba.gov.ar/',
      publisher: 'ARBA',
    },
  ],

  replaces: [
    '/calculadora-transfer-auto-costo-registro',
    '/calculadora-registro-dnrpa-auto-0km-arancel',
    '/calculadora-licencia-conducir-costo-categoria-b1-a',
    '/calculadora-multa-transito-valor',
    '/calculadora-multa-transito-puntos-licencia',
    '/calculadora-titularidad-caratular-auto-trasladar-provincia',
    '/calculadora-certificado-libre-deuda-auto-costo',
  ],

  lastReviewed: '2026-12-30',
  audience: 'AR',
};

/**
 * Constantes de cada trámite, calcadas de las fórmulas que este hub absorbe.
 * No se hardcodean números sueltos en compute(): salen de acá.
 */
export const TRAMITE_MATH = {
  /** src/lib/formulas/transfer-auto-costo-registro.ts */
  transferencia: {
    arancelPct: 0.01,
    arancelRunaPct: 0.008,
    minMrpa: 32,
    minRunaMrpa: 26,
    sellosCabaPct: 0.03,
  },
  /** src/lib/formulas/registro-dnrpa-auto-0km-arancel.ts */
  patentamiento: {
    dnrpaPct: 0.01,
    dnrpaRunaPct: 0.008,
    minMrpa: 52,
    minRunaMrpa: 42,
    sellosCabaPct: 0.03,
  },
  /** src/lib/formulas/licencia-conducir-costo-categoria-b1-a.ts */
  licencia: {
    base: { nueva: 40000, renov: 25000, duplicado: 15000, ampliacion: 30000 } as Record<string, number>,
    mult: { a: 1, b: 1, c: 1.4, d: 1.5, e: 1.3 } as Record<string, number>,
  },
  /** src/lib/formulas/titularidad-caratular-auto-trasladar-provincia.ts */
  radicacion: {
    // Envío de legajo incluido en el arancel general de transferencia.
    incluidoEnTransferencia: true,
  },
  /** src/lib/formulas/certificado-libre-deuda-auto-costo.ts */
  libreDeuda: { caba: 15000, pba: 18000, cba: 14000, sfe: 15000 } as Record<string, number>,
} as const;

/** Infracciones y puntos — calcado de src/lib/formulas/multa-transito-puntos-licencia.ts */
export const INFRACCIONES: Record<string, { nombre: string; ufMin: number; ufMax: number; puntos: number }> = {
  '1': { nombre: 'Exceso de velocidad leve (hasta 20 km/h de más)', ufMin: 100, ufMax: 300, puntos: 3 },
  '2': { nombre: 'Exceso de velocidad grave (+20-40 km/h)', ufMin: 300, ufMax: 1000, puntos: 5 },
  '3': { nombre: 'Cruzar semáforo en rojo', ufMin: 100, ufMax: 500, puntos: 5 },
  '4': { nombre: 'Estacionar en lugar prohibido', ufMin: 50, ufMax: 200, puntos: 1 },
  '5': { nombre: 'Sin cinturón de seguridad / usar celular', ufMin: 50, ufMax: 300, puntos: 3 },
  '6': { nombre: 'Alcoholemia positiva (>0.5 g/L)', ufMin: 300, ufMax: 1000, puntos: 10 },
  '7': { nombre: 'VTV vencida', ufMin: 100, ufMax: 300, puntos: 2 },
  '8': { nombre: 'Sin seguro obligatorio', ufMin: 200, ufMax: 500, puntos: 4 },
};

/** Tope del Scoring nacional (ANSV): a los 20 puntos descontados se suspende la licencia. */
export const SCORING_TOPE = 20;
