#!/usr/bin/env python3
"""
Genera post mensual auto para el blog con data fresca:
- Dólar (oficial, blue, MEP, CCL) del mes
- Inflación mensual AR
- Tasas de plazo fijo de bancos top
- Comparación y análisis

Se ejecuta vía GitHub Action el 1er lunes de cada mes.
Crea src/content/blog/YYYY-MM-informe-financiero-argentina.json
"""
import json
import urllib.request
import ssl
from html import escape
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo
from pathlib import Path

try:
    import certifi
    _ssl_ctx = ssl.create_default_context(cafile=certifi.where())
except Exception:
    _ssl_ctx = ssl.create_default_context()


def fetch_json(url):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'hacecuentas-monthly-post/1.0'})
        with urllib.request.urlopen(req, timeout=15, context=_ssl_ctx) as resp:
            return json.loads(resp.read().decode('utf-8'))
    except Exception as e:
        print(f'⚠️  No se pudo fetch {url}: {e}')
        return None


def fetch_dolar():
    """Fetch cotizaciones del dólar desde dolarapi.com."""
    data = fetch_json('https://dolarapi.com/v1/dolares')
    if not data:
        return {}
    result = {}
    for d in data:
        result[d['casa']] = {
            'compra': d.get('compra'),
            'venta': d.get('venta'),
        }
    return result


def fetch_inflacion():
    """Inflación mensual últimos meses desde argentinadatos.com."""
    data = fetch_json('https://api.argentinadatos.com/v1/finanzas/indices/inflacion')
    if not data:
        return []
    return data[-6:]  # últimos 6 meses


def fetch_plazofijo():
    """Tasas de plazo fijo de bancos."""
    data = fetch_json('https://api.argentinadatos.com/v1/finanzas/tasas/plazoFijo')
    if not data:
        return []
    return sorted(data, key=lambda x: x.get('tnaClientes', 0), reverse=True)[:10]


def brecha_pct(oficial, otro):
    if not oficial or not otro:
        return None
    return round((otro / oficial - 1) * 100, 1)


def publication_date_for(out: Path, refresh_date: str) -> str:
    """Preserve the edition's original publication date on later data refreshes."""
    current = date.fromisoformat(refresh_date)
    if not out.exists():
        return current.isoformat()
    stored = json.loads(out.read_text(encoding='utf-8')).get('date')
    if not isinstance(stored, str):
        raise ValueError(f'Missing original publication date in {out}')
    published = date.fromisoformat(stored)
    if stored != published.isoformat() or published > current:
        raise ValueError(f'Invalid publication date in {out}')
    return stored


