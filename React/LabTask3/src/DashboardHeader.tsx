import './App.css'
import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import { StudentContext } from './StudentContext'
import type { NavLink } from './studentData'

interface dashboardHeaderProp {
    title: string,
    tagline?: string,
    navLinks?: NavLink[],
}

export default function DashboardHeader({ title, tagline = "", navLinks = [] }: dashboardHeaderProp) {
    let { theme, toggleTheme } = useContext(ThemeContext)
    let { favoriteIds } = useContext(StudentContext)
    let favoriteCount: number = favoriteIds.length

    return (
        <header className="myHeader">
            <div className="brand">
                <span className="logo">🎓</span>
                <div>
                    <h1>{title}</h1>
                    <span className="tagline">{tagline}</span>
                </div>
            </div>

            <div className="right">
                <nav className="myNavBar">
                    {
                        navLinks.map((link) => (
                            <a key={link.label} href={link.href} className={link.active ? "active" : ""}>
                                {link.label}
                            </a>
                        ))
                    }
                </nav>
                <div className="myFavCount" title="Total favorites">
                    ★ {favoriteCount} {favoriteCount === 1 ? "Favorite" : "Favorites"}
                </div>
                <button className="myThemeToggle" onClick={toggleTheme} title="Switch theme">
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string,
    navLinks: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            href: PropTypes.string.isRequired,
            active: PropTypes.bool,
        })
    ),
}
