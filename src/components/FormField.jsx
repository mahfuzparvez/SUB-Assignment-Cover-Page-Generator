import { AlertCircle } from 'lucide-react';

/** Labelled input with inline validation message and optional suggestions list. */
export default function FormField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  placeholder,
  type = 'text',
  suggestions,
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const listId = `${id}-list`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-0.5 text-gold-700" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        list={suggestions ? listId : undefined}
        autoComplete="off"
        onChange={(event) => onChange(name, event.target.value)}
        onBlur={() => onBlur && onBlur(name)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
            : 'border-slate-300 hover:border-slate-400 focus:border-gold-500 focus:ring-gold-500/20'
        }`}
      />
      {suggestions && (
        <datalist id={listId}>
          {suggestions.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle size={13} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
