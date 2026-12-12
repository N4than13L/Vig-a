import { createContext } from 'react'

export type Theme = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export type ThemeContextValue = {
  /** Preference chosen by the visitor. */
  theme: Theme
  /** Theme actually applied after resolving "system". */
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
}

/** localStorage key shared with the inline script in index.html. */
export const THEME_STORAGE_KEY = 'theme'

export const ThemeContext = createContext<ThemeContextValue | null>(null)
