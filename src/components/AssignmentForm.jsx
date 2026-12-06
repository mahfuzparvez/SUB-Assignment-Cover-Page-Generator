import { BookOpen, RotateCcw } from 'lucide-react';
import FormCard from './FormCard.jsx';
import FormField from './FormField.jsx';
import ComboboxField from './ComboboxField.jsx';
import { DESIGNATION_SUGGESTIONS, TEACHER_DEPARTMENT_OPTIONS } from '../config.js';

export default function AssignmentForm({ values, errors, onChange, onBlur, onReset }) {
  const shared = { onChange, onBlur };

  return (
    <FormCard
      icon={BookOpen}
      title="Assignment details"
      description="These change with every assignment and are not saved."
      badge={
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-navy-700 transition hover:bg-navy-50"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="assignmentTitle"
            label="Assignment title"
            required
            value={values.assignmentTitle}
            error={errors.assignmentTitle}
            placeholder="e.g. Market Analysis of the Telecom Sector"
          />
        </div>
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="courseTitle"
            label="Course title"
            required
            value={values.courseTitle}
            error={errors.courseTitle}
            placeholder="e.g. Principles of Marketing"
          />
        </div>
        <FormField
          {...shared}
          name="teacherName"
          label="Submitted to (teacher's name)"
          required
          value={values.teacherName}
          error={errors.teacherName}
          placeholder="e.g. Md. Rahim Uddin"
        />
        <ComboboxField
          {...shared}
          name="teacherDesignation"
          label="Teacher's designation"
          value={values.teacherDesignation}
          placeholder="Select designation"
          options={DESIGNATION_SUGGESTIONS}
        />
        <div className="sm:col-span-2">
          <ComboboxField
            {...shared}
            name="teacherDepartment"
            label="Teacher's department"
            value={values.teacherDepartment}
            placeholder="Select teacher's department"
            options={TEACHER_DEPARTMENT_OPTIONS}
          />
        </div>
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="submissionDate"
            type="date"
            label="Submission date"
            required
            value={values.submissionDate}
            error={errors.submissionDate}
          />
        </div>
      </div>
    </FormCard>
  );
}