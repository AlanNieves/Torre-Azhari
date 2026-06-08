// src/app/proyectos/torre-azhari/_lib/models.ts

export type ModelTipo = 'DEPARTAMENTO' | 'PENTHOUSE';

export interface ModelSpec {
  label: string;
  value: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  tag: string;
}

export interface AzhariModel {
  slug: string;
  name: string;
  tipo: ModelTipo;
  /** Short subtitle shown in hero */
  subtitle: string;
  heroImage: string;
  /** Surface total displayed prominently */
  surfaceTotal: string;
  /** Price MXN displayed prominently */
  priceMXN: string;
  /** CTA label in specs section */
  specsCtaLabel: string;
  /** Highlighted border/bg for penthouse cards */
  isPenthouse?: boolean;
  specs: ModelSpec[];
  gallery: GalleryImage[];
}

export const AZHARI_MODELS: AzhariModel[] = [
  {
    slug: 'zafir',
    name: 'Zafir',
    tipo: 'DEPARTAMENTO',
    subtitle: '105.77 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img114.jpg',
    surfaceTotal: '105.77 m²',
    priceMXN: '$3,701,905',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '100.78 m²' },
      { label: 'Área de terraza', value: '4.99 m²' },
      { label: 'Costo x m²', value: '$35,000' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/gallery/img114.jpg', alt: 'Recámara principal', tag: 'Recámara' },
      { src: '/images/gallery/img117.jpg', alt: 'Sala de estar', tag: 'Sala' },
      { src: '/images/gallery/img120.jpg', alt: 'Vista interior', tag: 'Interior' },
    ],
  },
  {
    slug: 'sati',
    name: 'Sati',
    tipo: 'DEPARTAMENTO',
    subtitle: '102.30 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img117.jpg',
    surfaceTotal: '102.30 m²',
    priceMXN: '$4,306,830',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '97.50 m²' },
      { label: 'Área de terraza', value: '4.80 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/designs/02CENTRONORORIENTE1-sati.png', alt: 'Planta arquitectónica Sati', tag: 'Planta' },
      { src: '/images/gallery/img120.jpg', alt: 'Vista interior', tag: 'Interior' },
      { src: '/images/gallery/img114.jpg', alt: 'Recámara principal', tag: 'Recámara' },
    ],
  },
  {
    slug: 'nur',
    name: 'Nur',
    tipo: 'DEPARTAMENTO',
    subtitle: '106.52 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img120.jpg',
    surfaceTotal: '106.52 m²',
    priceMXN: '$4,484,492',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '101.10 m²' },
      { label: 'Área de terraza', value: '5.42 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/designs/03NORPONIENTEDEFnur.png', alt: 'Planta arquitectónica Nur', tag: 'Planta' },
      { src: '/images/gallery/img114.jpg', alt: 'Recámara principal', tag: 'Recámara' },
      { src: '/images/gallery/img117.jpg', alt: 'Sala de estar', tag: 'Sala' },
    ],
  },
  {
    slug: 'amatista',
    name: 'Amatista',
    tipo: 'DEPARTAMENTO',
    subtitle: '111.40 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img114.jpg',
    surfaceTotal: '111.40 m²',
    priceMXN: '$4,689,940',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '105.00 m²' },
      { label: 'Área de terraza', value: '6.40 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/designs/04NORORIENTE-amatista.png', alt: 'Amatista — Planta', tag: 'Planta' },
      { src: '/images/gallery/img117.jpg', alt: 'Amatista — Sala', tag: 'Sala' },
      { src: '/images/gallery/img120.jpg', alt: 'Amatista — Interior', tag: 'Interior' },
    ],
  },
  {
    slug: 'ambar',
    name: 'Ambar',
    tipo: 'DEPARTAMENTO',
    subtitle: '98.50 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img120.jpg',
    surfaceTotal: '98.50 m²',
    priceMXN: '$4,146,850',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '94.00 m²' },
      { label: 'Área de terraza', value: '4.50 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '1' },
    ],
    gallery: [
      { src: '/images/designs/05SURPONIENTEambar.png', alt: 'Ambar — Planta', tag: 'Planta' },
      { src: '/images/gallery/img114.jpg', alt: 'Ambar — Recámara', tag: 'Recámara' },
      { src: '/images/gallery/img120.jpg', alt: 'Ambar — Interior', tag: 'Interior' },
    ],
  },
  {
    slug: 'marfil',
    name: 'Marfil',
    tipo: 'DEPARTAMENTO',
    subtitle: '108.15 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img114.jpg',
    surfaceTotal: '108.15 m²',
    priceMXN: '$4,553,115',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '103.00 m²' },
      { label: 'Área de terraza', value: '5.15 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/designs/06SURORIENTEmarfil.png', alt: 'Marfil — Planta', tag: 'Planta' },
      { src: '/images/gallery/img117.jpg', alt: 'Marfil — Sala', tag: 'Sala' },
      { src: '/images/gallery/img114.jpg', alt: 'Marfil — Recámara', tag: 'Recámara' },
    ],
  },
  {
    slug: 'opal',
    name: 'Opal',
    tipo: 'DEPARTAMENTO',
    subtitle: '103.75 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img120.jpg',
    surfaceTotal: '103.75 m²',
    priceMXN: '$4,367,875',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '99.00 m²' },
      { label: 'Área de terraza', value: '4.75 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '1' },
    ],
    gallery: [
      { src: '/images/designs/07CENTROSURPONIENTEopal.png', alt: 'Opal — Planta', tag: 'Planta' },
      { src: '/images/gallery/img120.jpg', alt: 'Opal — Interior', tag: 'Interior' },
      { src: '/images/gallery/img117.jpg', alt: 'Opal — Sala', tag: 'Sala' },
    ],
  },
  {
    slug: 'onix',
    name: 'Onix',
    tipo: 'DEPARTAMENTO',
    subtitle: '115.20 m² · 2 recámaras · 2 baños · Terraza privada',
    heroImage: '/images/gallery/img114.jpg',
    surfaceTotal: '115.20 m²',
    priceMXN: '$4,850,520',
    specsCtaLabel: 'Me interesa este departamento',
    specs: [
      { label: 'Área de departamento', value: '110.10 m²' },
      { label: 'Área de terraza', value: '5.10 m²' },
      { label: 'Costo x m²', value: '$42,100' },
      { label: 'Recámaras', value: '2' },
      { label: 'Baños', value: '2' },
      { label: 'Cajones de estacionamiento', value: '2' },
    ],
    gallery: [
      { src: '/images/designs/08CENTROSURORIENTEOnix.png', alt: 'Planta arquitectónica Onix', tag: 'Planta' },
      { src: '/images/gallery/img120.jpg', alt: 'Vista interior Onix', tag: 'Interior' },
      { src: '/images/gallery/img114.jpg', alt: 'Recámara principal Onix', tag: 'Recámara' },
    ],
  },
  {
    slug: 'zenith',
    name: 'Zenith',
    tipo: 'PENTHOUSE',
    subtitle: '187.40 m² · 3 recámaras · 3 baños · Terraza panorámica privada',
    heroImage: '/images/gallery/img114.jpg',
    surfaceTotal: '187.40 m²',
    priceMXN: '$9,088,900',
    specsCtaLabel: 'Me interesa este penthouse',
    isPenthouse: true,
    specs: [
      { label: 'Área de departamento', value: '172.60 m²' },
      { label: 'Área de terraza panorámica', value: '14.80 m²' },
      { label: 'Costo x m²', value: '$48,500' },
      { label: 'Recámaras', value: '3' },
      { label: 'Baños', value: '3' },
      { label: 'Cajones de estacionamiento', value: '3' },
    ],
    gallery: [
      { src: '/images/designs/PHSURPONIENTE-zenith1.png', alt: 'Planta arquitectónica Zenith', tag: 'Planta' },
      { src: '/images/gallery/img120.jpg', alt: 'Vista interior Zenith', tag: 'Interior' },
      { src: '/images/gallery/img114.jpg', alt: 'Terraza panorámica Zenith', tag: 'Terraza' },
    ],
  },
];

export function getModelBySlug(slug: string): AzhariModel | undefined {
  return AZHARI_MODELS.find((m) => m.slug === slug);
}
