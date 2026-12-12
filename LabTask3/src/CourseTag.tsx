import './App.css'
import PropTypes from 'prop-types'
import type { tagColor } from './studentData'

interface courseTagProp {
    courseName: string,
    color?: tagColor,
}

export default function CourseTag({ courseName, color = "blue" }: courseTagProp) {
    return (
        <span className={`myCourseTag ${color}`}>{courseName}</span>
    )
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.oneOf(["blue", "green", "purple", "orange", "pink"]),
}
