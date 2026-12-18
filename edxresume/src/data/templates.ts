import { TemplateMeta } from '../types/resume';

export const templates: TemplateMeta[] = [
  {
    id: 'modern-tech',
    name: 'Modern Tech Stack',
    category: 'Technical',
    description: 'Tech-forward layout with skills chips, GitHub highlights, and modern clean divider lines. The #1 choice for software engineers and DevOps architects.',
    badge: 'Most Popular',
    popular: true
  },
  {
    id: 'silicon-valley-ats',
    name: 'Silicon Valley ATS Clean',
    category: 'ATS Clean',
    description: '100% single-column ATS-friendly layout. Zero graphic parser traps, standard semantic headers, and maximum machine readability for Top Tier Tech companies.',
    badge: '100% ATS Safe',
    popular: true
  },
  {
    id: 'minimalist-executive',
    name: 'Minimalist Executive',
    category: 'Executive',
    description: 'Understated elegance with subtle line separators, balanced negative space, and refined typography. Perfect for VPs, Directors, and C-Suite leaders.',
    badge: 'Executive',
    popular: true
  },
  {
    id: 'two-column-sidebar',
    name: 'Two-Column Sidebar',
    category: 'Modern',
    description: 'Classic asymmetrical layout with a dedicated left rail for contact, skills, and education, leaving the main stage for comprehensive career progression.',
    badge: 'Structured',
    popular: true
  },
  {
    id: 'creative-studio',
    name: 'Creative Studio',
    category: 'Creative',
    description: 'Designed for UI/UX designers, creative technologists, and art directors. Features an eye-catching header badge and stylish typography.',
    badge: 'Design Favorite'
  },
  {
    id: 'nordic-clean',
    name: 'Nordic Clean',
    category: 'Modern',
    description: 'Scandinavian minimalist aesthetic focusing on extreme typographic clarity, crisp lines, and effortless legibility.',
    badge: 'Sleek'
  },
  {
    id: 'compact-one-pager',
    name: 'Compact One-Pager',
    category: 'ATS Clean',
    description: 'Engineered for dense resumes that must fit onto a strict single page without sacrificing margins or readability.',
    badge: 'High Density'
  },
  {
    id: 'corporate-emerald',
    name: 'Corporate Enterprise',
    category: 'Executive',
    description: 'Authoritative structure with deep jewel-toned accents and strong organizational hierarchy for finance, healthcare, and enterprise management.',
    badge: 'Corporate'
  },
  {
    id: 'academic-cv',
    name: 'Academic Research CV',
    category: 'Academic',
    description: 'Expansive format emphasizing research background, degrees, thesis titles, and publication history for PhDs, researchers, and faculty.',
    badge: 'Scholarly'
  },
  {
    id: 'startup-founder',
    name: 'Startup Founder & PM',
    category: 'Modern',
    description: 'Metric-oriented layout designed to showcase product growth, revenue impact, and team scale.',
    badge: 'Impact Driven'
  },
  {
    id: 'cyber-dark-accent',
    name: 'Cyber Dark Accent',
    category: 'Technical',
    description: 'Modern slate and dark header band delivering a terminal-inspired, cutting-edge developer presence.',
    badge: 'Developer'
  },
  {
    id: 'ivy-league-classic',
    name: 'Ivy League Classic',
    category: 'Executive',
    description: 'Traditional centered serif layout trusted by Wall Street investment banking, top-tier law firms, and consulting giants (McKinsey, BCG).',
    badge: 'Traditional'
  },
  {
    id: 'grid-modern',
    name: 'Modular Card Grid',
    category: 'Modern',
    description: 'Subtle box borders and modular section cards that make scanning diverse career achievements intuitive.',
    badge: 'Modular'
  },
  {
    id: 'editorial-magazine',
    name: 'Editorial Monograph',
    category: 'Creative',
    description: 'Refined editorial publication style with elegant section numbering and sophisticated typographic rhythm.',
    badge: 'Editorial'
  },
  {
    id: 'hybrid-timeline',
    name: 'Chronological Timeline',
    category: 'Modern',
    description: 'Visual vertical timeline rail connecting career milestones and educational degrees in an engaging narrative.',
    badge: 'Chronological'
  }
];

export const colorPalettes = [
  { name: 'Royal Blue', hex: '#2563eb', bgClass: 'bg-blue-600', ringClass: 'ring-blue-600' },
  { name: 'Emerald Green', hex: '#059669', bgClass: 'bg-emerald-600', ringClass: 'ring-emerald-600' },
  { name: 'Indigo Dream', hex: '#4f46e5', bgClass: 'bg-indigo-600', ringClass: 'ring-indigo-600' },
  { name: 'Deep Violet', hex: '#7c3aed', bgClass: 'bg-violet-600', ringClass: 'ring-violet-600' },
  { name: 'Cyber Cyan', hex: '#0891b2', bgClass: 'bg-cyan-600', ringClass: 'ring-cyan-600' },
  { name: 'Warm Amber', hex: '#d97706', bgClass: 'bg-amber-600', ringClass: 'ring-amber-600' },
  { name: 'Ruby Rose', hex: '#e11d48', bgClass: 'bg-rose-600', ringClass: 'ring-rose-600' },
  { name: 'Slate Steel', hex: '#334155', bgClass: 'bg-slate-700', ringClass: 'ring-slate-700' },
  { name: 'Classic Black', hex: '#111827', bgClass: 'bg-gray-900', ringClass: 'ring-gray-900' }
];

export const fontFamilies = [
  { id: 'sans', name: 'Inter (Modern Sans)', family: 'font-sans' },
  { id: 'jakarta', name: 'Plus Jakarta Sans', family: 'font-jakarta' },
  { id: 'roboto', name: 'Roboto Clean', family: 'font-roboto' },
  { id: 'serif', name: 'Merriweather (Classic Serif)', family: 'font-serif' },
  { id: 'display', name: 'Playfair Display', family: 'font-display' },
  { id: 'mono', name: 'JetBrains Mono (Code)', family: 'font-mono' }
];
