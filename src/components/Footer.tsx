import { Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { availability, profile } from '../data/portfolioData'
import { navItems } from '../lib/nav'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Footer() {
  const link = 'inline-flex min-h-11 min-w-11 items-center gap-2.5 text-muted transition-colors hover:text-ink'
  return (
    <footer className="mt-20 border-t border-line bg-footer sm:mt-24">
      <div className="wrap-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="display text-xl">{profile.firstName} {profile.lastName}</p>
          <p className="mt-2 max-w-sm text-muted">{profile.title}. {availability.short}.</p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {navItems.map((n) => <li key={n.to}><Link to={n.to} className={link}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <ul>
          <li><a className={link} href={`mailto:${profile.email}`}><Mail size={17} aria-hidden /> {profile.email}</a></li>
          <li><a className={link} href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a></li>
          <li><a className={link} href={profile.github} target="_blank" rel="noreferrer"><GithubIcon className="h-4 w-4" /> {profile.githubHandle}</a></li>
          <li className={link}><MapPin size={17} aria-hidden /> {profile.location}</li>
        </ul>
      </div>
      <p className="wrap-page border-t border-line py-5 text-sm text-muted">© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
    </footer>
  )
}
