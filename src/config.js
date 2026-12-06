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
  teacherName: '',
  teacherDesignation: '',
  teacherDepartment: '',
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

export const DEPARTMENT_OPTIONS = [
  'Bachelor of Business Administration (BBA)',
  'Bachelor of Tourism & Hospitality Management (HTM)',
  'Master of Business Administration',
  'Executive Master of Business Administration (EMBA)',
  'Bachelor of Science in Computer Science and Engineering (B.Sc. in CSE)',
  'Bachelor of Science in Computer Science and Information Technology (B.Sc. in CSIT)',
  'Master of Science in Computer Science and Information Technology (M.Sc. CSIT)',
  'Bachelor of Civil Engineering (B.Sc. CE)',
  'Bachelor of Electrical Electronic Engineering (B.Sc. EEE)',
  'Bachelor of Science in Electronic and Communication Engineering (B.Sc. ECE)',
  'Bachelor of Pharmacy (B. Pharm)',
  'Master of Pharmacy (M. Pharm.)',
  'Bachelor of Laws (L.L.B)',
  'Master of Laws (L.L.M)',
  'Bachelor of Arts in English',
  'Master of Arts in English',
  'Bachelor of Arts in Islamic Studies',
  'Master of Arts in Islamic Studies',
  'Department of General Education',
];

export const TEACHER_DEPARTMENT_OPTIONS = [
  'Department of Business Administration',
  'Department of Tourism & Hospitality Management',
  'Department of Computer Science and Engineering',
  'Department of Computer Science and Information Technology',
  'Department of Civil Engineering',
  'Department of Electrical and Electronic Engineering',
  'Department of Electronic and Communication Engineering',
  'Department of Pharmacy',
  'Department of Law',
  'Department of English',
  'Department of Islamic Studies',
  'Department of General Education',
];