import type { HubData } from '../types';

export const hub: HubData = {
  slug: 'co/vida/documentos-y-pasaporte',
  title: "Pasaporte y cédula Colombia 2026: costo, plazos y vigencia",
  description: "Cuánto cuesta el pasaporte colombiano 2026 y la cédula de ciudadanía: precio, plazos de entrega y vigencia de cada documento, en una sola página.",
  silo: "Documentos en Colombia",
  siloHref: '/co/vida',
  locale: 'co',
  eyebrow: "Colombia · Documentos en Colombia",
  h1: "¿Cuánto cuestan y cuánto duran el pasaporte y la cédula en Colombia?",
  lede: "Elige tu caso y completa sólo sus campos. Este hub conserva las 2 fórmulas originales y reúne la decisión en una sola página.",
  stamps: ['2 calculadoras adentro', 'Fuentes oficiales', 'Tarifas consultadas el 07/12/2026'],
  resultLabel: "Tu resultado",
  cases: { title: "¿Qué necesitas calcular?", intro: "Elige el documento. Calculá únicamente los cargos confirmados.", items: [
  {
    "id": "c1",
    "label": "Calculadora del costo del pasaporte colombiano 2026",
    "hint": "En Bogotá el ordinario cuesta $195.600 ($116.600 de libreta + $79.000 de timbre) y el ejecutivo $335.400 (Resolución 03969 de 2026). Fuera de Bogotá se suman los cargos departamentales que informe la gobernación.",
    "yes": [
      "En Bogotá el ordinario cuesta $195.600 ($116.600 de libreta + $79.000 de timbre) y el ejecutivo $335.400 (Resolución 03969 de 2026). Fuera de Bogotá se suman los cargos departamentales que informe la gobernación."
    ],
    "warn": [
      "Resultado orientativo: verifica los datos de entrada y la fuente aplicable."
    ],
    "plazo": "Tarifas de Cancillería consultadas el 7/12/2026.",
    "answer": "En Bogotá el ordinario cuesta $195.600 ($116.600 de libreta + $79.000 de timbre) y el ejecutivo $335.400 (Resolución 03969 de 2026). Fuera de Bogotá se suman los cargos departamentales que informe la gobernación."
  },
  {
    "id": "c2",
    "label": "Cédula de Ciudadanía Colombia: costos, plazos y validez",
    "hint": "La Cédula de Ciudadanía es el documento oficial de identidad en Colombia expedido por la Registraduría Nacional. La cédula se expide al cumplir 18 años; extranjería corresponde a titulares de visas elegibles conforme a Migración Colombia.",
    "yes": [
      "Primera vez digital: gratuita desde los 18 años. Duplicado y rectificación: $76.100 digital o $67.350 amarilla con hologramas, según formato disponible. Cédula de extranjería inicial: tarifa general $294.000, con excepciones. No se estima vencimiento sin documento."
    ],
    "warn": [
      "Resultado orientativo: verifica los datos de entrada y la fuente aplicable."
    ],
    "plazo": "Tarifas oficiales consultadas el 7/12/2026.",
    "answer": "La Cédula de Ciudadanía es el documento oficial de identidad en Colombia expedido por la Registraduría Nacional. La cédula se expide al cumplir 18 años; extranjería corresponde a titulares de visas elegibles conforme a Migración Colombia."
  }
] },
  inputsTitle: "Tus datos",
  inputsIntro: "Cada campo indica a qué caso pertenece; los demás se ignoran.",
  fields: [
  {
    "id": "c1__tipo",
    "label": "Calculadora del costo del pasaporte colombiano 2026: Tipo de pasaporte",
    "type": "select",
    "value": "ordinario",
    "options": [
      {
        "value": "ordinario",
        "label": "Ordinario (32 páginas)"
      },
      {
        "value": "ejecutivo",
        "label": "Ejecutivo (48 páginas)"
      }
    ],
    "thousands": false
  },
  {
    "id": "c1__lugar",
    "label": "Calculadora del costo del pasaporte colombiano 2026: Dónde lo tramitas",
    "type": "select",
    "value": "bogota",
    "options": [
      {
        "value": "bogota",
        "label": "Bogotá (Cancillería — sin estampillas)"
      },
      {
        "value": "valle_del_cauca",
        "label": "Valle del Cauca (confirmá cargos locales)"
      },
      {
        "value": "otro_departamento",
        "label": "Otro departamento (confirmá cargos locales)"
      }
    ],
    "thousands": false
  },
  {
    "id": "c1__estampillas_departamentales",
    "label": "Cargos locales confirmados (COP)",
    "type": "number",
    "value": "",
    "min": 0,
    "step": 1000,
    "thousands": false,
    "help": "Fuera de Bogotá, ingresá los cargos locales confirmados por la gobernación. Si faltan, sólo se informa el subtotal nacional."
  },
  {
    "id": "c2__tipo_tramite",
    "label": "Cédula de Ciudadanía Colombia: costos, plazos y validez: Tipo de trámite",
    "type": "select",
    "value": "primera_vez",
    "options": [
      {
        "value": "primera_vez",
        "label": "Primera vez (mayoría de edad)"
      },
      {
        "value": "duplicado",
        "label": "Duplicado (pérdida/robo/deterioro)"
      },
      {
        "value": "rectificacion",
        "label": "Rectificación de datos"
      },
      {
        "value": "renovacion",
        "label": "Renovación (vencimiento)"
      },
      {
        "value": "extranjeria",
        "label": "Cédula de extranjería"
      }
    ],
    "thousands": false
  },
  {
    "id": "c2__formato",
    "label": "Formato de cédula para duplicado o rectificación",
    "type": "select",
    "value": "digital",
    "options": [{"value":"digital","label":"Digital / policarbonato"},{"value":"amarilla","label":"Amarilla con hologramas"}],
    "thousands": false
  },
  {
    "id": "c2__departamento",
    "label": "Cédula de Ciudadanía Colombia: costos, plazos y validez: Departamento donde se tramita",
    "type": "select",
    "value": "bogota",
    "options": [
      {
        "value": "bogota",
        "label": "Bogotá D.C."
      },
      {
        "value": "antioquia",
        "label": "Antioquia"
      },
      {
        "value": "atlantico",
        "label": "Atlántico"
      },
      {
        "value": "bolivar",
        "label": "Bolívar"
      },
      {
        "value": "boyaca",
        "label": "Boyacá"
      },
      {
        "value": "caldas",
        "label": "Caldas"
      },
      {
        "value": "caqueta",
        "label": "Caquetá"
      },
      {
        "value": "cauca",
        "label": "Cauca"
      },
      {
        "value": "cesar",
        "label": "Cesar"
      },
      {
        "value": "cordoba",
        "label": "Córdoba"
      },
      {
        "value": "cundinamarca",
        "label": "Cundinamarca"
      },
      {
        "value": "guainia",
        "label": "Guainía"
      },
      {
        "value": "guajira",
        "label": "Guajira"
      },
      {
        "value": "guaviare",
        "label": "Guaviare"
      },
      {
        "value": "huila",
        "label": "Huila"
      },
      {
        "value": "magdalena",
        "label": "Magdalena"
      },
      {
        "value": "meta",
        "label": "Meta"
      },
      {
        "value": "nariño",
        "label": "Nariño"
      },
      {
        "value": "norte_santander",
        "label": "Norte de Santander"
      },
      {
        "value": "putumayo",
        "label": "Putumayo"
      },
      {
        "value": "quindio",
        "label": "Quindío"
      },
      {
        "value": "risaralda",
        "label": "Risaralda"
      },
      {
        "value": "santander",
        "label": "Santander"
      },
      {
        "value": "sucre",
        "label": "Sucre"
      },
      {
        "value": "tolima",
        "label": "Tolima"
      },
      {
        "value": "valle",
        "label": "Valle del Cauca"
      },
      {
        "value": "vaupes",
        "label": "Vaupés"
      },
      {
        "value": "vichada",
        "label": "Vichada"
      }
    ],
    "thousands": false
  },
  {
    "id": "c2__edad",
    "label": "Cédula de Ciudadanía Colombia: costos, plazos y validez: Edad (años)",
    "type": "number",
    "value": 1,
    "min": 0,
    "max": 120,
    "thousands": false,
    "help": "Requerido para mayoría de edad (≥18 años)"
  },
  {
    "id": "c2__expedicion_anterior",
    "label": "Cédula de Ciudadanía Colombia: costos, plazos y validez: ¿Tiene cédula anterior expedida?",
    "type": "radio",
    "value": 1,
    "options": [
      {
        "value": "si",
        "label": "Sí"
      },
      {
        "value": "no",
        "label": "No"
      }
    ],
    "thousands": false
  }
],
  fineprint: "Estimación informativa. Verifica los datos y las fuentes oficiales antes de decidir.",
  chart: { type: 'bars', caption: "Los principales resultados numéricos de la fórmula seleccionada." },
  breakdownTitle: "Resultados de la fórmula",
  breakdownIntro: "Cada resultado se basa en tarifas oficiales y los cargos locales que confirmaste.",
  faq: [
  {
    "q": "¿Cuánto cuesta el pasaporte colombiano en 2026?",
    "a": "En Bogotá el ordinario cuesta $195.600 ($116.600 de libreta + $79.000 de timbre) y el ejecutivo $335.400 (Resolución 03969 de 2026). Fuera de Bogotá se suman los cargos departamentales que informe la gobernación."
  },
  {
    "q": "¿Por qué el pasaporte cuesta distinto según el departamento?",
    "a": "Las gobernaciones pueden agregar impuestos y estampillas al subtotal nacional. Consultá el monto local; el calculador no inventa una tarifa departamental."
  },
  {
    "q": "¿Qué incluye el precio de $195.600 del ordinario?",
    "a": "$116.600 de la libreta más $79.000 de impuesto de timbre, según tarifas de Cancillería. Fuera de Bogotá pueden sumarse cargos locales."
  },
  {
    "q": "¿Qué diferencia hay entre pasaporte ordinario y ejecutivo?",
    "a": "El ordinario tiene 32 páginas y el ejecutivo 48; ambos tienen vigencia de 10 años. En Bogotá la diferencia de tarifa es $139.800."
  },
  {
    "q": "¿Cuánto tarda la entrega del pasaporte?",
    "a": "Cancillería informa 24 a 48 horas en Bogotá, 48 horas en gobernaciones (confirmar según operación local) y 8 días hábiles en consulados, sujetos a condiciones operativas."
  },
  {
    "q": "¿Tengo que cambiar mi pasaporte por el nuevo diseño?",
    "a": "Cancillería informa que circulan dos diseños válidos. Consultá las reglas de expedición de la Resolución 10927 de 2026 antes de solicitar un nuevo documento."
  },
  {
    "q": "¿La cédula de ciudadanía digital por primera vez es gratis?",
    "a": "Sí, al cumplir 18 años es gratuita. La atención inicial digital es presencial y sin cita según Registraduría."
  },
  {
    "q": "¿Cuánto cuesta duplicar o rectificar la cédula en 2026?",
    "a": "La tarifa nacional es $76.100 para digital/policarbonato y $67.350 para amarilla con hologramas, según Resolución 1500/2026. Confirmá el formato disponible."
  },
  {
    "q": "¿Cuánto cuesta la cédula de extranjería?",
    "a": "La expedición inicial tiene tarifa general $294.000 y entrega estimada de 10 días hábiles desde el pago. Hay excepciones por nacionalidad, edad y caso. Consultá Migración Colombia."
  }
],
  sources: [
  {
    "name": "Costos y medios de pago",
    "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
    "publisher": "Cancillería de Colombia"
  },
  {
    "name": "Resolución 03969 de 2026",
    "url": "https://www.cancilleria.gov.co/sites/default/files/FOTOS2025/RESOLUCION%2003969%20DE%202026.pdf",
    "publisher": "Cancillería de Colombia",
    "date": "2026"
  },
  {
    "name": "Preguntas frecuentes y requisitos, Resolución 10927",
    "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
    "publisher": "Cancillería de Colombia"
  },
  {
    "name": "Tarifas vigentes Resolución 1500/2026",
    "url": "https://www.registraduria.gov.co/tarifas-vigentes.html",
    "publisher": "Registraduría Nacional",
    "date": "2026"
  },
  {
    "name": "Cédula digital primera vez",
    "url": "https://www.registraduria.gov.co/Cedula-digital-Primera-vez-7585.html",
    "publisher": "Registraduría Nacional"
  },
  {
    "name": "Cédula de extranjería, expedición inicial",
    "url": "https://www.migracioncolombia.gov.co/tramites-y-servicios/tramites-generales/cedula-de-extranjeria",
    "publisher": "Migración Colombia"
  }
],
  replaces: [
    '/co/calculadora-costo-pasaporte-colombia-2026-departamento', // Absorbida como caso calculable con formulaId costo-pasaporte-colombia-2026.
    '/co/calculadora-curp-colombia-cedula-ciudadania-extranjeria-validez', // Absorbida como caso calculable con formulaId curp-colombia-cedula-ciudadania-extranjeria-validez.
  ],
  lastReviewed: '2026-08-16',
  lastContentUpdate: '2026-12-07',
};
