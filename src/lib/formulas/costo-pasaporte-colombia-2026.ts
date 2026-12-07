import { passportCost } from '../data/colombia-documentos-2026';
import { fmtCOP } from '../data/colombia-2026.ts';
export interface Inputs {
  tipo: 'ordinario' | 'ejecutivo'; lugar: 'bogota' | 'valle_del_cauca' | 'otro_departamento';
  estampillas_departamentales?: number;
}
export interface Outputs { [k: string]: any; _insight?: any; }
export function compute(i: Inputs): Outputs {
  const result = passportCost(i.tipo, i.lugar, i.estampillas_departamentales);
  const total = result.total === null ? 'Subtotal nacional: ' + fmtCOP(result.base) : fmtCOP(result.total);
  const local = result.estampillas === null ? 'Por confirmar' : fmtCOP(result.estampillas);
  return { total_a_pagar: total, libreta: fmtCOP(result.libreta), impuesto_timbre: fmtCOP(result.timbre),
    estampillas_depto: local, detalle: `Libreta ${fmtCOP(result.libreta)} + timbre ${fmtCOP(result.timbre)}. Cargos departamentales: ${local}.`,
    _insight: { title: total, text: result.total === null ? 'Confirmá los cargos en la gobernación antes de calcular el total.' : 'El importe incluye los cargos locales que confirmaste, si corresponde. Verificá medios de pago y posibles exenciones en Cancillería.', tone: 'neutral' }
  };
}
