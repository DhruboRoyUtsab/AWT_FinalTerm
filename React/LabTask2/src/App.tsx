import './App.css'
import { useEffect, useState } from 'react'
import DashboardHeader from './DashboardHeader'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'
import Footer from './Footer'
import Spinner from './Spinner'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import type { SortOption } from './SortControls'

export type tagColor = "blue" | "green" | "purple" | "orange" | "pink"

export type Course = {
  courseName: string,
  color: tagColor,
}

export type Student = {
  id: string,
  name: string,
  avatar: string,
  gpa: number,
  major: string,
  credits: number,
  courses: Course[],
}

export type NavLink = {
  label: string,
  href: string,
  active?: boolean,
}

// makes an offline avatar (initials on a colored circle) as an image url
function makeAvatar(name: string, bg: string): string {
  const initials: string = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const svg: string = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
    <rect width="128" height="128" fill="${bg}"/>
    <text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
      font-size="52" font-weight="700" fill="#ffffff">${initials}</text>
  </svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

// fake "server" data: GPA, major, credits and courses are sample values
const stu1: Student = {
  id: "23-53492-3",
  name: "Dhrubo Roy",
  avatar: makeAvatar("Dhrubo Roy", "#2563eb"),
  gpa: 3.51,
  major: "Computer Science",
  credits: 96,
  courses: [
    { courseName: "Advanced Web Tech", color: "blue" },
    { courseName: "Data Structures", color: "green" },
    { courseName: "Compiler Design", color: "purple" },
  ],
}

const stu2: Student = {
  id: "23-53478-3",
  name: "Bishal Kumar Paul",
  avatar: makeAvatar("Bishal Kumar Paul", "#16a34a"),
  gpa: 3.85,
  major: "Software Engineering",
  credits: 84,
  courses: [
    { courseName: "Software Testing", color: "orange" },
    { courseName: "Advanced Web Tech", color: "blue" },
  ],
}

const stu3: Student = {
  id: "23-00000-1", // TODO: replace with real ID
  name: "Ankon Roy",
  avatar: makeAvatar("Ankon Roy", "#9333ea"),
  gpa: 3.97,
  major: "Data Science",
  credits: 102,
  courses: [
    { courseName: "Machine Learning", color: "pink" },
    { courseName: "Statistics", color: "green" },
    { courseName: "Big Data", color: "purple" },
  ],
}

const stu4: Student = {
  id: "23-53534-3",
  name: "Nazmus Sadat",
  avatar: makeAvatar("Nazmus Sadat", "#ea580c"),
  gpa: 3.18,
  major: "Electrical Engineering",
  credits: 72,
  courses: [
    { courseName: "Circuit Analysis", color: "orange" },
    { courseName: "Signals & Systems", color: "blue" },
  ],
}

const stu5: Student = {
  id: "23-00000-2", // TODO: replace with real ID
  name: "Mohtasim Faud Anik",
  avatar: makeAvatar("Mohtasim Faud Anik", "#db2777"),
  gpa: 3.66,
  major: "Computer Science",
  credits: 90,
  courses: [
    { courseName: "Operating Systems", color: "purple" },
    { courseName: "Computer Networks", color: "green" },
    { courseName: "Advanced Web Tech", color: "blue" },
  ],
}

const stu6: Student = {
  id: "23-00000-3", // TODO: replace with real ID
  name: "Safi Sadd Shuddho",
  avatar: makeAvatar("Safi Sadd Shuddho", "#0891b2"),
  gpa: 2.95,
  major: "Information Systems",
  credits: 66,
  courses: [
    { courseName: "Database Systems", color: "pink" },
    { courseName: "Business Analytics", color: "orange" },
  ],
}

// pretend this list lives on a server (loaded in App with useEffect)
const apiData: Student[] = [stu1, stu2, stu3, stu4, stu5, stu6]

const navLinks: NavLink[] = [
  { label: "Dashboard", href: "#", active: true },
  { label: "Students", href: "#students" },
  { label: "Courses", href: "#" },
  { label: "Reports", href: "#" },
]

function App() {
  // ---------- state ----------
  let [students, setStudents] = useState<Student[]>([])      // starts empty, filled by the "API"
  let [loading, setLoading] = useState<boolean>(true)
  let [query, setQuery] = useState<string>("")
  let [sortBy, setSortBy] = useState<SortOption>("default")
  let [favoriteIds, setFavoriteIds] = useState<string[]>([])  // lifted up from StudentCard

  // ---------- Task 1: simulated API fetch (1.5 s) ----------
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(apiData)
      setLoading(false)
    }, 1500)

    // cleanup: cancel the timer if the component unmounts before it fires
    return () => clearTimeout(timer)
  }, [])

  // ---------- Task 2: live search (derived from state, not stored) ----------
  let search: string = query.trim().toLowerCase()
  let filteredStudents: Student[] = students.filter((s) =>
    s.name.toLowerCase().includes(search) || s.major.toLowerCase().includes(search)
  )

  // ---------- Task 5: sort before rendering ----------
  let visibleStudents: Student[] = [...filteredStudents] // copy, never sort state directly
  if (sortBy === "name") {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === "gpa") {
    visibleStudents.sort((a, b) => b.gpa - a.gpa)
  }
  // "default" keeps the original order from the API

  // ---------- Task 4: dynamic document title ----------
  useEffect(() => {
    if (loading) {
      document.title = "Dashboard — Loading..."
    } else {
      let n: number = visibleStudents.length
      document.title = `Dashboard — ${n} ${n === 1 ? "Student" : "Students"}`
    }
  }, [loading, visibleStudents.length])

  // ---------- Task 3: favorites lifted up from StudentCard ----------
  function handleToggleFavorite(id: string, isFavorite: boolean) {
    setFavoriteIds((prev) => isFavorite ? [...prev, id] : prev.filter((favId) => favId !== id))
  }

  // ---------- summary values (whole list) ----------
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
        favoriteCount={favoriteIds.length}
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

              <section id="students">
                <div className="myToolbar">
                  <h2 className="mySectionTitle">
                    Students <small>({visibleStudents.length} of {totalStudents})</small>
                  </h2>
                  <SearchBar
                    query={query}
                    onQueryChange={setQuery}
                    placeholder="Search by name or major..."
                  ></SearchBar>
                  <SortControls sortBy={sortBy} onSortChange={setSortBy}></SortControls>
                </div>

                {
                  (visibleStudents.length === 0) ? (
                    <p className="myEmpty">No students match "{query}".</p>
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
                            isFavorite={favoriteIds.includes(s.id)}
                            onToggleFavorite={handleToggleFavorite}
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
