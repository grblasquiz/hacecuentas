#!/usr/bin/env python3
"""
Motor Discover — pieza mensual "Inflación de {mes}: cuánto perdiste".

Por qué existe: Google Discover es el único canal de Google que NO depende de
autoridad de dominio (feed por interés + frescura + imagen). Lo que le faltaba a
hacecuentas era COMBUSTIBLE: notas noticiosas frescas pegadas al calendario de
plata argentino. Esta es la pieza recurrente más data-backed: cuando INDEC
publica el IPC del mes (~mediados de mes), generamos una nota fechada HOY con el
dato real y el ángulo "cuánto perdió tu plata".

Patrón idéntico a generate-monthly-post.py (data LIVE, cero alucinación):
fetch argentinadatos → cómputo → post JSON → commit/push (GitHub Action) → deploy.

Uso:
  python3 scripts/generate-inflacion-post.py            # último mes publicado
  python3 scripts/generate-inflacion-post.py --dry-run  # imprime sin escribir
"""
import json
import sys
import ssl
import urllib.request
from datetime import datetime
from pathlib import Path

try:
    import certifi
    _SSL = ssl.create_default_context(cafile=certifi.where())
except Exception:
    _SSL = ssl.create_default_context()

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
         'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']


def fetch_inflacion():
    url = 'https://api.argentinadatos.com/v1/finanzas/indices/inflacion'
    req = urllib.request.Request(url, headers={'User-Agent': 'hacecuentas-discover/1.0'})
    with urllib.request.urlopen(req, timeout=20, context=_SSL) as r:
        return json.loads(r.read().decode('utf-8'))


def accumulate(values):
    """Inflación acumulada (%) a partir de una lista de IPC mensuales (%)."""
    factor = 1.0
    for v in values:
        factor *= (1 + (v or 0) / 100)
    return round((factor - 1) * 100, 1)


