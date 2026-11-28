import { computed, ref } from 'vue'

type Theme = 'light' | 'dark'
const theme = ref<Theme>('light')
let initialized = false

function applyTheme(value: Theme) {
  theme.value = value
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = value
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', value === 'dark' ? '#171a18' : '#f5f4ef')
  }
}

export function useTheme() {
  function initTheme() {
    if (initialized || typeof window === 'undefined') return
    initialized = true
    const saved = localStorage.getItem('nem0lee-theme')
    const current = document.documentElement.dataset.theme
    applyTheme(saved === 'dark' || saved === 'light' ? saved : current === 'dark' ? 'dark' : 'light')
  }

  function toggleTheme() {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    localStorage.setItem('nem0lee-theme', next)
  }

  return { theme, isDark: computed(() => theme.value === 'dark'), initTheme, toggleTheme }
}
