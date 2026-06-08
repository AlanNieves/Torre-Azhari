// src/app/proyectos/_lib/projects.ts

import type { Project } from '@/types/project';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'torre-nara',
    slug: 'torre-nara',
    title: 'Torre Nara',
    subtitle: 'Residencias verticales de diseño contemporáneo',
    location: 'Aguascalientes, México',
    description: 'Torre Nara es un desarrollo residencial vertical que redefine el estándar de vida en Aguascalientes. Arquitectura de vanguardia, acabados de alto nivel y una ubicación estratégica en una de las zonas de mayor crecimiento de la ciudad.',
    shortDescription: 'Desarrollo residencial vertical con arquitectura de vanguardia y acabados de alto nivel en Aguascalientes.',
    status: 'available',
    coverImage: '/images/TorreNara/Fachadas WEBP/Norte.jpg.jpg',
    gallery: [
      '/images/TorreNara/Fachadas WEBP/Norte.jpg.jpg',
      '/images/TorreNara/Fachadas WEBP/Oriente.jpg.jpg',
      '/images/TorreNara/01 NARA ENTORNO WEBP/Imagen1_027.jpg.jpg',
    ],
    features: [
      { icon: 'building', label: 'Niveles', value: '14 pisos' },
      { icon: 'home', label: 'Unidades', value: '56 departamentos' },
      { icon: 'ruler', label: 'Desde', value: '92 m²' },
      { icon: 'car', label: 'Estacionamiento', value: '2 lugares' },
    ],
    amenities: [
      'Alberca infinity',
      'Gimnasio equipado',
      'Área de coworking',
      'Salón de eventos',
      'Terraza rooftop',
      'Seguridad 24/7',
      'Elevadores de alta velocidad',
      'Jardines interiores',
    ],
    metadata: {
      title: 'Torre Nara | Residencias de Lujo en Aguascalientes',
      description: 'Descubre Torre Nara: departamentos de lujo con acabados premium, amenidades exclusivas y ubicación privilegiada en Aguascalientes.',
      keywords: ['torre nara', 'departamentos lujo aguascalientes', 'residencias verticales', 'azhari desarrollos'],
    },
  },
];

export function getAllProjects(): Project[] {
  return PROJECTS_DATA;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}

export function getFeaturedProjects(limit?: number): Project[] {
  const projects = PROJECTS_DATA.filter((p) => p.status === 'available');
  return limit ? projects.slice(0, limit) : projects;
}

