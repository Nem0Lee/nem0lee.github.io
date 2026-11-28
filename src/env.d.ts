/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, never>, Record<string, never>, unknown>
  export default component
}

declare global {
  interface Window {
    pagefind?: {
      init: () => Promise<void>
      search: (query: string) => Promise<{
        results: Array<{
          data: () => Promise<{
            url: string
            excerpt: string
            meta: { title?: string; image?: string }
          }>
        }>
      }>
    }
  }
}

export {}
