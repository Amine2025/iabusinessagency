export type RoutePath =
  | '/'
  | '/agents-ia'
  | '/sites-web'
  | '/automatisation'
  | '/portfolio'
  | '/contact';

export interface NavItem {
  label: string;
  path: RoutePath;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'Agents IA', path: '/agents-ia' },
  { label: 'Sites Web', path: '/sites-web' },
  { label: 'Automatisation', path: '/automatisation' },
  { label: 'Réalisations', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Accueil — IA Business Agency',
  '/agents-ia': 'Agents IA — IA Business Agency',
  '/sites-web': 'Sites Web — IA Business Agency',
  '/automatisation': 'Automatisation — IA Business Agency',
  '/portfolio': 'Réalisations — IA Business Agency',
  '/contact': 'Contact — IA Business Agency',
};
