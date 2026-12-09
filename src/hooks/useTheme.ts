import { useState, useEffect } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'
const LIGHT_QUERY = '(prefers-color-scheme: light)'

export function useTheme() {
    // Il tema l'ha già deciso lo script in index.html e lo leggiamo da lì
    const [theme, setTheme] = useState<Theme>(() =>
        document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
    )

    // Ogni cambio di tema aggiorna l'attributo (senza salvare niente)
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    // Se l'utente cambia il tema del sistema mentre il sito è aperto,
    // il sito lo segue, ma solo se l'utente non ha mai premuto la lampada
    useEffect(() => {
        const media = window.matchMedia(LIGHT_QUERY)

        const onSystemChange = (event: MediaQueryListEvent) => {
            if (!localStorage.getItem(STORAGE_KEY)) {
                setTheme(event.matches ? 'light' : 'dark')
            }
        }

        media.addEventListener('change', onSystemChange)
        return () => media.removeEventListener('change', onSystemChange)
    }, [])

    // La scelta si salva solo qui, quando l'utente preme la lampada
    const toggleTheme = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'
        localStorage.setItem(STORAGE_KEY, next)
        setTheme(next)
    }

    return { theme, toggleTheme }
}