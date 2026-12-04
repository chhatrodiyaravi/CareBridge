import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import ThemeToggle from './components/ui/ThemeToggle.jsx'

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('carebridge-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('carebridge-theme', theme)
  }, [theme])

  return (
    <>
      <AppRoutes />
      <ThemeToggle
        onChange={setTheme}
        theme={theme}
      />
    </>
  )
}

export default App
