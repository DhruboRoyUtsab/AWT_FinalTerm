import './App.css'
import PropTypes from 'prop-types'

interface spinnerProp {
    message?: string,
}

export default function Spinner({ message = "Loading..." }: spinnerProp) {
    return (
        <div className="mySpinner">
            <div className="circle"></div>
            <span>{message}</span>
        </div>
    )
}

Spinner.propTypes = {
    message: PropTypes.string,
}