def generate(dry_run=False):
    serie = fetch_inflacion()
    if not serie:
        print('✗ sin datos de inflación')
        sys.exit(1)

    serie = [x for x in serie if x.get('valor') is not None]
    if len(serie) < 12:
        raise ValueError('Se necesitan doce meses de IPC para la variación interanual.')
    months = [int(x['fecha'][:4])*12 + int(x['fecha'][5:7]) for x in serie[-12:]]
    if any(new != old + 1 for old, new in zip(months, months[1:])):
        raise ValueError('La serie de IPC tiene meses faltantes o duplicados.')
    target = serie[-1]
    fecha = target['fecha']                 # 'YYYY-MM-DD'
    year, month = int(fecha[:4]), int(fecha[5:7])
    mes_nombre = MESES[month - 1]
    ipc_mes = round(target['valor'], 1)

    # Acumulada del año en curso (meses del mismo año hasta el target inclusive)
    ytd_vals = [x['valor'] for x in serie if int(x['fecha'][:4]) == year and int(x['fecha'][5:7]) <= month]
    ytd = accumulate(ytd_vals)

    # Acumulada últimos 12 meses
    last12 = accumulate([x['valor'] for x in serie[-12:]])

    # "Cuánto perdiste": $100.000 de hace 12 meses hoy compran...
    poder_100k = round(100000 / (1 + last12 / 100))
    perdida_100k = 100000 - poder_100k
    cuesta_100k = round(100000 * (1 + last12 / 100))
    # Formato AR: punto como separador de miles ($75.075, no $75,075)
    def ars(n):
        return f'{n:,}'.replace(',', '.')
    poder_s, perdida_s, cuesta_s = ars(poder_100k), ars(perdida_100k), ars(cuesta_100k)

    # Tabla últimos 6 meses
    rows = []
    for x in serie[-6:]:
        f = x['fecha']
        m = MESES[int(f[5:7]) - 1].capitalize()
        rows.append(f'<tr><td>{m} {f[:4]}</td><td>{round(x["valor"], 1)}%</td></tr>')
    tabla = ('<table><thead><tr><th>Mes</th><th>IPC mensual (INDEC)</th></tr></thead><tbody>'
             + ''.join(rows) + '</tbody></table>')

    today = datetime.now()
    slug = f'inflacion-{mes_nombre}-{year}-cuanto-perdiste'

    prev = serie[-2]
    prev_name = MESES[int(prev['fecha'][5:7]) - 1]
    prev_rate = round(prev['valor'], 1)
    delta = round(ipc_mes - prev_rate, 1)
    direction = 'subió' if delta > 0 else 'bajó' if delta < 0 else 'se mantuvo'
    prev_cost = 200000 * (1 + prev_rate / 100)
    total_cost = prev_cost * (1 + ipc_mes / 100)
    six = accumulate([x['valor'] for x in serie[-6:]])
    content = f'''<p>El INDEC publicó el IPC de <strong>{mes_nombre} {year}</strong>: la inflación del mes fue del <strong>{ipc_mes}%</strong>. Al encadenar las variaciones mensuales redondeadas, en lo que va del año acumula aproximadamente <strong>{ytd}%</strong> y en los últimos 12 meses, <strong>{last12}%</strong>. Traducido a tu bolsillo: <strong>$100.000</strong> que guardaste en pesos hace un año hoy tienen el poder de compra de apenas <strong>${poder_s}</strong> — perdiste cerca de <strong>${perdida_s}</strong> de valor real solo por la inflación. Visto al revés: lo que hace un año comprabas con $100.000, hoy te cuesta <strong>${cuesta_s}</strong>.</p>

<h2 id="dato">Inflación de {mes_nombre} {year}: el dato</h2>
<p>IPC mensual de los últimos 6 meses según INDEC:</p>
{tabla}
<p>Los seis cambios de la tabla acumulan cerca del {six}%. Para reproducir la cuenta, multiplicá un factor por mes. Cada factor equivale a uno más la tasa mensual dividida por cien. La serie oficial sin redondear puede dar una diferencia de décimas.</p>
<h2 id="que-significa">Qué cambió desde {prev_name}</h2>
<p>La tasa mensual {direction}. En {prev_name} se registró {prev_rate}% y en {mes_nombre}, {ipc_mes}%. La diferencia entre las tasas fue de {abs(delta)} puntos porcentuales en valor absoluto. Para ver el efecto en pesos hay que considerar que la segunda tasa se aplica sobre el precio actualizado del primer mes.</p>
<p>Si una lista de compras costaba $200.000 antes de empezar {prev_name}, al cierre de ese mes habría costado ${ars(round(prev_cost))} siguiendo el índice general. Al cierre de {mes_nombre} llegaría a ${ars(round(total_cost))}. La variación en pesos del segundo mes sería de ${ars(round(total_cost - prev_cost))}. Es una simulación con cantidades fijas. Tu gasto también depende de qué productos elegiste y en qué proporción.</p>
<h2 id="como-cubrirte">Cómo comparar tu ingreso con esta serie</h2>
<p>Tomá dos recibos con períodos equivalentes y separá los ingresos extraordinarios. Dividí el ingreso final por el inicial y después por el factor de inflación del mismo intervalo. Al restar uno y multiplicar por cien obtenés la diferencia porcentual de poder de compra. Podés <a href="/trabajo/sueldo-vs-inflacion">comparar tus recibos</a> o <a href="/calculadora-actualizacion-inflacion-ipc">actualizar un monto por fechas</a>.</p>
<p>La serie corresponde al <a href="https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31">IPC del INDEC</a> y se obtiene de <a href="https://api.argentinadatos.com/v1/finanzas/indices/inflacion">ArgentinaDatos</a>.</p>
'''

    post = {
        'slug': slug,
        'title': f'Inflación de {mes_nombre} de {year} y poder de compra',
        'ogTitle': f'Inflación de {mes_nombre} {year}: cuánto perdió tu plata',
        'description': (f'La inflación de {mes_nombre} {year} fue {ipc_mes}% (INDEC). Acumulada del año {ytd}%, '
                        f'12 meses {last12}%. Comparación en pesos con {prev_name}.'),
        'seoKeywords': [
            f'inflacion {mes_nombre} {year}',
            f'inflacion argentina {year}',
            'ipc indec mensual',
            'inflacion acumulada argentina',
            'cuanto perdi por la inflacion',
            'inflacion vs plazo fijo',
        ],
        'category': 'finanzas',
        'date': today.strftime('%Y-%m-%d'),
        'updatedDate': today.strftime('%Y-%m-%d'),
        'author': 'Hacé Cuentas',
        'readingTime': 4,
        'heroEmoji': '📈',
        'content': content,
        'relatedCalcs': [
            '/trabajo/sueldo-vs-inflacion',
            '/inversiones/plazo-fijo',
            '/finanzas-personales',
            '/finanzas-personales/dolar',
        ],
        'faq': [
            {'q': f'¿Cuál fue la inflación de {mes_nombre} {year}?',
             'a': f'Según el INDEC, el IPC de {mes_nombre} {year} fue del {ipc_mes}%. Al encadenar las variaciones mensuales redondeadas, en lo que va del año acumula aproximadamente {ytd}% y en los últimos 12 meses, {last12}%.'},
            {'q': '¿Cuánto perdió mi plata por la inflación?',
             'a': f'Con la inflación interanual del {last12}%, $100.000 de hace un año equivalen hoy a unos ${poder_s} de poder de compra: perdiste cerca de ${perdida_s} de valor real. Para tu monto exacto, usá la calculadora de inflación acumulada.'},
            {'q': '¿Cómo se calcula la inflación acumulada?',
             'a': 'No se suman los porcentajes: se multiplican los factores. Cada mes multiplica (1 + IPC/100); el acumulado es el producto menos 1. Por eso varios meses al 2-3% terminan dando un acumulado mayor a la suma simple.'},
            {'q': '¿El plazo fijo le gana a la inflación?',
             'a': f'Depende del mes. Hay que comparar la TNA mensual equivalente contra el IPC del mes ({ipc_mes}% en {mes_nombre}). Si la tasa mensual es menor, el plazo fijo pierde en términos reales aunque el saldo nominal crezca.'},
            {'q': '¿El IPC mide mi gasto personal?',
             'a': 'El IPC representa una canasta promedio. Tu gasto también cambia con las cantidades, las marcas y las promociones que elegís.'},
            {'q': '¿De dónde sale este dato?',
             'a': 'Del IPC oficial del INDEC, vía argentinadatos.com. La fecha de publicación arriba indica cuándo se actualizó esta nota.'},
            {'q': '¿Cada cuánto se actualiza esta nota?',
             'a': 'Cada edición conserva el dato del mes indicado. Para los períodos siguientes se publica una edición separada.'},
        ],
    }

    if dry_run:
        print(json.dumps(post, ensure_ascii=False, indent=2))
        print(f'\n--- {slug} | IPC {mes_nombre} {ipc_mes}% | YTD {ytd}% | 12m {last12}% | $100k→${poder_s}', file=sys.stderr)
        return

    out = Path('src/content/blog') / f'{slug}.json'
    if out.exists() and '--force' not in sys.argv:
        # Discover premia fecha de publicación estable: si ya existe la nota del
        # mes, NO la reescribimos (evita re-fechado diario en la ventana 14-17).
        print(f'• ya existe (skip, fecha preservada): {out}')
        return
    out.write_text(json.dumps(post, ensure_ascii=False, indent=2))
    print(f'✅ Post generado: {out}')
    print(f'   {mes_nombre} {year}: {ipc_mes}% | YTD {ytd}% | 12m {last12}% | $100k hoy → ${poder_s}')


if __name__ == '__main__':
    generate(dry_run='--dry-run' in sys.argv)
