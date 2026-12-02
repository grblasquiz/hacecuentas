// Resolución ANSES 328/2026, anexos I y V, zona general.
export const ASIGNACIONES_DIC_2026 = {
  periodo: 'diciembre de 2026',
  auhGeneral: 163075,
  auhDiscapacidad: 530982,
  aue: 163075,
  pctRetenido: .2,
  ayudaEscolar: 55672,
  // Refuerzo único del ciclo lectivo 2026: Decreto 115/2026 y Res. 78/2026.
  pisoAyudaEscolarCiclo2026: 85000,
  suaf: {
    topeIgf: 6685626,
    topeIndividual: 3342813,
    tramos: [
      { limite: 1262514, asignacion: 81549 },
      { limite: 1851599, asignacion: 55010 },
      { limite: 2137730, asignacion: 33273 },
      { limite: 6685626, asignacion: 17171 },
    ],
    discapacidad: [265504, 187829, 118544],
  },
  fuente: 'https://www.boletinoficial.gob.ar/detalleAviso/primera/351087/20261201',
} as const;
