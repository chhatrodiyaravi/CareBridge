import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import CursorFollower from './components/ui/CursorFollower.jsx'
import SmoothScrollProvider from './context/SmoothScrollProvider.jsx'
import { ThemeContext } from './context/ThemeContext.jsx'

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('carebridge-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('carebridge-theme', theme)
  }, [theme])

  return (
    <SmoothScrollProvider>
      <ThemeContext.Provider value={{ theme, onChange: setTheme }}>
        <AppRoutes />
        <CursorFollower />
      </ThemeContext.Provider>
    </SmoothScrollProvider>
  )
}

export default App
