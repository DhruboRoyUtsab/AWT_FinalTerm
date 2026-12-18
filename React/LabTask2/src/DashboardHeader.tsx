import './App.css'
import PropTypes from 'prop-types'
import type { NavLink } from './App'

interface dashboardHeaderProp {
    title: string,
    tagline?: string,
    navLinks?: NavLink[],
    favoriteCount: number,
}

export default function DashboardHeader({ title, tagline = "", navLinks = [], favoriteCount }: dashboardHeaderProp) {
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
    favoriteCount: PropTypes.number.isRequired,
}
