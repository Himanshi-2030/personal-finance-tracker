import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button onClick={() => setDark(!dark)} className="fixed bottom-40 right-4 z-40 bg-white shadow-lg rounded-full px-4 py-3 font-semibold">
      {dark ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}