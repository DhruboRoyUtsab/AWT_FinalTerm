import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

export type Theme = "light" | "dark"

export interface ThemeContextType {
    theme: Theme,
    toggleTheme: () => void,
}

// context + provider in one file (only affects hot reload)
// oxlint-disable-next-line react/only-export-components
export const ThemeContext = createContext<ThemeContextType>({
    theme: "light",
    toggleTheme: () => { },
})

const THEME_KEY: string = "studentDashboard.theme"

// first theme: saved choice -> otherwise the operating system preference
function getInitialTheme(): Theme {
    let saved = localStorage.getItem(THEME_KEY)
    if (saved === "light" || saved === "dark") {
        return saved
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

interface themeProviderProp {
    children: ReactNode,
}

export function ThemeProvider({ children }: themeProviderProp) {
    let [theme, setTheme] = useState<Theme>(getInitialTheme)

    // put the theme on <html data-theme="..."> so every CSS variable switches,
    // which makes every component respond to the change
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
        localStorage.setItem(THEME_KEY, theme)
    }, [theme])

    function toggleTheme() {
        setTheme((prev) => prev === "light" ? "dark" : "light")
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired,
}
