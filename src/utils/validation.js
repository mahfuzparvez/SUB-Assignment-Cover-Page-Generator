import { REQUIRED_FIELDS } from '../config.js';

/** Returns an object like { studentName: 'Enter the student name.' } for each missing field. */
export function validate(personal, assignment) {
  const values = { ...personal, ...assignment };
  const errors = {};
  Object.entries(REQUIRED_FIELDS).forEach(([key, label]) => {
    if (!String(values[key] ?? '').trim()) {
      errors[key] = `${label} is required.`;
    }
  });
  return errors;
}
