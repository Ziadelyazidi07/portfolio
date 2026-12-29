/// <reference types="vite/client" />

declare module 'virtual:portfolio-media' {
  export const images: { slug: string; path: string; width: number; height: number; placeholder: boolean }[]
  export const cvFiles: string[]
}
