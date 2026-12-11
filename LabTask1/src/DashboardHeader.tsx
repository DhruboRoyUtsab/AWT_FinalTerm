import './App.css'
import PropTypes from 'prop-types'
import type { NavLink } from './App'

interface dashboardHeaderProp {
    title: string,
    tagline?: string,
    navLinks?: NavLink[],
}

export default function DashboardHeader({ title, tagline = "", navLinks = [] }: dashboardHeaderProp) {
    return (
        <header className="myHeader">
            <div className="brand">
                <span className="logo">🎓</span>
                <div>
                    <h1>{title}</h1>
                    <span className="tagline">{tagline}</span>
                </div>
            </div>

            <nav className="myNavBar">
                {
                    navLinks.map((link) => (
                        <a key={link.label} href={link.href} className={link.active ? "active" : ""}>
                            {link.label}
                        </a>
                    ))
                }
            </nav>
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
