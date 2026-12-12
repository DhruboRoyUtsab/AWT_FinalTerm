import './App.css'
import { useContext, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import Notification from './Notification'
import { StudentContext } from './StudentContext'
import { avatarColors, makeAvatar, tagColors } from './studentData'
import type { Course, Student } from './studentData'

type FormValues = {
    name: string,
    studentId: string,
    major: string,
    gpa: string,
    courses: string,
}

type FormErrors = {
    name?: string,
    studentId?: string,
    major?: string,
    gpa?: string,
}

const emptyForm: FormValues = {
    name: "",
    studentId: "",
    major: "",
    gpa: "",
    courses: "",
}

const ID_PATTERN: RegExp = /^\d+(-\d+)*$/

function validate(values: FormValues, students: Student[]): FormErrors {
    let errors: FormErrors = {}

    // name must be non-empty
    if (values.name.trim() === "") {
        errors.name = "Full name is required."
    }

    // id must be numeric and unique
    let id: string = values.studentId.trim()
    if (id === "") {
        errors.studentId = "Student ID is required."
    } else if (!ID_PATTERN.test(id)) {
        errors.studentId = "Student ID must be numeric (digits and dashes only, e.g. 23-53492-3)."
    } else if (students.some((s) => s.id === id)) {
        errors.studentId = `A student with ID ${id} already exists.`
    }

    // major is required
    if (values.major.trim() === "") {
        errors.major = "Major is required."
    }

    // gpa must be a number between 0 and 4.0
    let gpaText: string = values.gpa.trim()
    let gpa: number = Number(gpaText)
    if (gpaText === "") {
        errors.gpa = "GPA is required."
    } else if (isNaN(gpa) || gpa < 0 || gpa > 4) {
        errors.gpa = "GPA must be a number between 0 and 4.0."
    }

    return errors
}

// "AWT, Data Structures,  , AWT" -> [{AWT, blue}, {Data Structures, green}]
function parseCourses(text: string): Course[] {
    let names: string[] = text.split(",").map((c) => c.trim()).filter((c) => c !== "")
    let unique: string[] = [...new Set(names)]
    return unique.map((courseName, index) => ({
        courseName,
        color: tagColors[index % tagColors.length],
    }))
}

export default function AddStudentForm() {
    let { students, addStudent } = useContext(StudentContext)

    let [values, setValues] = useState<FormValues>(emptyForm)
    let [errors, setErrors] = useState<FormErrors>({})
    let [submitted, setSubmitted] = useState<boolean>(false) // re-validate live after the first submit
    let [successMessage, setSuccessMessage] = useState<string>("")

    // success notification auto-dismisses after 3 seconds
    useEffect(() => {
        if (successMessage === "") {
            return
        }
        const timer = setTimeout(() => setSuccessMessage(""), 3000)
        return () => clearTimeout(timer) // new message or unmount -> cancel old timer
    }, [successMessage])

    function handleChange(field: keyof FormValues, value: string) {
        let newValues: FormValues = { ...values, [field]: value }
        setValues(newValues)
        if (submitted) {
            setErrors(validate(newValues, students))
        }
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        let newErrors: FormErrors = validate(values, students)
        setErrors(newErrors)
        setSubmitted(true)

        if (Object.keys(newErrors).length > 0) {
            return // stop: show inline errors
        }

        let name: string = values.name.trim()
        let newStudent: Student = {
            id: values.studentId.trim(),
            name: name,
            avatar: makeAvatar(name, avatarColors[students.length % avatarColors.length]),
            gpa: Number(values.gpa),
            major: values.major.trim(),
            credits: 0,
            courses: parseCourses(values.courses),
        }

        addStudent(newStudent)           
        setValues(emptyForm)             
        setErrors({})
        setSubmitted(false)
        setSuccessMessage(`${newStudent.name} (${newStudent.id}) was added successfully!`)
    }

    return (
        <>
            <form className="myForm" onSubmit={handleSubmit} noValidate>
                <div className="field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="e.g. Dhrubo Roy"
                        value={values.name}
                        className={errors.name ? "invalid" : ""}
                        onChange={(e) => handleChange("name", e.target.value)}
                    ></input>
                    {errors.name ? <span className="error">{errors.name}</span> : null}
                </div>

                <div className="field">
                    <label htmlFor="studentId">Student ID *</label>
                    <input
                        id="studentId"
                        type="text"
                        placeholder="e.g. 23-53492-3"
                        value={values.studentId}
                        className={errors.studentId ? "invalid" : ""}
                        onChange={(e) => handleChange("studentId", e.target.value)}
                    ></input>
                    {errors.studentId ? <span className="error">{errors.studentId}</span> : null}
                </div>

                <div className="field">
                    <label htmlFor="major">Major *</label>
                    <input
                        id="major"
                        type="text"
                        placeholder="e.g. Computer Science"
                        value={values.major}
                        className={errors.major ? "invalid" : ""}
                        onChange={(e) => handleChange("major", e.target.value)}
                    ></input>
                    {errors.major ? <span className="error">{errors.major}</span> : null}
                </div>

                <div className="field">
                    <label htmlFor="gpa">GPA (0 – 4.0) *</label>
                    <input
                        id="gpa"
                        type="number"
                        step="0.01"
                        min="0"
                        max="4"
                        placeholder="e.g. 3.75"
                        value={values.gpa}
                        className={errors.gpa ? "invalid" : ""}
                        onChange={(e) => handleChange("gpa", e.target.value)}
                    ></input>
                    {errors.gpa ? <span className="error">{errors.gpa}</span> : null}
                </div>

                <div className="field wide">
                    <label htmlFor="courses">Courses (comma-separated)</label>
                    <input
                        id="courses"
                        type="text"
                        placeholder="e.g. Advanced Web Tech, Data Structures, Compiler Design"
                        value={values.courses}
                        onChange={(e) => handleChange("courses", e.target.value)}
                    ></input>
                </div>

                <div className="actions">
                    <button type="button" className="secondary" onClick={() => {
                        setValues(emptyForm)
                        setErrors({})
                        setSubmitted(false)
                    }}>Clear</button>
                    <button type="submit" className="primary">+ Add Student</button>
                </div>
            </form>

            {
                (successMessage !== "") ? (
                    <Notification key={successMessage} message={successMessage} onClose={() => setSuccessMessage("")}></Notification>
                ) : null
            }
        </>
    )
}

AddStudentForm.propTypes = {}
