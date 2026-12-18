export type tagColor = "blue" | "green" | "purple" | "orange" | "pink";

export type Course = {
  courseName: string;
  color: tagColor;
};

export type Student = {
  id: string;
  name: string;
  avatar: string;
  gpa: number;
  major: string;
  credits: number;
  courses: Course[];
};

export type NavLink = {
  label: string;
  href: string;
  active?: boolean;
};

export function makeAvatar(name: string, bg: string): string {
  const initials: string = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const svg: string = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
    <rect width="128" height="128" fill="${bg}"/>
    <text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
      font-size="52" font-weight="700" fill="#ffffff">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const stu1: Student = {
  id: "23-53492-3",
  name: "Dhrubo Roy",
  avatar: makeAvatar("Dhrubo Roy", "#2563eb"),
  gpa: 3.51,
  major: "Computer Science",
  credits: 114,
  courses: [
    { courseName: "Advanced Web Tech", color: "blue" },
    { courseName: "Software Architecture and Design Patterns", color: "green" },
    { courseName: "Compiler Design", color: "purple" },
  ],
};

const stu2: Student = {
  id: "23-53478-3",
  name: "Bishal Kumar Paul",
  avatar: makeAvatar("Bishal Kumar Paul", "#16a34a"),
  gpa: 3.85,
  major: "Software Engineering",
  credits: 113,
  courses: [
    { courseName: "Software Testing", color: "orange" },
    { courseName: "Advanced Web Tech", color: "blue" },
  ],
};

const stu3: Student = {
  id: "23-54342-1",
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
};

const stu4: Student = {
  id: "23-53534-3",
  name: "Nazmus Sadat",
  avatar: makeAvatar("Mohtasim Faud Anik", "#db2777"),
  gpa: 3.67,
  major: "Computer Science",
  credits: 90,
  courses: [
    { courseName: "Operating Systems", color: "purple" },
    { courseName: "Computer Networks", color: "green" },
    { courseName: "Advanced Web Tech", color: "blue" },
  ],
};
const stu5: Student = {
  id: "23-53432-2",
  name: "Mohtasim Faud Anik",
  avatar: makeAvatar("Nazmus Sadat", "#ea580c"),
  gpa: 3.18,
  major: "Electrical Engineering",
  credits: 72,
  courses: [
    { courseName: "Circuit Analysis", color: "orange" },
    { courseName: "Signals & Systems", color: "blue" },
  ],
};

const stu6: Student = {
  id: "23-54633-3",
  name: "Safi Sadd Shuddho",
  avatar: makeAvatar("Safi Sadd Shuddho", "#0891b2"),
  gpa: 2.95,
  major: "Information Systems",
  credits: 66,
  courses: [
    { courseName: "Database Systems", color: "pink" },
    { courseName: "Business Analytics", color: "orange" },
  ],
};

export const apiData: Student[] = [stu1, stu2, stu3, stu4, stu5, stu6];

export type SortOption = "default" | "name" | "gpa";

export const tagColors: tagColor[] = [
  "blue",
  "green",
  "purple",
  "orange",
  "pink",
];

export const avatarColors: string[] = [
  "#2563eb",
  "#16a34a",
  "#9333ea",
  "#ea580c",
  "#db2777",
  "#0891b2",
];
