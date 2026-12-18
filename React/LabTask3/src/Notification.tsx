import './App.css'
import PropTypes from 'prop-types'

interface notificationProp {
    message: string,
    onClose: () => void,
}

// Small toast shown at the top-right corner.
// (the 3 second auto-dismiss timer lives in AddStudentForm's useEffect)
export default function Notification({ message, onClose }: notificationProp) {
    return (
        <div className="myNotification" role="status">
            <span className="icon">✅</span>
            <span className="text">{message}</span>
            <button className="close" onClick={onClose} title="Close">✕</button>
            <div className="bar"></div>
        </div>
    )
}

Notification.propTypes = {
    message: PropTypes.string.isRequired,
    onClose: PropTypes.func.isRequired,
}
