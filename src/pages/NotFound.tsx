import { ButtonLink, PageHeader } from '../components/Ui'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Cette page n’existe pas">Le lien est peut-être ancien ou incomplet.</PageHeader>
      <div className="wrap-page"><ButtonLink to="/projects">Voir mes projets</ButtonLink></div>
    </>
  )
}
