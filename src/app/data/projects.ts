import lacreiThumbnail from '../../assets/lacrei/lacrei-thumbnail.png';
import guiaThumbnail from '../../assets/guia-moteis/guia-moteis-thumbnail.png';
import copilotoThumbnail from '../../assets/copiloto-financeiro/capa-copiloto-financeiro-pt.webp';

export type ProjectTranslationKey = 'copiloto' | 'lacrei' | 'guiaMoteis' | 'ultrafarma' | 'prosegurChile';

export interface Project {
  id: number;
  slug: string;
  published: boolean;
  translationKey: ProjectTranslationKey;
  addedOrder: number;
  title: { pt: string; en: string };
  context: string;
  category: string;
  image?: string;
  imagePosition?: string;
  deviceCoverTitle?: string;
  tags: string[];
  tagsPt?: string[];
  year: string;
  quoteThumbnail?: { pt: string; en: string };
}

const projectEntries: Project[] = [
  {
    id: 9,
    slug: 'prosegur-chile',
    published: true,
    translationKey: 'prosegurChile',
    addedOrder: 6,
    title: {
      pt: 'Prosegur Chile · Landing page de cotação',
      en: 'Prosegur Chile · Quote request landing page',
    },
    context: 'WEB DESIGN · UX/UI DESIGN',
    category: 'Landing Pages',
    image: '/case-studies/prosegur-chile/lp-mobile.jpg',
    deviceCoverTitle: 'Prosegur Chile',
    tags: ['Web Design', 'UX/UI Design', 'Responsive Design', 'Figma'],
    tagsPt: ['Web Design', 'UX/UI Design', 'Design responsivo', 'Figma'],
    year: '2026',
  },
  {
    id: 8,
    slug: 'ultrafarma',
    published: true,
    translationKey: 'ultrafarma',
    addedOrder: 4,
    title: {
      en: 'Ultrafarma Mobile Redesign',
      pt: 'Redesign Ultrafarma',
    },
    context: 'UX/UI DESIGN · HEURISTIC EVALUATION',
    category: 'UX Design',
    image: '/case-studies/ultrafarma/01 · Capa.png',
    imagePosition: 'center',
    tags: ['UX/UI Design', 'Heuristic Evaluation', 'Benchmarking', 'UI Kit & Tokens', 'Figma'],
    tagsPt: ['UX/UI Design', 'Avaliação Heurística', 'Benchmarking', 'UI Kit & Tokens', 'Figma'],
    year: '2026',
  },
  {
    id: 7,
    slug: 'copiloto',
    published: true,
    translationKey: 'copiloto',
    addedOrder: 5,
    title: {
      en: 'Copiloto Financeiro: Product Discovery with Critical AI Use',
      pt: 'Copiloto Financeiro: Product Discovery com uso crítico de IA',
    },
    context: 'UX RESEARCH · PRODUCT STRATEGY',
    category: 'UX Design',
    image: copilotoThumbnail,
    imagePosition: 'center',
    tags: ['UX Research', 'Product Strategy', 'AI Design', 'Figma'],
    tagsPt: ['UX Research', 'Product Strategy', 'AI Design', 'Figma'],
    year: '2025',
  },
  {
    id: 0,
    slug: 'lacrei-saude',
    published: true,
    translationKey: 'lacrei',
    addedOrder: 2,
    title: {
      en: 'Lacrei Saúde · Finding affirming healthcare',
      pt: 'Lacrei Saúde · Busca por atendimento acolhedor',
    },
    context: 'UX/UI DESIGN · WEB PLATFORM',
    category: 'UX Design',
    image: lacreiThumbnail,
    imagePosition: '20% center',
    tags: ['UX Research', 'UI Design', 'Figma', 'Design Thinking'],
    tagsPt: ['UX Research', 'UI Design', 'Figma', 'Design Thinking'],
    year: '2024',
  },
  {
    id: 6,
    slug: 'guia-de-moteis',
    published: false,
    translationKey: 'guiaMoteis',
    addedOrder: 1,
    title: {
      en: 'Guia de Motéis GO: Landing Page Redesign',
      pt: 'Guia de Motéis GO: Redesign de Landing Page',
    },
    context: 'UI DESIGN · LANDING PAGE',
    category: 'Landing Pages',
    image: guiaThumbnail,
    tags: ['UX Research', 'Crazy 8s', 'Wireframing', 'UI Design'],
    tagsPt: ['UX Research', 'Crazy 8s', 'Wireframing', 'UI Design'],
    year: '2024',
  },
];

// Only published cases appear in Home, navigation and the public routes.
// Keep unpublished entries and page sources so they can be restored later.
// A newly added case receives the next addedOrder number and appears first automatically.
export const projects = projectEntries.filter((project) => project.published).sort(
  (a, b) => b.addedOrder - a.addedOrder,
);
