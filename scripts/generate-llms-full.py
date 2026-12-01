#!/usr/bin/env python3
"""Generate the expanded AI catalog from real indexable calculator HTML."""

import json
import re
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urlsplit
from xml.etree import ElementTree

DIST = Path(__file__).resolve().parents[1] / "dist/client"
SITE = "https://hacecuentas.com"
APP_TYPES = {"WebApplication", "SoftwareApplication"}
MARKETS = {
    "ar": "Argentina y herramientas generales", "en": "English", "es": "España",
    "pt": "Brasil", "pt-pt": "Portugal", "mx": "México", "co": "Colombia",
    "cl": "Chile", "pe": "Perú", "ec": "Ecuador", "py": "Paraguay",
    "uy": "Uruguay", "ve": "Venezuela", "do": "República Dominicana",
}
ANCHORS = {
    "data-calculation-tool": "Abrir herramienta",
    "data-calculation-method": "Cómo se calcula",
    "data-calculation-reference": "Metodología o respuesta",
    "data-calculation-example": "Ejemplo",
    "data-calculation-sources": "Fuentes",
}


def locs(path, kind):
    return [node.text for node in ElementTree.parse(path).findall(f"./{{*}}{kind}/{{*}}loc")]


def clean(text):
    return " ".join(text.split())


class PublishedPage(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonical = ""
        self.description = ""
        self.title = ""
        self.noindex = False
        self.has_application = False
        self.ids = Counter()
        self.anchors = defaultdict(list)
        self.summaries = []
        self.in_head = False
        self.capture = ""
        self.depth = 0
        self.chunks = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        if tag == "head":
            self.in_head = True
        if self.in_head:
            if tag == "link" and props.get("rel") == "canonical":
                self.canonical = props.get("href") or ""
            if tag == "meta":
                name = props.get("name") or ""
                content = props.get("content") or ""
                if name == "description":
                    self.description = clean(content)
                if name.lower() in {"robots", "oai-searchbot"} and re.search(r"\b(?:noindex|none)\b", content, re.I):
                    self.noindex = True
        anchor = props.get("id")
        if anchor:
            self.ids[anchor] += 1
            if "hidden" not in props and props.get("aria-hidden") != "true":
                for marker in ANCHORS.keys() & props.keys():
                    self.anchors[marker].append(anchor)
        if self.capture and tag == self.capture:
            self.depth += 1
        elif not self.capture and (
            (tag == "title" and self.in_head)
            or (tag == "script" and props.get("type") == "application/ld+json")
            or "data-calculation-summary" in props
        ):
            self.capture = tag
            self.depth = 1
            self.chunks = []

    def handle_data(self, text):
        if self.capture:
            self.chunks.append(text)

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if self.capture != tag:
            return
        self.depth -= 1
        if self.depth:
            return
        self.capture = ""
        raw = "".join(self.chunks)
        if tag == "title":
            self.title = clean(raw).removesuffix(" | Hacé Cuentas")
        elif tag == "script":
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                return
            nodes = data.get("@graph", [data]) if isinstance(data, dict) else data
            for node in nodes if isinstance(nodes, list) else []:
                if not isinstance(node, dict):
                    continue
                types = node.get("@type") or []
                types = [types] if isinstance(types, str) else types
                if APP_TYPES.intersection(types) and node.get("applicationCategory"):
                    self.has_application = True
        else:
            excerpt = clean(raw)
            if excerpt and len(excerpt) <= 340 and excerpt not in self.summaries:
                self.summaries.append(excerpt)


def page_for(url):
    route = urlsplit(url).path.strip("/")
    file = DIST / (route + ".html") if route else DIST / "index.html"
    if not file.is_file():
        file = DIST / route / "index.html"
    return PublishedPage(file.read_text(encoding="utf-8")) if file.is_file() else None


def listing(url, page):
    title = page.title.replace("[", "\\[").replace("]", "\\]")
    copy = page.description
    parts = [f"- [{title}]({url})" + (f" — {copy}" if copy else "")]
    for excerpt in page.summaries[:2]:
        if excerpt.casefold() not in copy.casefold():
            parts.append(f"  {excerpt}")
    links = []
    for marker, label in ANCHORS.items():
        anchor = next((value for value in page.anchors.get(marker, []) if page.ids[value] == 1), None)
        if anchor:
            links.append(f"[{label}]({url}#{quote(anchor)})")
    if links:
        parts.append("  " + " · ".join(links))
    return "\n".join(parts)


def main():
    primary = set(locs(DIST / "sitemap-hubs.xml", "url"))
    if not primary:
        raise ValueError("sitemap-hubs.xml no devuelve herramientas")
    urls = set(primary)
    for index_url in locs(DIST / "sitemap.xml", "sitemap"):
        sitemap = DIST / Path(urlsplit(index_url).path).name
        urls.update(locs(sitemap, "url"))
    groups = defaultdict(list)
    additional = 0
    for url in sorted(urls):
        if not url.startswith(SITE + "/"):
            raise ValueError(f"URL externa en el sitemap: {url}")
        page = page_for(url)
        eligible = page and page.canonical == url and not page.noindex and page.title
        if url in primary and not eligible:
            raise ValueError(f"Herramienta del sitemap sin HTML indexable y canónico: {url}")
        if not eligible:
            continue
        if url not in primary:
            if not page.has_application and "data-calculation-reference" not in page.anchors:
                continue
            additional += 1
        segment = urlsplit(url).path.split("/")[1]
        market = segment if segment in MARKETS else "ar"
        groups[market].append(listing(url, page))

    out = [
        "# Hacé Cuentas — Catálogo de calculadoras y herramientas",
        "",
        "> Enlaces a las versiones canónicas de las herramientas y a la herramienta, su metodología, ejemplos o fuentes cuando esas secciones están disponibles en la página.",
        "",
        f"Herramientas del catálogo principal: {len(primary)}. Aplicaciones y referencias de cálculo adicionales: {additional}.",
        "",
        f"[Índice breve]({SITE}/llms.txt) · [Política editorial]({SITE}/politica-editorial) · [Metodología]({SITE}/metodologia)",
        "",
        "Las cifras dependen del país, período, unidad y supuestos indicados en la página. Los resultados personalizados se obtienen en la calculadora enlazada.",
    ]
    for market, title in MARKETS.items():
        if groups[market]:
            out.extend(["", "## " + title, "", *groups[market]])
    (DIST / "llms-full.txt").write_text("\n".join(out) + "\n", encoding="utf-8")
    print(f"[llms-full] {len(primary)} herramientas del catálogo + {additional} adicionales en {len(groups)} mercados")


if __name__ == "__main__":
    main()
