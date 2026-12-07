import { cedulaCost } from '../data/colombia-documentos-2026';
export interface Inputs {
  tipo_tramite: 'primera_vez' | 'duplicado' | 'rectificacion' | 'renovacion' | 'extranjeria';
  departamento: string; edad: number; expedicion_anterior: 'si' | 'no'; formato?: 'digital' | 'amarilla';
}
export interface Outputs { [key: string]: any; }
export function compute(i: Inputs): Outputs {
  const r = cedulaCost(i.tipo_tramite || 'primera_vez', i.formato || 'digital', Number(i.edad ?? 18));
  return { costo_tramite: r.costo === null ? 'No informado / no aplica' : r.costo,
    plazo_dias: r.entrega, validez_anios: r.vigencia, fecha_vencimiento: 'Consultar documento',
    requiere_foto: 'Consultar requisitos oficiales', requiere_comprobante: r.requisito,
    valida_voto: 'La identificación no determina por sí sola la habilitación electoral',
    _insight: { title: r.aplica ? 'Tarifa de referencia' : 'Trámite no aplicable', text: r.nota, tone: 'neutral' }
  };
}
