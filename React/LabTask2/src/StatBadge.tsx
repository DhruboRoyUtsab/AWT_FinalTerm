import './App.css'
import PropTypes from 'prop-types'

interface statBadgeProp {
    label: string,
    value: string | number,
    variant?: "compact" | "large",
}

export default function StatBadge({ label, value, variant = "compact" }: statBadgeProp) {
    return (
        <div className={`myStatBadge ${variant}`}>
            <span className="value">{value}</span>
            <span className="label">{label}</span>
        </div>
    )
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    variant: PropTypes.oneOf(["compact", "large"]),
}
