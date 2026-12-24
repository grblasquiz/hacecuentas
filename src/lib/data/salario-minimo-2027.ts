import { COLOMBIA_2026_SALARY_SOURCES } from './colombia-2026';
import { ECUADOR_2026 } from './ecuador-2026';
import { ECUADOR_SBU_2027 } from './ecuador-sbu-2027';

// Trackers "salario mínimo 2027" — fuente única verificada (2026-08-18).
// Formato anti-especulación: lo vigente HOY + mecanismo legal + cronograma +
// histórico verificable + SOLO anuncios reales publicados (nada inventado).
// Research: 5 agentes con 3+ fuentes por país. Actualizar cuando salgan las
// normas (ver `proximaRevision` de cada país).

export interface HitoHistorico {
  anio: string;
  valor: string;
  detalle?: string;
}

export interface SalarioMinimo2027Pais {
  pais: string;
  audience: string;
  slug: string;             // p.ej. 'co/datos-salario-minimo-colombia-2027'
  slug2026: string;         // página del valor vigente
  pageTitle?: string;
  pageDescription?: string;
  nombreDelMinimo: string;  // 'SMLMV' / 'salario mínimo' / 'IMM' / 'SBU' / 'RMV'
  vigenteHoy: string;       // valor actual con vigencia
  vigenteDetalle: string;
  estado2027: string;       // 1 frase: qué se sabe HOY del valor 2027
  definicion: string;       // cuándo y cómo se define el valor 2027
  mecanismo: string;
  cronograma: { fecha: string; hito: string }[];
  historico: HitoHistorico[];
  queSeSabe: string[];      // anuncios reales publicados, con quién lo dijo
  advertencia: string;      // qué NO está confirmado
  proximaRevision: string;  // cuándo re-verificar
  dataAsOf: string;
  fuentes: { nombre: string; url: string }[];
  calcRelacionada?: { href: string; label: string };
}

const ecuadorIncrease = ECUADOR_SBU_2027.amount - ECUADOR_2026.sbu;
const ecuadorIncreaseShare = new Intl.NumberFormat('es-EC', { style: 'percent', maximumFractionDigits: 2 })
  .format(ecuadorIncrease / ECUADOR_2026.sbu);

export const MEXICO_SM2027_SESSION = {
  date: '2026-11-26',
  label: '26 de noviembre de 2026',
  source: 'https://www.gob.mx/conasami/prensa/consejo-de-representantes-de-la-conasami-se-instala-en-sesion-permanente-para-definir-los-salarios-minimos-de-2027',
} as const;

export const MEXICO_SM2027 = {
  source: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5808309',
  starts: '1 de enero de 2027',
  published: '21 de diciembre de 2026',
  generalDaily: 348.12, borderDaily: 462.91,
  generalMonthly: 10588.65, borderMonthly: 14080.18,
} as const;

