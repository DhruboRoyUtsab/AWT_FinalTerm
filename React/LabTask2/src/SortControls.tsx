import './App.css'
import PropTypes from 'prop-types'

export type SortOption = "default" | "name" | "gpa"

type SortButton = {
    value: SortOption,
    label: string,
}

const sortButtons: SortButton[] = [
    { value: "default", label: "Default" },
    { value: "name", label: "Name (A–Z)" },
    { value: "gpa", label: "GPA (High → Low)" },
]

interface sortControlsProp {
    sortBy: SortOption,
    onSortChange: (value: SortOption) => void,
}

// Reusable sort buttons. The selected option is stored in App (useState).
export default function SortControls({ sortBy, onSortChange }: sortControlsProp) {
    return (
        <div className="mySortControls">
            <span className="label">Sort by:</span>
            {
                sortButtons.map((b) => (
                    <button
                        key={b.value}
                        className={sortBy === b.value ? "active" : ""}
                        onClick={() => onSortChange(b.value)}
                    >
                        {b.label}
                    </button>
                ))
            }
        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.oneOf(["default", "name", "gpa"]).isRequired,
    onSortChange: PropTypes.func.isRequired,
}
