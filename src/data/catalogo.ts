export interface ProductVariant {
  label: string;
  price: number;
  type: "detal" | "mayorista";
  unitNote?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price?: number;
  priceDisplay: string;
  variants?: ProductVariant[];
  desc: string;
  badge?: string;
  featured?: boolean;
  images: string[];
}

export interface CatalogCategory {
  id: string;
  title: string;
  shortDesc: string;
  group: "tradicional" | "leche" | "industrial" | "combos";
  note?: string;
  items: ProductItem[];
}

export const formatCOP = (value: number): string =>
  value > 0 ? `$${value.toLocaleString("es-CO")}` : "Cotizar";

export const catalogCategories: CatalogCategory[] = [
  {
    id: "bocadillo-tradicional",
    title: "Bocadillo Veleño Tradicional",
    shortDesc: "Hoja de bijao, lonjas extrafinas, combinados y displays para tienda.",
    group: "tradicional",
    note: "Elaborado con guayaba seleccionada de la provincia de Vélez · Disponible al detal y en caja mayorista",
    items: [
      {
        id: "boc-bijao-20",
        name: "Bocadillo en Hoja de Bijao (Paquete x 20 uds)",
        priceDisplay: "$12.500",
        badge: "Más vendido",
        featured: true,
        desc: "El auténtico bocadillo veleño envuelto en hoja natural de bijao que conserva su aroma y frescura.",
        images: [
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (1 Paq x 20 uds)", price: 12500, type: "detal" },
          { label: "Mayorista (Caja x 12 paq)", price: 126000, type: "mayorista" },
        ],
      },
      {
        id: "boc-lonja-500",
        name: "Lonja de Bocadillo Extrafino (500g)",
        priceDisplay: "$14.000",
        desc: "Corte tradicional en bloque de 500 gramos, textura firme y balance perfecto de dulce.",
        images: [
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (500g)", price: 14000, type: "detal" },
          { label: "Mayorista (Caja x 12 uds)", price: 144000, type: "mayorista" },
        ],
      },
      {
        id: "boc-combinado-18",
        name: "Bocadillo Combinado Guayaba & Leche",
        priceDisplay: "$15.000",
        badge: "Favorito",
        desc: "Tres capas tradicionales (guayaba roja, blanca y arequipe) en paquete de 18 unidades.",
        images: [
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (1 Paq)", price: 15000, type: "detal" },
          { label: "Mayorista (Caja x 12 paq)", price: 156000, type: "mayorista" },
        ],
      },
      {
        id: "boc-lonchera-display",
        name: "Mini Bocadillo Lonchera / Tienda (Display x 30 uds)",
        priceDisplay: "$16.500",
        desc: "Empaque individual hermético ideal para tiendas de barrio, cafeterías y loncheras.",
        images: [
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (Display x 30)", price: 16500, type: "detal" },
          { label: "Mayorista (Caja x 10 displays)", price: 145000, type: "mayorista" },
        ],
      },
      {
        id: "boc-sin-azucar",
        name: "Bocadillo de Guayaba Sin Azúcar Añadida",
        priceDisplay: "$16.000",
        desc: "Endulzado naturalmente para quienes cuidan su consumo de azúcar sin perder el sabor veleño.",
        images: [
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (Paq x 12 uds)", price: 16000, type: "detal" },
          { label: "Mayorista (Caja x 12 paq)", price: 168000, type: "mayorista" },
        ],
      },
    ],
  },
  {
    id: "manjares-y-leche",
    title: "Manjares de Leche y Arequipes",
    shortDesc: "Arequipe artesanal de paila, panelitas de leche, cortado y cocadas.",
    group: "leche",
    note: "Dulces artesanales preparados con leche fresca de la región",
    items: [
      {
        id: "arequipe-500",
        name: "Arequipe Artesanal Veleño",
        priceDisplay: "$13.000",
        featured: true,
        desc: "Textura cremosa y cocción lenta en paila tradicional. Ideal para untar o acompañar obleas.",
        images: [
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (500g)", price: 13000, type: "detal" },
          { label: "Mayorista (Caja x 12 uds)", price: 132000, type: "mayorista" },
        ],
      },
      {
        id: "panelitas-leche",
        name: "Panelitas de Leche Tradicionales (Paq x 20 uds)",
        priceDisplay: "$11.500",
        desc: "Suaves, dulces y recién hechas. Un clásico infaltable en cafeterías y tiendas típicas.",
        images: [
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (1 Paq)", price: 11500, type: "detal" },
          { label: "Mayorista (Caja x 12 paq)", price: 118000, type: "mayorista" },
        ],
      },
      {
        id: "cortado-leche-guayaba",
        name: "Cortado de Leche con Guayaba",
        priceDisplay: "$14.500",
        desc: "Combinación tradicional santandereana de leche cortada caramelizada y centro de guayaba.",
        images: [
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (400g)", price: 14500, type: "detal" },
          { label: "Mayorista (Caja x 12 uds)", price: 150000, type: "mayorista" },
        ],
      },
      {
        id: "cocadas-surtidas",
        name: "Cocadas Artesanales (Blanca y Arequipe)",
        priceDisplay: "$12.000",
        desc: "Coco rallado natural caramelizado con leche y panela. Paquete x 12 unidades.",
        images: [
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (Paq x 12)", price: 12000, type: "detal" },
          { label: "Mayorista (Caja x 12 paq)", price: 124000, type: "mayorista" },
        ],
      },
    ],
  },
  {
    id: "linea-panaderia-industrial",
    title: "Línea Panadería e Industrial (B2B)",
    shortDesc: "Bloques horneables de 5 kg, arequipe repostero y jaleas para negocios.",
    group: "industrial",
    note: "Insumos directos de fábrica para panaderías, pastelerías, restaurantes y hoteles",
    items: [
      {
        id: "bloque-horneable-5kg",
        name: "Bocadillo Horneable en Bloque (5 kg)",
        priceDisplay: "$48.000",
        badge: "Uso Panadero",
        featured: true,
        desc: "Fórmula termoestable que no se derrite ni humedece la masa en el horno. Ideal para roscones y pasteles de gloria.",
        images: [
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Unidad (Bloque 5 kg)", price: 48000, type: "detal" },
          { label: "Mayorista (Pack x 5 bloques / 25 kg)", price: 215000, type: "mayorista" },
        ],
      },
      {
        id: "arequipe-horneable-5kg",
        name: "Arequipe Horneable / Repostero (Balde 4 kg)",
        priceDisplay: "$52.000",
        desc: "Arequipe de alta consistencia diseñado para relleno de pastelería, alfajores y tortas.",
        images: [
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Unidad (Balde 4 kg)", price: 52000, type: "detal" },
          { label: "Mayorista (Pack x 4 baldes)", price: 192000, type: "mayorista" },
        ],
      },
      {
        id: "jalea-guayaba-industrial",
        name: "Jalea y Mermelada de Guayaba (Galón 3.8 kg)",
        priceDisplay: "$39.000",
        desc: "Pulpa natural tamizada con brillo perfecto para glaseados, cheesecakes y postres.",
        images: [
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Unidad (3.8 kg)", price: 39000, type: "detal" },
          { label: "Mayorista (Pack x 4 galones)", price: 142000, type: "mayorista" },
        ],
      },
      {
        id: "espejuelo-artesanal",
        name: "Espejuelo de Guayaba en Bandeja",
        priceDisplay: "$11.000",
        desc: "Dulce cristalino de guayaba veleña, excelente para restaurantes y venta al mostrador.",
        images: [
          "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (350g)", price: 11000, type: "detal" },
          { label: "Mayorista (Caja x 12 uds)", price: 112000, type: "mayorista" },
        ],
      },
    ],
  },
  {
    id: "combos-y-regalos",
    title: "Combos Nacionales y Packs Emprendedor",
    shortDesc: "Cajas surtidas con envío gratis y packs rentables para distribuidores.",
    group: "combos",
    note: "Despachos a Bogotá, Medellín, Cali, Bucaramanga, Costa Caribe y todo el país",
    items: [
      {
        id: "caja-sabor-velez-item",
        name: "Caja 'Sabor de Vélez' (Surtido Familiar)",
        priceDisplay: "$65.000",
        badge: "Envío Nacional",
        featured: true,
        desc: "Incluye: 2 paquetes de bocadillo en hoja, 1 lonja combinada, 1 arequipe 500g, 1 paquete de panelitas y 1 espejuelo.",
        images: [
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Detal (1 Caja)", price: 65000, type: "detal" },
          { label: "Corporativo (x 6 Cajas)", price: 336000, type: "mayorista" },
        ],
      },
      {
        id: "pack-envio-gratis",
        name: "Combo Nacional Envío Gratis (Surtido x 10 Productos)",
        priceDisplay: "$125.000",
        badge: "Envío Gratis",
        desc: "Supera el tope de envío gratis a ciudades principales. Ideal para familias, oficinas o compartir.",
        images: [
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Combo Completo (Envío Gratis)", price: 125000, type: "detal" },
        ],
      },
      {
        id: "pack-emprendedor-tienda",
        name: "Pack Inicial Distribuidor / Tienda (Surtido Rentable)",
        priceDisplay: "$320.000",
        badge: "Alta Rentabilidad",
        desc: "Surtido mixto de los 6 productos con mayor rotación (30 paquetes/unidades listas para exhibir). Margen sugerido del 35% al 45%.",
        images: [
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
        ],
        variants: [
          { label: "Pack Emprendedor (30 uds mixtas)", price: 320000, type: "mayorista" },
          { label: "Pack Distribuidor Pro (60 uds mixtas)", price: 595000, type: "mayorista" },
        ],
      },
    ],
  },
];