export const SALARIO_MINIMO_2027: Record<string, SalarioMinimo2027Pais> = {
  mexico: {
    pais: 'México', audience: 'MX',
    slug: 'mx/datos-salario-minimo-mexico-2027',
    slug2026: '/mx/datos-salario-minimo-mexico-2026',
    nombreDelMinimo: 'salario mínimo',
    pageTitle: 'Salario mínimo México 2027: $348.12 diarios desde enero',
    pageDescription: 'La resolución del DOF fija MXN $348.12 diarios en la zona general y $462.91 en la frontera norte desde el 1 de enero de 2027. Consulta equivalentes mensuales y aumentos.',
    vigenteHoy: '2026 (hasta el 31 de diciembre): $315,04 diarios (zona general) · $440,87 (ZLFN)',
    vigenteDetalle: 'La resolución del 9 de diciembre de 2025 fijó esos valores para 2026, con equivalentes de $9.582,47 y $13.409,80 mensuales. Desde el 1 de enero de 2027 aplican los nuevos montos de la resolución del 21 de diciembre de 2026.',
    estado2027: 'Desde el 1 de enero de 2027: MXN $348,12 diarios en la zona general (+10,5%) y $462,91 en la Zona Libre de la Frontera Norte (+5%). Equivalen a $10.588,65 y $14.080,18 mensuales (día × 365/12), según la resolución del DOF.',
    definicion: 'La resolución de CONASAMI se publicó el 21 de diciembre de 2026 en el DOF; los montos rigen desde el 1 de enero de 2027.',
    mecanismo: 'Lo fija el Consejo de Representantes de la CONASAMI (gobierno + sector obrero + sector empresarial), en general por consenso. La fórmula reciente combina un monto fijo de recuperación (MIR) más un porcentaje: para 2026 fue MIR de $17,01 + 6,5% en la zona general (total +13%) y +5% en la ZLFN.',
    cronograma: [
      { fecha: '6 de noviembre de 2026', hito: 'Se informó que la Comisión Consultiva entregó su informe al Consejo de Representantes.' },
      { fecha: MEXICO_SM2027_SESSION.label, hito: 'El Consejo se instaló en sesión permanente para deliberar sobre las propuestas salariales.' },
      { fecha: MEXICO_SM2027.published, hito: 'Publicación de la resolución en el DOF con los importes por zona.' },
      { fecha: '1-ene-2027', hito: 'Entra en vigor el salario mínimo 2027' },
    ],
    historico: [
      { anio: '2019', valor: '$102,68 / ZLFN $176,72', detalle: '+16,2%' },
      { anio: '2020', valor: '$123,22 / ZLFN $185,56', detalle: '+20%' },
      { anio: '2021', valor: '$141,70 / ZLFN $213,39', detalle: '+15%' },
      { anio: '2022', valor: '$172,87 / ZLFN $260,34', detalle: '+22%' },
      { anio: '2023', valor: '$207,44 / ZLFN $312,41', detalle: '+20%' },
      { anio: '2024', valor: '$248,93 / ZLFN $374,89', detalle: '+20%' },
      { anio: '2025', valor: '$278,80 / ZLFN $419,88', detalle: '+12%' },
      { anio: '2026', valor: '$315,04 / ZLFN $440,87', detalle: '+13% general · +5% ZLFN' },
    ],
    queSeSabe: [
      'La Dirección Técnica presentó su informe anual sobre la economía al Consejo. El boletín lo identifica como insumo para deliberar.',
      'El boletín recoge el objetivo del gobierno de alcanzar en 2030 un mínimo equivalente a 2,5 veces la Línea de Pobreza por Ingresos Urbana.',
      'Para 2027 el aumento es de 10,5% en zona general (MIR de $11,83 más 6,5% de fijación) y 5% en frontera norte (sin MIR).',
      'El punto Cuarto publica los equivalentes mensuales de $10.588,65 y $14.080,18; no son importes netos ni representan un mes exacto de 30 días.',
    ],
    advertencia: 'Los montos corresponden al mínimo general de cada zona desde enero de 2027. No son UMA, salarios profesionales ni estimaciones de nómina neta.',
    proximaRevision: 'al entrar en vigor los montos de 2027 o ante nueva normativa',
    dataAsOf: '2026-12-23',
    fuentes: [
      { nombre: 'DOF · Resolución del 21 de diciembre de 2026, puntos Tercero y Cuarto', url: MEXICO_SM2027.source },
      { nombre: 'CONASAMI · instalación de la sesión permanente, boletín 08/2026', url: MEXICO_SM2027_SESSION.source },
      { nombre: 'CONASAMI — Incremento a los salarios mínimos para 2026', url: 'https://www.gob.mx/conasami/articulos/incremento-a-los-salarios-minimos-para-2026?idiom=es' },
      { nombre: 'DOF — Resolución de salarios mínimos 2026 (9-dic-2025)', url: 'https://www.dof.gob.mx/nota_detalle.php?codigo=5775534&fecha=09/12/2025' },
      { nombre: 'STPS — Serie histórica del salario mínimo', url: 'https://www.stps.gob.mx/gobmx/estadisticas/302_0074.xls' },
    ],
    calcRelacionada: { href: '/mx/trabajo/sueldo-neto', label: 'Calculadora de sueldo neto México' },
  },
  colombia: {
    pais: 'Colombia', audience: 'CO',
    slug: 'co/datos-salario-minimo-colombia-2027',
    slug2026: '/co/datos-salario-minimo-colombia-2026',
    nombreDelMinimo: 'SMLMV',
    pageTitle: 'Salario mínimo Colombia 2027: $1.927.746 desde enero',
    pageDescription: 'Decretos 1985 y 1986 de 2026: salario mínimo mensual de COP $1.927.746 y auxilio de transporte de $294.254 si corresponde, desde el 1 de enero de 2027.',
    vigenteHoy: '2026 (hasta el 31 de diciembre): $1.750.905 + auxilio de transporte $249.095 si corresponde',
    vigenteDetalle: 'El Decreto 1469 de 2025 fijó el salario mínimo de 2026. El Consejo de Estado revocó su suspensión provisional en julio de 2026. Con el auxilio completo, cuando corresponde, el total es $2.000.000. El Decreto 1985 deroga el Decreto 1469 desde el 1 de enero de 2027.',
    estado2027: 'Desde el 1 de enero de 2027: salario mínimo mensual de COP $1.927.746 (+10,1%), según el Decreto 1985 de 2026. Auxilio de transporte de COP $294.254 si corresponde, según el Decreto 1986. Quien perciba un salario mínimo y tenga derecho al auxilio completo suma COP $2.222.000 entre ambos conceptos.',
    definicion: 'El acuerdo del 15 de diciembre quedó formalizado por los Decretos 1985 y 1986 del 23 de diciembre de 2026. Ambos fijan la vigencia desde el 1 de enero de 2027.',
    mecanismo: 'La Comisión Permanente de Concertación de Políticas Salariales y Laborales reúne al Gobierno, los gremios y los representantes de los trabajadores. Si no hay consenso, el Gobierno lo fija por decreto con los parámetros de la Ley 278 de 1996, entre ellos inflación, productividad y crecimiento.',
    cronograma: [
      { fecha: '27 de noviembre de 2026', hito: 'Presidencia confirmó la instalación formal de la mesa de concertación en Bogotá.' },
      { fecha: '15 de diciembre de 2026', hito: 'Acuerdo de la Comisión Permanente de Concertación sobre salario mínimo y auxilio de transporte.' },
      { fecha: '23 de diciembre de 2026', hito: 'Decretos 1985 y 1986: formalización de los nuevos importes.' },
      { fecha: '1 de enero de 2027', hito: 'Entran en vigor el salario mínimo de $1.927.746 y el auxilio de $294.254, si corresponde.' },
    ],
    historico: [
      { anio: '2019', valor: '$828.116', detalle: '+6%' },
      { anio: '2020', valor: '$877.803', detalle: '+6%' },
      { anio: '2021', valor: '$908.526', detalle: '+3,5%' },
      { anio: '2022', valor: '$1.000.000', detalle: '+10,07%' },
      { anio: '2023', valor: '$1.160.000', detalle: '+16%' },
      { anio: '2024', valor: '$1.300.000', detalle: '+12,07%' },
      { anio: '2025', valor: '$1.423.500', detalle: '+9,54%' },
      { anio: '2026', valor: '$1.750.905', detalle: '+23%' },
    ],
    queSeSabe: [
      'La instalación reunió a representantes del Gobierno, trabajadores, empleadores y pensionados.',
      'En la apertura se presentaron indicadores económicos y laborales para la discusión. La ministra de Trabajo señaló que el Gobierno buscaría un acuerdo entre las partes.',
      'El informe del DANE de noviembre para la Subcomisión de Productividad estimó, con datos preliminares de enero a septiembre de 2026, un crecimiento del 2,24% de la productividad laboral por hora y una caída del 0,98% por persona empleada.',
      'La productividad total de los factores (PTF) aportó 0,15 puntos porcentuales al crecimiento del valor agregado en ese período. Estas medidas describen el contexto económico previo a la concertación.',
      'Hasta el 31 de diciembre de 2026 se mantienen los importes de 2026: $1.750.905 y $249.095 de auxilio si corresponde.',
      'Desde enero de 2027 el salario base aumenta $176.841 al mes. El auxilio sube $45.159; se reconoce a quienes cumplan las condiciones del régimen, incluidos ingresos de hasta dos SMLMV ($3.855.492) y servicio público de transporte.',
      'El auxilio no integra el salario base. El total de $2.222.000 supone el salario mínimo y el auxilio completos, y no es el sueldo neto.',
    ],
    advertencia: 'Los valores de 2027 tienen vigencia desde el 1 de enero. El auxilio no corresponde a todos los trabajadores; el total con auxilio no es salario base ni sueldo neto.',
    proximaRevision: 'al entrar en vigor los montos de 2027 o ante nueva normativa',
    dataAsOf: '2026-12-24',
    fuentes: [
      { nombre: 'Decreto 1985 de 2026 · salario mínimo 2027, artículos 1 y 2', url: 'https://dapre.presidencia.gov.co/normativa/normativa/DECRETO%20No.%201985%20DEL%2023%20DE%20DICIEMBRE%20DE%202026.pdf#page=5' },
      { nombre: 'Decreto 1986 de 2026 · auxilio de transporte 2027, artículos 1 y 2', url: 'https://dapre.presidencia.gov.co/normativa/normativa/DECRETO%20No.%201986%20DEL%2023%20DE%20DICIEMBRE%20DE%202026.pdf#page=2' },
      { nombre: 'Presidencia de Colombia · instalación de la mesa de concertación', url: 'https://www.presidencia.gov.co/prensa/Paginas/Gobierno-Nacional-instala-mesa-de-concertacion-en-Bogota-para-definir-el-salario-minimo-de-2027-20261127.aspx' },
      { nombre: 'DANE · informe preliminar de productividad, noviembre 2026 (resumen, p. 34)', url: 'https://www.dane.gov.co/files/operaciones/PTF/pres-PTF-IIItrim2026.pdf#page=34' },
      { nombre: 'Ley 278 de 1996, artículo 8 · procedimiento y plazos', url: 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_0278_1996.htm' },
      { nombre: 'Decreto 1469 de 2025 · salario mínimo de 2026', url: COLOMBIA_2026_SALARY_SOURCES.decree },
      { nombre: 'Consejo de Estado · auto del 9 de julio de 2026', url: COLOMBIA_2026_SALARY_SOURCES.ruling },
    ],
    calcRelacionada: { href: '/co/trabajo/sueldo-neto', label: 'Calculadora de sueldo neto Colombia' },
  },
  chile: {
    pais: 'Chile', audience: 'CL',
    slug: 'cl/datos-sueldo-chile-2027',
    slug2026: '/cl/datos-sueldo-chile-2026',
    nombreDelMinimo: 'ingreso mínimo mensual (IMM)',
    vigenteHoy: '$553.553 (18 a 65 años, desde el 1-may-2026)',
    vigenteDetalle: 'Ley N° 21.830 (D.O. 22-jun-2026, retroactiva al 1-may-2026). Menores de 18 y mayores de 65: $412.938. Fines no remuneracionales: $356.815.',
    estado2027: 'El reajuste de enero-2027 YA está legislado: la Ley 21.830 ordena subir el IMM el 1-ene-2027 según el IPC acumulado may–dic 2026. El monto exacto se conocerá con el IPC de diciembre.',
    definicion: '1-ene-2027 por reajuste automático de IPC (Ley 21.830); el decreto con los montos exactos sale antes del 15-ene-2027. Nueva negociación legal hacia abril-mayo 2027.',
    mecanismo: 'El IMM se fija por ley negociada entre el Ejecutivo, la CUT y el Congreso. Las leyes recientes traen montos escalonados más una cláusula de reajuste automático por IPC para el enero siguiente, y obligan al Ejecutivo a enviar un nuevo proyecto de reajuste al año siguiente (vigencia habitual desde el 1 de mayo).',
    cronograma: [
      { fecha: '8-ene-2027 (aprox.)', hito: 'El INE publica el IPC de diciembre → queda determinado el reajuste acumulado may–dic 2026' },
      { fecha: 'antes del 15-ene-2027', hito: 'Hacienda y Trabajo dictan el decreto supremo con los tres montos reajustados exactos' },
      { fecha: '~abr-may 2027', hito: 'El Ejecutivo envía al Congreso el nuevo proyecto de ley de reajuste (próxima negociación), vigencia habitual 1-may-2027' },
    ],
    historico: [
      { anio: '2022', valor: '$350.000 → $400.000 (ago)', detalle: 'Ley 21.456' },
      { anio: '2023', valor: '$410.000 → $460.000 (sep)', detalle: 'Ley 21.578' },
      { anio: '2024', valor: '$460.000 → $500.000 (jul)', detalle: 'Ley 21.578' },
      { anio: '2025', valor: '$510.636 (ene, IPC) → $529.000 (may)', detalle: 'Ley 21.751' },
      { anio: '2026', valor: '$539.000 (ene, Ley 21.751) → $553.553 (may)', detalle: 'Ley 21.830' },
    ],
    queSeSabe: [
      'El reajuste del 1-ene-2027 es un hecho legal (Ley 21.830): sube por el IPC acumulado entre el 1-may-2026 y el 31-dic-2026, y aplica proporcionalmente a los tres montos (18-65 años, menores/mayores, y no remuneracional).',
      'Simulaciones de prensa por escenario de IPC (no oficiales): con 1% acumulado → ~$559.089; con 2% → ~$564.624; con 3% → ~$570.160.',
      'El siguiente aumento negociado requiere una nueva ley: el proyecto debe entrar al Congreso hacia abril de 2027.',
    ],
    advertencia: 'El monto nominal de enero-2027 NO existe todavía: depende del IPC de las próximas mediciones y del decreto supremo. Las cifras por escenario son simulaciones, no valores oficiales.',
    proximaRevision: '10–15 de enero de 2027 (decreto con montos exactos)',
    dataAsOf: '2026-08-18',
    fuentes: [
      { nombre: 'Dirección del Trabajo — Dictamen ORD. N°307/28 sobre la Ley 21.830', url: 'https://www.dt.gob.cl/legislacion/1624/w3-article-129410.html' },
      { nombre: 'Diario Oficial — Ley N° 21.830 (22-jun-2026)', url: 'https://www.diariooficial.interior.gob.cl/publicaciones/2026/06/22/44481-B/01/2829298.pdf' },
      { nombre: 'BCN LeyChile — Ley 21.751 (reajuste 2025-2026)', url: 'https://www.bcn.cl/leychile/navegar?idNorma=1214530' },
    ],
    calcRelacionada: { href: '/cl/trabajo/sueldo-liquido', label: 'Calculadora de sueldo líquido Chile' },
  },
  ecuador: {
    pais: 'Ecuador', audience: 'EC',
    slug: 'datos-salario-basico-ecuador-2027',
    slug2026: '/datos-salario-basico-ecuador-2026',
    nombreDelMinimo: 'salario básico unificado (SBU)',
    pageTitle: `Sueldo básico Ecuador 2027: USD ${ECUADOR_SBU_2027.amount} desde enero`,
    pageDescription: `El Decreto Ejecutivo 538 dispuso un salario básico de USD ${ECUADOR_SBU_2027.amount} para Ecuador desde el ${ECUADOR_SBU_2027.starts}. Compará el aumento y revisá la fuente oficial.`,
    vigenteHoy: `USD ${ECUADOR_2026.sbu} mensuales en 2026`,
    vigenteDetalle: 'El Acuerdo Ministerial MDT-2025-195 fijó el SBU de 2026 desde el 1 de enero de ese año.',
    estado2027: `El Decreto Ejecutivo 538 dispuso un salario básico de USD ${ECUADOR_SBU_2027.amount} mensuales desde el ${ECUADOR_SBU_2027.starts}. El SBU vigente en 2026 es de USD ${ECUADOR_2026.sbu}.`,
    definicion: `USD ${ECUADOR_SBU_2027.amount} mensuales desde el ${ECUADOR_SBU_2027.starts}, según lo dispuesto por el Decreto Ejecutivo 538.`,
    mecanismo: 'El decreto encarga al Ministerio del Trabajo y Desarrollo Humano comunicar el monto al Consejo Nacional del Trabajo y Salarios y emitir el acuerdo ministerial correspondiente.',
    cronograma: [
      { fecha: '23 de noviembre de 2026', hito: 'Presidencia firmó el Decreto Ejecutivo 538.' },
      { fecha: '30 de noviembre de 2026', hito: 'El decreto se publicó en el Tercer Suplemento 419 del Registro Oficial.' },
      { fecha: ECUADOR_SBU_2027.starts, hito: `Fecha que el decreto establece para aplicar el SBU de USD ${ECUADOR_SBU_2027.amount}.` },
    ],
    historico: [
      { anio: '2019', valor: 'US$ 394', detalle: '+8' },
      { anio: '2020', valor: 'US$ 400', detalle: '+6' },
      { anio: '2021', valor: 'US$ 400', detalle: 'congelado (pandemia)' },
      { anio: '2022', valor: 'US$ 425', detalle: '+25' },
      { anio: '2023', valor: 'US$ 450', detalle: '+25' },
      { anio: '2024', valor: 'US$ 460', detalle: '+10' },
      { anio: '2025', valor: 'US$ 470', detalle: '+10' },
      { anio: '2026', valor: 'US$ 482', detalle: '+12' },
    ],
    queSeSabe: [
      `El aumento dispuesto es de USD ${ecuadorIncrease} al mes, equivalente al ${ecuadorIncreaseShare} sobre el básico vigente de USD ${ECUADOR_2026.sbu}.`,
      `Para 12 meses a sueldo básico, la diferencia bruta suma USD ${ecuadorIncrease * 12}. La comparación de base deja fuera décimos, otros ingresos y descuentos.`,
      'El artículo 1 del decreto se refiere al salario básico del trabajador en general. Las tablas de salarios sectoriales se verifican por separado.',
    ],
    advertencia: 'La fecha del nuevo monto corresponde a enero de 2027. El decreto ordena emitir el acuerdo ministerial que formaliza la medida.',
    proximaRevision: 'al publicarse el acuerdo ministerial',
    dataAsOf: '2026-12-02',
    fuentes: [
      { nombre: 'Decreto Ejecutivo 538 · artículo 1 (Ministerio del Trabajo)', url: ECUADOR_SBU_2027.decree },
      { nombre: 'Registro Oficial · Tercer Suplemento 419, 30 de noviembre de 2026', url: ECUADOR_SBU_2027.registry },
      { nombre: 'Acuerdo Ministerial MDT-2025-195 · SBU de 2026', url: 'https://www.trabajo.gob.ec/wp-content/uploads/downloads/2026/01/ACUERDO-MINISTERIAL-MDT-2025-195.pdf' },
    ],
    calcRelacionada: { href: '/ec/trabajo/sueldo-neto', label: 'Calculadora de sueldo neto Ecuador' },
  },
  peru: {
    pais: 'Perú', audience: 'PE',
    slug: 'pe/datos-sueldo-minimo-peru-2027',
    slug2026: '/pe/datos-sueldo-minimo-peru-2026',
    pageTitle: 'Sueldo mínimo Perú 2027: RMV vigente y segundo aumento',
    pageDescription: 'La RMV en Perú es S/ 1.230 desde el 1 de octubre de 2026. El aumento a S/ 1.300 requiere otro decreto durante el primer semestre de 2027.',
    nombreDelMinimo: 'remuneración mínima vital (RMV)',
    vigenteHoy: 'S/ 1.230 mensuales desde el 1 de octubre de 2026',
    vigenteDetalle: 'El Decreto Supremo 015-2026-TR, publicado el 28 de septiembre de 2026, fijó este primer tramo para el régimen laboral de la actividad privada. Hasta el 30 de septiembre regía S/ 1.130.',
    estado2027: 'La RMV vigente es S/ 1.230 desde octubre de 2026. El segundo incremento de S/ 70, hasta S/ 1.300, está previsto por el DS 015-2026-TR, pero su aplicación requiere otro decreto supremo durante el primer semestre de 2027.',
    definicion: 'El DS 015-2026-TR establece que el segundo decreto se emitirá durante el primer semestre de 2027; todavía no se ha verificado una fecha efectiva específica.',
    mecanismo: 'La RMV se fija por decreto supremo del Ejecutivo, en el marco del diálogo social y la consulta al Consejo Nacional de Trabajo y Promoción del Empleo (CNTPE).',
    cronograma: [
      { fecha: '1 oct 2026 (vigente)', hito: 'Primer tramo: RMV de S/ 1.230 (+S/ 100), DS 015-2026-TR.' },
      { fecha: 'Primer semestre de 2027', hito: 'Nuevo decreto pendiente para el segundo tramo (+S/ 70, hasta S/ 1.300). No hay fecha de aplicación verificada.' },
    ],
    historico: [
      { anio: '2018', valor: 'S/ 930 (desde abr)', detalle: 'DS 004-2018-TR' },
      { anio: '2022', valor: 'S/ 1.025 (desde may)', detalle: 'DS 003-2022-TR' },
      { anio: '2025', valor: 'S/ 1.130 (desde ene)', detalle: 'DS 006-2024-TR' },
      { anio: '2026', valor: 'S/ 1.230 (desde oct)', detalle: 'DS 015-2026-TR' },
    ],
    queSeSabe: [
      'El decreto publicado el 28 de septiembre fija dos tramos de incremento de la RMV de los trabajadores del régimen laboral privado.',
      'El primero ya rige desde el 1 de octubre de 2026: S/ 1.230 al mes. La asignación familiar, cuando corresponde, pasó a S/ 123.',
      'El segundo tramo de S/ 70 requiere un decreto adicional. El plazo para emitirlo es el primer semestre de 2027.',
    ],
    advertencia: 'El segundo tramo sigue pendiente de publicación de otro decreto. No se debe tratar S/ 1.300 como sueldo mínimo ya vigente ni dar por confirmada una fecha de aplicación.',
    proximaRevision: 'primer semestre de 2027 (o cuando se publique el segundo decreto)',
    dataAsOf: '2026-12-24',
    fuentes: [
      { nombre: 'El Peruano — Decreto Supremo 015-2026-TR, arts. 1.1 y 1.2', url: 'https://busquedas.elperuano.pe/dispositivo/EX/2559163-1' },
      { nombre: 'Diario Oficial El Peruano — vigencia del primer tramo desde octubre', url: 'https://elperuano.pe/noticia/305879-desde-hoy-rige-la-nueva-rmv-sueldo-minimo-sube-a-s-1230-y-cambia-otros-conceptos-laborales' },
      { nombre: 'MTPE — Decreto Supremo 006-2024-TR (RMV anterior de S/ 1.130)', url: 'https://www.gob.pe/institucion/mtpe/normas-legales/6335262-006-2024-tr' },
    ],
  },
};
