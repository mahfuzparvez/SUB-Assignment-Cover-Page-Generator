import { forwardRef } from 'react';
import logo from '../assets/sub-logo.png?inline';
import { PAGE_HEIGHT, PAGE_WIDTH, UNIVERSITY_NAME } from '../config.js';
import { formatDate } from '../utils/format.js';

/**
 * One line of text.
 * - Empty required fields show a faint placeholder in the preview and nothing in the PDF.
 * - Empty optional fields show nothing in both, so preview and PDF layouts match.
 */
function Line({
  value,
  placeholder,
  prefix = '',
  showPlaceholders,
  optional = false,
  className = '',
}) {
  const text = String(value ?? '').trim();
  if (!text && (!showPlaceholders || optional)) return null;
  return (
    <p className={`break-words ${className} ${text ? '' : 'italic text-slate-300'}`}>
      {text ? `${prefix}${text}` : `${prefix}${placeholder}`}
    </p>
  );
}

function Label({ children }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">{children}</p>
  );
}

/**
 * The A4 portrait cover page, drawn at a fixed 794 x 1123 px.
 * The on-screen preview scales it down; PDF export and print use it at full size.
 */
const CoverPage = forwardRef(function CoverPage(
  { personal, assignment, showPlaceholders = false },
  ref
) {
  const show = showPlaceholders;
  const semesterSession = [personal.semester, personal.academicSession]
    .map((v) => v.trim())
    .filter(Boolean)
    .join('  |  ');

  return (
    <div
      ref={ref}
      style={{ width: PAGE_WIDTH, height: PAGE_HEIGHT }}
      className="relative overflow-hidden bg-white font-serif text-navy-900"
    >
      <div className="absolute inset-[28px] border-2 border-navy-900" />
      <div className="absolute inset-[38px] border border-gold-500" />

      <div className="absolute inset-0 flex flex-col items-center px-[84px] pb-[84px] pt-[82px] text-center">
        <h1 className="text-[36px] font-bold leading-tight tracking-wide">{UNIVERSITY_NAME}</h1>

        <img
          src={logo}
          alt="Southern University Bangladesh logo"
          width={120}
          height={120}
          loading="eager"
          decoding="sync"
          className="mt-6 h-[120px] w-[120px] object-contain"
        />
        {/* <img
          src={logo}
          alt="Southern University Bangladesh logo"
          className="mt-6 h-[120px] w-[120px] object-contain"
        /> */}

        <div className="mt-8 flex w-full items-center gap-5">
          <span className="h-px flex-1 bg-gold-500" />
          <h2 className="pl-[0.28em] text-[38px] font-semibold tracking-[0.28em]">ASSIGNMENT</h2>
          <span className="h-px flex-1 bg-gold-500" />
        </div>

        <Line
          value={assignment.assignmentTitle}
          placeholder="Assignment title"
          showPlaceholders={show}
          className="mt-7 max-w-[580px] text-[30px] font-semibold italic leading-snug"
        />

        <div className="mt-8 w-full border-y border-gold-500 py-8">
          <Label>Course Title</Label>
          <Line
            value={assignment.courseTitle}
            placeholder="Course title"
            showPlaceholders={show}
            className="mt-3 text-[28px] font-semibold leading-snug"
          />

      

          {semesterSession && (
            <Line
              value={semesterSession}
              placeholder="Semester | Academic session"
              showPlaceholders={show}
              optional
              className="mt-3 text-[15px] text-navy-700"
            />
          )}
        </div>


        <div className="mt-16 grid w-full grid-cols-2 gap-10 text-left">
          <section>
            <h3 className="border-b border-gold-500 pb-2 text-[12px] font-bold uppercase tracking-[0.2em] text-gold-700">
              Submitted To
            </h3>
            <div className="mt-4 space-y-1 text-[16px] leading-snug">
              <Line
                value={assignment.teacherName}
                placeholder="Teacher's name"
                showPlaceholders={show}
                className="text-[19px] font-bold"
              />
              <Line
                value={assignment.teacherDesignation}
                placeholder="Designation"
                showPlaceholders={show}
                optional
              />
              <Line
                value={assignment.teacherDepartment}
                placeholder="Department"
                showPlaceholders={show}
                optional
              />
              <p>{UNIVERSITY_NAME}</p>
            </div>
          </section>

          <section>
            <h3 className="border-b border-gold-500 pb-2 text-[12px] font-bold uppercase tracking-[0.2em] text-gold-700">
              Submitted By
            </h3>
            <div className="mt-4 space-y-1 text-[16px] leading-snug">
              <Line
                value={personal.studentName}
                placeholder="Student name"
                showPlaceholders={show}
                className="text-[19px] font-bold"
              />
              <Line
                value={personal.studentId}
                placeholder="000000000"
                prefix="ID: "
                showPlaceholders={show}
              />
              <Line
                value={personal.department}
                placeholder="Department"
                showPlaceholders={show}
              />
              <Line
                value={personal.batch}
                placeholder="Batch"
                prefix="Batch: "
                showPlaceholders={show}
                optional
              />
              <Line
                value={personal.section}
                placeholder="Section"
                prefix="Section: "
                showPlaceholders={show}
                optional
              />
            </div>
          </section>
        </div>

        <div className="mt-10 w-full border-t border-gold-500 pt-5">
          <Label>Date of Submission</Label>
          <Line
            value={formatDate(assignment.submissionDate)}
            placeholder="Submission date"
            showPlaceholders={show}
            className="mt-1 text-[19px] font-semibold"
          />
        </div>
      </div>
    </div>
  );
});

export default CoverPage;