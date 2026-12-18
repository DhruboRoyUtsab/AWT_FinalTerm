import './App.css'
import { useContext, useEffect } from 'react'
import DashboardHeader from './DashboardHeader'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'
import Footer from './Footer'
import Spinner from './Spinner'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import AddStudentForm from './AddStudentForm'
import { StudentContext } from './StudentContext'
import type { NavLink } from './studentData'

const navLinks: NavLink[] = [
  { label: "Dashboard", href: "#", active: true },
  { label: "Students", href: "#students" },
  { label: "Add Student", href: "#add-student" },
  { label: "Reports", href: "#" },
]

function App() {
  // all student state now lives in StudentContext (see StudentContext.tsx)
  let { students, visibleStudents, loading, query, resetStudents } = useContext(StudentContext)

  // dynamic document title (from Lab 02)
  useEffect(() => {
    if (loading) {
      document.title = "Dashboard — Loading..."
    } else {
      let n: number = visibleStudents.length
      document.title = `Dashboard — ${n} ${n === 1 ? "Student" : "Students"}`
    }
  }, [loading, visibleStudents.length])

  // summary values (whole list)
  let totalStudents: number = students.length
  let averageGpa: string = totalStudents > 0
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2)
    : "0.00"
  let totalCredits: number = students.reduce((sum, s) => sum + s.credits, 0)
  let totalCourses: number = new Set(students.flatMap((s) => s.courses.map((c) => c.courseName))).size

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic performance"
        navLinks={navLinks}
      ></DashboardHeader>

      <main className="myContainer">
        {
          (loading) ? (
            <Spinner message="Loading students..."></Spinner>
          ) : (
            <>
              {/* StatBadge reused here (summary bar) and inside every StudentCard */}
              <section className="mySummary">
                <StatBadge label="Total Students" value={totalStudents} variant="large"></StatBadge>
                <StatBadge label="Average GPA" value={averageGpa} variant="large"></StatBadge>
                <StatBadge label="Total Credits" value={totalCredits} variant="large"></StatBadge>
                <StatBadge label="Courses Offered" value={totalCourses} variant="large"></StatBadge>
              </section>

              <section id="add-student" className="myPanel">
                <h2 className="mySectionTitle">Add New Student</h2>
                <AddStudentForm></AddStudentForm>
              </section>

              <section id="students">
                <div className="myToolbar">
                  <h2 className="mySectionTitle">
                    Students <small>({visibleStudents.length} of {totalStudents})</small>
                  </h2>
                  <SearchBar placeholder="Search by name or major..."></SearchBar>
                  <SortControls></SortControls>
                </div>

                {
                  (visibleStudents.length === 0) ? (
                    <div className="myEmpty">
                      {
                        (students.length === 0) ? (
                          <>
                            <p>No students left. Add one above or restore the sample data.</p>
                            <button className="myResetButton" onClick={resetStudents}>↺ Restore sample data</button>
                          </>
                        ) : (
                          <p>No students match "{query}".</p>
                        )
                      }
                    </div>
                  ) : (
                    <div className="myStudentGrid">
                      {
                        visibleStudents.map((s) => (
                          <StudentCard
                            key={s.id}
                            name={s.name}
                            id={s.id}
                            avatar={s.avatar}
                            gpa={s.gpa}
                            major={s.major}
                            credits={s.credits}
                            courses={s.courses}
                          ></StudentCard>
                        ))
                      }
                    </div>
                  )
                }
              </section>
            </>
          )
        }
      </main>

      <Footer></Footer>
    </>
  )
}

export default App