def generate_post():
    today = datetime.now(ZoneInfo("America/Argentina/Buenos_Aires"))
    mes_es = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
              'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][today.month - 1]
    month_slug = today.strftime('%Y-%m')
    slug = f'informe-financiero-argentina-{month_slug}'
    out = Path('src/content/blog') / f'{slug}.json'
    published = publication_date_for(out, today.date().isoformat())

    dolares = fetch_dolar()
    inflacion = fetch_inflacion()
    plazofijo = fetch_plazofijo()

    if not dolares.get('oficial', {}).get('venta') or not inflacion or not plazofijo:
        raise ValueError('Fuentes incompletas. Se conserva la edición anterior.')

    # --- Build content ---
    oficial_v = dolares.get('oficial', {}).get('venta', 0)
    blue_v = dolares.get('blue', {}).get('venta', 0)
    mep_v = dolares.get('bolsa', {}).get('venta', 0)
    ccl_v = dolares.get('contadoconliqui', {}).get('venta', 0)

    brecha_blue = brecha_pct(oficial_v, blue_v)
    brecha_mep = brecha_pct(oficial_v, mep_v)
    brecha_ccl = brecha_pct(oficial_v, ccl_v)

    # Tabla dólar
    dolar_rows = []
    for casa, label in [('oficial', 'Oficial'), ('blue', 'Blue'), ('bolsa', 'MEP'),
                         ('contadoconliqui', 'CCL'), ('tarjeta', 'Tarjeta'), ('cripto', 'Cripto')]:
        d = dolares.get(casa)
        if d:
            dolar_rows.append(f'<tr><td><strong>{label}</strong></td><td>${d.get("compra") or "—"}</td><td>${d.get("venta") or "—"}</td></tr>')
    dolar_table = '<table><thead><tr><th>Tipo</th><th>Compra</th><th>Venta</th></tr></thead><tbody>' + ''.join(dolar_rows) + '</tbody></table>'

    # Tabla inflación
    if inflacion:
        inf_rows = []
        for item in inflacion[-6:]:
            fecha = item.get('fecha', '')
            valor = item.get('valor', 0)
            inf_rows.append(f'<tr><td>{fecha}</td><td>{valor}%</td></tr>')
        inf_table = '<table><thead><tr><th>Mes</th><th>IPC mensual</th></tr></thead><tbody>' + ''.join(inf_rows) + '</tbody></table>'
        ultimo_ipc = inflacion[-1].get('valor', 0) if inflacion else 0
    else:
        inf_table = '<p><em>Datos de inflación no disponibles.</em></p>'
        ultimo_ipc = 0

    # Tabla de ofertas, no necesariamente de bancos distintos.
    pf_issuer_note = ""
    if plazofijo:
        pf_rows = []
        seen = set()
        for pf in plazofijo[:10]:
            key = (pf.get('entidad', '').strip().casefold(), pf.get('tnaClientes'))
            if key in seen:
                continue
            seen.add(key)
            entidad = pf.get('entidad', '')
            if entidad.strip().casefold() == 'cocos':
                entidad = 'Banco Voii S.A. (app de Cocos)'
                pf_issuer_note = '<p>El <a href="https://cocos.capital/inversiones/plazo-fijo">plazo fijo tradicional de la app de Cocos</a> lo emite Banco Voii S.A.; no es otro banco. La tabla conserva las tasas informadas por la fuente de datos y no confirma que ambas ofertas tengan las mismas condiciones. Verificá la tasa, el monto mínimo y el canal antes de constituirlo.</p>'
            tna = pf.get('tnaClientes', 0) or 0
            pf_rows.append(f'<tr><td>{escape(entidad)}</td><td>{round(tna * 100, 2)}%</td></tr>')
        pf_table = '<table><thead><tr><th>Entidad o canal</th><th>TNA clientes</th></tr></thead><tbody>' + ''.join(pf_rows) + '</tbody></table>'
    else:
        pf_table = '<p><em>Datos de plazo fijo no disponibles.</em></p>'

    # Un ejemplo a partir del corte de esta edición, sin recomendar instrumentos.
    def ars(amount):
        return f'{amount:,.2f}'.translate(str.maketrans(',.', '.,'))

    comparison = ''
    if mep_v and oficial_v:
        delta = (mep_v - oficial_v) * 100
        comparison = (
            f'<p>Para un gasto de USD 100, las referencias vendedoras del {today.day} de {mes_es} '
            f'dan ${ars(100*oficial_v)} al oficial y ${ars(100*mep_v)} al MEP. '
            f'La diferencia MEP menos oficial es de ${ars(delta)} antes de cargos. '
            'Si tenés un monto en pesos, dividilo por la cotización vendedora para estimar cuántos dólares cubre.</p>'
        )
    base_rate = plazofijo[0].get('tnaClientes') or 0
    interest = ars(100000 * base_rate * 30 / 365)
    # --- Narrative ---
    content_html = f'''<p>Informe mensual con la foto financiera de Argentina con corte al <strong>{today.day} de {mes_es} de {today.year}</strong>: cotizaciones de compra y venta, inflación publicada y ofertas de depósitos a 30 días. Los importes están expresados en pesos argentinos.</p>

<h2 id="dolar">Cotizaciones de {mes_es} por tipo de dólar</h2>
<p>Al {today.day} de {mes_es} de {today.year} la cotización del dólar en sus distintas variantes:</p>
{dolar_table}
{comparison}
'''

    if any(b is not None for b in (brecha_blue, brecha_mep, brecha_ccl)):
        content_html += f'<h3>Brecha cambiaria</h3><ul>'
        if brecha_blue is not None:
            content_html += f'<li><strong>Blue vs oficial</strong>: {brecha_blue}%</li>'
        if brecha_mep is not None:
            content_html += f'<li><strong>MEP vs oficial</strong>: {brecha_mep}%</li>'
        if brecha_ccl is not None:
            content_html += f'<li><strong>CCL vs oficial</strong>: {brecha_ccl}%</li>'
        content_html += '</ul>'
        content_html += '<p>Dividimos el precio de venta de cada alternativa por la venta oficial, restamos uno y multiplicamos por cien. Un signo negativo indica que la alternativa estaba por debajo de la referencia en ese corte.</p>'

    content_html += f'''
<h2 id="inflacion">Inflación reciente</h2>
<p>El IPC mensual de los últimos 6 meses (INDEC):</p>
{inf_table}
<p>Si tu ahorro está en pesos, el interés tiene que <strong>superar la inflación</strong> para que realmente rinda. Consultá nuestro <a href="/calculadora-actualizacion-inflacion-ipc">cálculo por IPC</a> para ver cuánto perdió tu dinero.</p>

<h2 id="plazo-fijo">Plazo fijo: tasas de referencia</h2>
<p>Tasas TNA de plazo fijo tradicional a 30 días al {today.day} de {mes_es} de {today.year}:</p>
{pf_table}
{pf_issuer_note}
<p>Para probar otro importe, usá el <a href="/inversiones/plazo-fijo">hub de plazo fijo</a>. Comparalo con la inflación: si el rendimiento efectivo del período es <em>menor</em> al IPC, tu dinero pierde poder adquisitivo aunque el saldo nominal crezca.</p>

<h2 id="recomendaciones">Cómo comparar las tasas en {mes_es}</h2>
<p>Un depósito ilustrativo de $100.000 a la tasa nominal anual del {round(base_rate*100,2)}% de la primera fila generaría ${interest} de interés simple en 30 días con base de 365 días. Multiplicá el capital por la tasa en forma decimal y por 30/365. Verificá si la oferta elegida requiere cuenta, monto mínimo o un canal de contratación específico.</p>
<p>La última observación de precios es del {escape(str(inflacion[-1]['fecha']))}. Compará períodos completos y coincidentes. Si todavía no se conoce el IPC del período del depósito, el rendimiento real final sigue pendiente.</p>
<h2 id="calcs">Fuentes y metodología</h2>
<p>Las cotizaciones proceden de <a href="https://dolarapi.com/docs/argentina/">DolarAPI</a>. ArgentinaDatos aporta las series de <a href="https://api.argentinadatos.com/v1/finanzas/indices/inflacion">inflación</a> y <a href="https://api.argentinadatos.com/v1/finanzas/tasas/plazoFijo">tasas</a>. Contrastá las fechas con el <a href="https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31">IPC del INDEC</a> y las condiciones con el <a href="https://www.bcra.gob.ar/plazos-fijos-online/">comparador del BCRA</a>.</p>
'''

    post = {
        'slug': slug,
        'title': f'Informe financiero Argentina — {mes_es} {today.year} | Hacé Cuentas',
        'description': f'Cotización del dólar, inflación, plazo fijo y análisis financiero para Argentina en {mes_es} {today.year}. Datos oficiales de BCRA e INDEC, actualizados semanalmente.',
        'seoKeywords': [
            f'informe financiero {today.year}', 'dolar hoy', 'inflacion argentina', 'plazo fijo tasas', 'dolar blue', 'dolar mep',
            f'finanzas argentina {mes_es}', 'tasas plazo fijo bancos',
        ],
        'category': 'finanzas',
        'date': published,
        'updatedDate': today.strftime('%Y-%m-%d'),
        'author': 'Hacé Cuentas',
        'readingTime': 6,
        'heroEmoji': '📊',
        'content': content_html,
        'relatedCalcs': [
            '/finanzas-personales/dolar',
            '/inversiones/plazo-fijo',
            '/inversiones/interes-compuesto',
            '/trabajo/sueldo-vs-inflacion',
        ],
        'faq': [
            {
                'q': '¿Con qué frecuencia se actualiza este informe?',
                'a': 'Cada edición mensual puede actualizarse con nuevos datos del BCRA, INDEC y dolarapi. La fecha de publicación permanece fija; el corte de datos está indicado al comienzo del informe.',
            },
            {
                'q': '¿Esto es consejo financiero?',
                'a': 'No. Es información educativa y de síntesis de datos públicos. Las decisiones financieras importantes deberían tomarse consultando con un profesional idóneo.',
            },
            {
                'q': '¿De dónde vienen los datos?',
                'a': 'Cotizaciones del dólar de <strong>dolarapi.com</strong> (que agrega BCRA y fuentes del mercado). Inflación de <strong>INDEC</strong> vía argentinadatos.com. Plazo fijo de <strong>BCRA</strong> vía argentinadatos.com.',
            },
        ],
    }

    if out.exists() and json.loads(out.read_text()).get('newsSitemap') is False:
        post['newsSitemap'] = False
    out.write_text(json.dumps(post, ensure_ascii=False, indent=2))
    print(f'✅ Post generado: {out}')
    print(f'   Dólar oficial: ${oficial_v}')
    print(f'   Dólar blue: ${blue_v} (brecha {brecha_blue}%)')
    print(f'   IPC último mes: {ultimo_ipc}%')
    print(f'   Top plazo fijo: {plazofijo[0].get("entidad") if plazofijo else "—"}')


if __name__ == '__main__':
    generate_post()
