import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { apiData } from './studentData'
import type { SortOption, Student } from './studentData'

export interface StudentContextType {
    students: Student[],
    visibleStudents: Student[],     // students after search + sort
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: SortOption,
    setSortBy: (value: SortOption) => void,
    favoriteIds: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: Student) => void,
    removeStudent: (id: string) => void,
    resetStudents: () => void,
}

// context + provider in one file (only affects hot reload)
// oxlint-disable-next-line react/only-export-components
export const StudentContext = createContext<StudentContextType>({} as StudentContextType)

const STORAGE_KEY: string = "studentDashboard.students"

interface studentProviderProp {
    children: ReactNode,
}

export function StudentProvider({ children }: studentProviderProp) {
    // ---------- global state (moved here from App) ----------
    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<SortOption>("default")
    let [favoriteIds, setFavoriteIds] = useState<string[]>([])

    // ---------- load: simulated API fetch + rehydrate from localStorage ----------
    useEffect(() => {
        const timer = setTimeout(() => {
            let list: Student[] = apiData
            let saved = localStorage.getItem(STORAGE_KEY)
            if (saved !== null) {
                try {
                    list = JSON.parse(saved) as Student[]
                } catch {
                    list = apiData // broken data in storage -> use the default list
                }
            }
            setStudents(list)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    // ---------- persist: save the list every time it changes ----------
    useEffect(() => {
        if (!loading) { // don't overwrite storage with the empty list while loading
            localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
        }
    }, [students, loading])

    // ---------- actions ----------
    function toggleFavorite(id: string) {
        setFavoriteIds((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])
    }

    function addStudent(student: Student) {
        setStudents((prev) => [...prev, student])
    }

    function removeStudent(id: string) {
        setStudents((prev) => prev.filter((s) => s.id !== id))
        setFavoriteIds((prev) => prev.filter((f) => f !== id))
    }

    function resetStudents() {
        setStudents(apiData)
        setFavoriteIds([])
    }

    // ---------- derived: search + sort ----------
    let search: string = query.trim().toLowerCase()
    let visibleStudents: Student[] = students.filter((s) =>
        s.name.toLowerCase().includes(search) || s.major.toLowerCase().includes(search)
    )
    if (sortBy === "name") {
        visibleStudents.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === "gpa") {
        visibleStudents.sort((a, b) => b.gpa - a.gpa)
    }

    return (
        <StudentContext.Provider value={{
            students, visibleStudents, loading,
            query, setQuery,
            sortBy, setSortBy,
            favoriteIds, toggleFavorite,
            addStudent, removeStudent, resetStudents,
        }}>
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired,
}
