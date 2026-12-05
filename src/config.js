export const UNIVERSITY_NAME = 'Southern University Bangladesh';

// A4 at 96 dpi
export const PAGE_WIDTH = 794;
export const PAGE_HEIGHT = 1123;

export const STORAGE_KEY = 'sub-cover-generator:personal:v1';

export const DEFAULT_PERSONAL = {
  department: 'Department of Business Administration',
  studentName: '',
  studentId: '',
  batch: '',
  section: '',
  semester: '',
  academicSession: '',
};

export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const createDefaultAssignment = () => ({
  assignmentTitle: '',
  courseTitle: '',
  courseCode: '',
  teacherName: '',
  teacherDesignation: '',
  submissionDate: todayISO(),
});

// Order matches the order of fields on screen (used to focus the first problem).
export const REQUIRED_FIELDS = {
  department: 'Department name',
  studentName: 'Student name',
  studentId: 'Student ID',
  assignmentTitle: 'Assignment title',
  courseTitle: 'Course title',
  teacherName: "Teacher's name",
  submissionDate: 'Submission date',
};

export const DESIGNATION_SUGGESTIONS = [
  'Lecturer',
  'Senior Lecturer',
  'Assistant Professor',
  'Associate Professor',
  'Professor',
];

export const SEMESTER_SUGGESTIONS = [
  '1st Semester',
  '2nd Semester',
  '3rd Semester',
  '4th Semester',
  '5th Semester',
  '6th Semester',
  '7th Semester',
  '8th Semester',
];

// "Fall 2026", "Spring 2026" — always built from the current year.
export const getSessionSuggestions = () => {
  const year = new Date().getFullYear();
  return [`Fall ${year}`, `Spring ${year}`];
};