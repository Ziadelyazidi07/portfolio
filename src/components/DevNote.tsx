import { TriangleAlert } from 'lucide-react'

/** Rappel visible uniquement avec `npm run dev`. Rien n'est rendu dans le site publié. */
export function DevNote({ children }: { children?: string }) {
  if (!import.meta.env.DEV || !children) return null
  return <p className="mt-3 flex gap-2 rounded-lg border border-dashed border-line-strong px-3 py-2 text-sm text-ink"><TriangleAlert size={16} aria-hidden className="mt-0.5 shrink-0" />{children}</p>
}
