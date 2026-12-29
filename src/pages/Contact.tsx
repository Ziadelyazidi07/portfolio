import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Motion'
import { buttonStyles, PageHeader } from '../components/Ui'
import { availability, contact, profile } from '../data/portfolioData'

type Field = 'name' | 'email' | 'subject' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'drafted' | 'error'

const rules: Record<Field, (v: string) => string | null> = {
  name: (v) => (v ? null : 'Indiquez votre nom.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.com.'),
  subject: (v) => (v ? null : 'Indiquez l’objet de votre message.'),
  message: (v) => (v.length >= 10 ? null : 'Écrivez votre message (10 caractères minimum).'),
}

export default function Contact() {
  const [params] = useSearchParams()
  const [values, setValues] = useState<Record<Field, string>>({
    name: '', email: '', message: '',
    subject: params.get('objet') === 'cv' ? 'Demande de CV' : '',
  })
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const direct = Boolean(contact.formEndpoint)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found: Partial<Record<Field, string>> = {}
    for (const f of Object.keys(rules) as Field[]) {
      const error = rules[f](values[f].trim())
      if (error) found[f] = error
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    if (!direct) {
      const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
      setStatus('drafted')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field = (name: Field, label: string, props: { type?: string; autoComplete?: string; rows?: number }) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="mb-1.5 block font-medium">{label}</label>
        <Tag id={name} name={name} {...props} value={values[name]} required aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined}
          onChange={(e) => { setValues({ ...values, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }) }}
          className={`w-full rounded-lg bg-solid px-4 py-3 text-base shadow-[inset_0_0_0_1px_var(--line)] transition-shadow focus:shadow-[inset_0_0_0_2px_var(--accent)] focus:outline-none ${errors[name] ? 'shadow-[inset_0_0_0_1.5px_var(--error)]' : ''}`} />
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-[15px] text-error">{errors[name]}</p>}
      </div>
    )
  }

  const row = 'flex min-h-13 items-center gap-3.5 font-medium hover:text-accent'

  return (
    <>
      <PageHeader title="Travaillons ensemble">Un stage, un projet ou une question : écrivez-moi.</PageHeader>
      <div className="wrap-page">
        <Reveal>
          <section aria-label="Disponibilité" className="card overflow-hidden p-5 sm:p-9" style={{ background: 'linear-gradient(110deg, color-mix(in srgb, var(--accent) 20%, var(--surface-solid)), var(--surface-solid))' }}>
            <h2 className="display max-w-3xl text-[clamp(1.4rem,3vw,2.1rem)]">{availability.full}</h2>
            <p className="mt-4 font-mono text-sm text-accent-2">{availability.domains.join(' · ')}</p>
          </section>
        </Reveal>
        <div className="mt-12 grid gap-12 sm:mt-14 sm:gap-14 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={submit} noValidate className="space-y-5">
            <h2 className="display text-2xl">Écrire un message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {field('name', 'Nom', { autoComplete: 'name' })}
              {field('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
            </div>
            {field('subject', 'Objet', {})}
            {field('message', 'Message', { rows: 6 })}
            <button type="submit" disabled={status === 'sending'} className={`${buttonStyles.primary} max-sm:min-h-12 max-sm:w-full disabled:opacity-60`}>
              <Send size={17} aria-hidden /> {status === 'sending' ? 'Envoi en cours…' : direct ? 'Envoyer le message' : 'Préparer l’e-mail'}
            </button>
            {!direct && status === 'idle' && <p className="text-[15px] text-muted">Votre messagerie s’ouvrira avec le message prêt à envoyer.</p>}
            <p role="status">
              {status === 'sent' && 'Message envoyé. Je vous réponds dès que possible.'}
              {status === 'drafted' && `Le message est prêt dans votre messagerie, il reste à l’envoyer. Rien ne s’est ouvert ? Écrivez-moi à ${profile.email}.`}
              {status === 'error' && `L’envoi a échoué et votre texte est conservé. Réessayez, ou écrivez-moi à ${profile.email}.`}
            </p>
          </form>
          <section>
            <h2 className="display text-2xl">Me joindre directement</h2>
            <ul className="mt-4 divide-y divide-line">
              <li className="flex items-center justify-between gap-2">
                <a href={`mailto:${profile.email}`} className={`${row} min-w-0 [overflow-wrap:anywhere]`}><Mail size={20} aria-hidden className="shrink-0" /> {profile.email}</a>
                <button type="button" aria-label={copied ? 'Adresse copiée' : 'Copier l’adresse e-mail'} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted hover:bg-raised hover:text-ink"
                  onClick={() => navigator.clipboard?.writeText(profile.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }).catch(() => {})}>
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className={row}><LinkedinIcon className="h-5 w-5" /> LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer" className={row}><GithubIcon className="h-5 w-5" /> {profile.githubHandle}</a></li>
              <li className={row.replace(' hover:text-accent', '')}><MapPin size={20} aria-hidden /> {profile.location}</li>
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
