import { Award, Images, Users, type LucideIcon } from 'lucide-react'

export interface NavItem { to: string; label: string }
export interface NavChild extends NavItem { hint: string; icon: LucideIcon }

/** Liens toujours visibles dans la barre. */
export const mainNav: NavItem[] = [
  { to: '/', label: 'Accueil' },
  { to: '/about', label: 'À propos' },
  { to: '/projects', label: 'Projets' },
]

/** Pages secondaires, regroupées dans un menu déroulant. */
export const moreNav: { label: string; items: NavChild[] } = {
  label: 'Explorer',
  items: [
    { to: '/certifications', label: 'Certifications', hint: 'Badges et modules suivis', icon: Award },
    { to: '/leadership', label: 'Leadership', hint: 'Rotary, Rotaract et BDE', icon: Users },
    { to: '/gallery', label: 'Galerie', hint: 'Projets et événements en images', icon: Images },
  ],
}

export const contactNav: NavItem = { to: '/contact', label: 'Contact' }
export const cvNav: NavItem = { to: '/cv', label: 'CV' }

export const securityNav: NavItem = { to: '/security', label: 'Sécurité & confidentialité' }

/** Toutes les pages : pied de page et titres d'onglet. */
export const navItems: NavItem[] = [...mainNav, ...moreNav.items, cvNav, contactNav]
