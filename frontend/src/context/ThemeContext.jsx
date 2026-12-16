import { createContext, useContext } from 'react'

export const ThemeContext = createContext(null)

export function useTheme() {
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    throw new Error('useTheme must be used within ThemeContext.Provider')
  }

  return themeContext
}
