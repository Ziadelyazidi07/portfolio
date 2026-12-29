import { FileText, Mail, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { availability, profile } from '../data/portfolioData'
import { cvNav, navItems, securityNav } from '../lib/nav'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const link = 'inline-flex min-h-11 min-w-11 items-center gap-3 text-muted transition-colors hover:text-ink'
const heading = 'mb-2 text-sm font-semibold'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-footer sm:mt-28">
      <div className="wrap-page grid grid-cols-1 gap-x-10 gap-y-10 py-12 sm:grid-cols-2 md:grid-cols-12 md:py-16">
        <div className="sm:col-span-2 md:col-span-5">
          <p className="display text-2xl">{profile.firstName} {profile.lastName}</p>
          <p className="mt-3 max-w-sm text-muted">{profile.title}. {availability.short}.</p>
          <p className="mt-4"><a className={`${link} [overflow-wrap:anywhere]`} href={`mailto:${profile.email}`}><Mail size={16} aria-hidden className="shrink-0" /> {profile.email}</a></p>
          <p className={link}><MapPin size={16} aria-hidden /> {profile.location}</p>
        </div>
        <nav aria-label="Pied de page" className="md:col-span-4">
          <p className={heading}>Pages</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {navItems.filter((n) => n.to !== cvNav.to).map((n) => <li key={n.to}><Link to={n.to} className={link}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Liens rapides" className="md:col-span-3">
          <p className={heading}>Liens rapides</p>
          <ul>
            <li><a className={link} href={profile.github} target="_blank" rel="noreferrer"><GithubIcon className="h-4 w-4" /> GitHub</a></li>
            <li><a className={link} href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a></li>
            <li><Link className={link} to={cvNav.to}><FileText size={16} aria-hidden /> {cvNav.label}</Link></li>
            <li><Link className={link} to={securityNav.to}><ShieldCheck size={16} aria-hidden /> {securityNav.label}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap-page">
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 text-sm text-muted md:grid-cols-12">
          <p className="md:col-span-5" lang="en">© 2026 {profile.firstName} {profile.lastName}. All rights reserved.</p>
          <p className="md:col-span-7">Les badges de certification sont des illustrations. Ce ne sont pas des marques déposées officielles.</p>
        </div>
      </div>
    </footer>
  )
}
