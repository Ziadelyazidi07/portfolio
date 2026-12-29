import type { ReactNode } from 'react'
import { SecurityNotice } from '../components/SecurityNotice'
import { PageHeader } from '../components/Ui'
import { contact, profile } from '../data/portfolioData'

const name = `${profile.firstName} ${profile.lastName}`

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-12">
      <dt className="font-semibold md:col-span-4">{title}</dt>
      <dd className="max-w-2xl text-muted md:col-span-8">{children}</dd>
    </div>
  )
}

export default function Security() {
  return (
    <>
      <PageHeader title="Sécurité & confidentialité">Ce que ce site publie, ce qu’il garde privé et la façon dont je protège les données.</PageHeader>
      <div className="wrap-page">
        <SecurityNotice />
        <section className="mt-20 sm:mt-24">
          <h2 className="display mb-8 text-[clamp(1.6rem,3.4vw,2.3rem)]">Données des visiteurs</h2>
          <dl>
            <Row title="Cookies et mesure d’audience">Ce site n’en utilise pas.</Row>
            <Row title="Stockage local">Seul votre choix de thème, clair ou sombre, est gardé dans votre navigateur.</Row>
            <Row title="Formulaire de contact">{contact.formEndpoint ? 'Votre message passe par un service de formulaire, qui me le transmet par e-mail.' : 'Il prépare un e-mail dans votre messagerie. Ce site n’enregistre rien.'}</Row>
          </dl>
        </section>
        <section className="mt-16 sm:mt-20">
          <h2 className="display mb-8 text-[clamp(1.6rem,3.4vw,2.3rem)]">Mentions légales</h2>
          <dl>
            <Row title="Éditeur">{name}, {profile.location}. <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4 [overflow-wrap:anywhere]">{profile.email}</a></Row>
            <Row title="Hébergeur">GitHub Pages, un service de GitHub, Inc. (États-Unis), qui peut journaliser l’adresse IP des visiteurs.</Row>
            <Row title="Marques">Les badges de certification sont des illustrations dessinées pour ce site. Ce ne sont ni les logos officiels ni les marques déposées des organismes. Les marques citées appartiennent à leurs propriétaires.</Row>
            <Row title="Droits">Textes, études de cas et illustrations : © 2026 {name}, sauf mention contraire.</Row>
          </dl>
        </section>
      </div>
    </>
  )
}
