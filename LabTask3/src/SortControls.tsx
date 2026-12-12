import './App.css'
import { useContext } from 'react'
import { StudentContext } from './StudentContext'
import type { SortOption } from './studentData'

type SortButton = {
    value: SortOption,
    label: string,
}

const sortButtons: SortButton[] = [
    { value: "default", label: "Default" },
    { value: "name", label: "Name (A–Z)" },
    { value: "gpa", label: "GPA (High → Low)" },
]

// Reusable sort buttons. Reads/writes the sort preference from StudentContext.
export default function SortControls() {
    let { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="mySortControls">
            <span className="label">Sort by:</span>
            {
                sortButtons.map((b) => (
                    <button
                        key={b.value}
                        className={sortBy === b.value ? "active" : ""}
                        onClick={() => setSortBy(b.value)}
                    >
                        {b.label}
                    </button>
                ))
            }
        </div>
    )
}

// no props: everything comes from context
SortControls.propTypes = {}
