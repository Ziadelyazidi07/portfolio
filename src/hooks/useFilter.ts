import { useSearchParams } from 'react-router-dom'

/** Filtre conservé dans l'URL : partageable, et rétabli par le bouton retour. */
export function useFilter<T extends string>(allowed: readonly T[]) {
  const [params, setParams] = useSearchParams()
  const raw = params.get('filtre') as T | null
  const active: T | 'tous' = raw && allowed.includes(raw) ? raw : 'tous'
  const setActive = (id: T | 'tous') => setParams(id === 'tous' ? {} : { filtre: id }, { replace: true })
  return [active, setActive] as const
}
