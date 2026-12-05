/** "2026-12-05" -> "5 December 2026" */
export function formatDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return '';
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const slug = (text, fallback) => {
  const cleaned = String(text ?? '')
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || fallback;
};

/** Assignment_Cover_StudentName_CourseTitle.pdf */
export function buildFilename(personal, assignment) {
  return `Assignment_Cover_${slug(personal.studentName, 'Student')}_${slug(
    assignment.courseTitle,
    'Course'
  )}.pdf`;
}
