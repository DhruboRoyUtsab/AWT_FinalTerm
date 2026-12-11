import './App.css'
import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import type { Course } from './App'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits?: number,
    courses?: Course[],
}

export default function StudentCard({ name, id, avatar, gpa, major, credits = 0, courses = [] }: studentCardProp) {
    return (
        <div className="myStudentCard">
            <div className="top">
                <img className="avatar" src={avatar} alt={`${name}'s avatar`} />
                <div>
                    <h3 className="name">{name}</h3>
                    <span className="id">ID: {id}</span>
                    <span className="major">{major}</span>
                </div>
            </div>

            <div className="stats">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>

            <div>
                <h4 className="subtitle">Enrolled Courses</h4>
                <div className="tags">
                    {
                        courses.map((c) => (
                            <CourseTag key={c.courseName} courseName={c.courseName} color={c.color}></CourseTag>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number,
    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string,
        })
    ),
}
