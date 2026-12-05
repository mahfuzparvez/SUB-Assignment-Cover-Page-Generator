import { Save, Trash2, User } from 'lucide-react';
import FormCard from './FormCard.jsx';
import FormField from './FormField.jsx';
import { SEMESTER_SUGGESTIONS, getSessionSuggestions } from '../config.js';

export default function StudentInfoForm({ values, errors, onChange, onBlur, onClear }) {
  const shared = { onChange, onBlur };

  return (
    <FormCard
      icon={User}
      title="Your details"
      description="Saved on this device, so you only type them once."
      badge={
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-gold-700 sm:inline-flex">
          <Save size={12} aria-hidden="true" />
          Auto-saved
        </span>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="department"
            label="Department name"
            required
            value={values.department}
            error={errors.department}
            placeholder="Department of Business Administration"
          />
        </div>
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="studentName"
            label="Student name"
            required
            value={values.studentName}
            error={errors.studentName}
            placeholder="Your full name"
          />
        </div>
        <FormField
          {...shared}
          name="studentId"
          label="Student ID"
          required
          value={values.studentId}
          error={errors.studentId}
          placeholder="e.g. 231000000"
        />
        <FormField
          {...shared}
          name="batch"
          label="Batch"
          value={values.batch}
          placeholder="e.g. 75"
        />
        <FormField
          {...shared}
          name="section"
          label="Section"
          value={values.section}
          placeholder="e.g. A"
        />
        <FormField
          {...shared}
          name="semester"
          label="Semester"
          value={values.semester}
          placeholder="e.g. 5th Semester"
          suggestions={SEMESTER_SUGGESTIONS}
        />
        <div className="sm:col-span-2">
          <FormField
            {...shared}
            name="academicSession"
            label="Academic session"
            value={values.academicSession}
            placeholder="Select or type, e.g. Fall 2026"
            suggestions={getSessionSuggestions()}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="mt-5 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
      >
        <Trash2 size={16} aria-hidden="true" />
        Clear saved information
      </button>
    </FormCard>
  );
}