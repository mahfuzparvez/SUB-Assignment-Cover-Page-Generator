import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, ChevronDown } from 'lucide-react';

/**
 * Dropdown + typing field. Tapping the field or the arrow always shows the
 * full list (even after a value is chosen), so the choice can be changed.
 */
export default function ComboboxField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  placeholder,
  options,
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const listId = `${id}-listbox`;

  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Show everything until the student starts typing; then filter.
  const visibleOptions = useMemo(() => {
    const query = value.trim().toLowerCase();
    if (!typed || !query) return options;
    return options.filter((option) => option.toLowerCase().includes(query));
  }, [options, value, typed]);

  // Close when tapping or clicking outside.
  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document.getElementById(`${listId}-opt-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex, listId]);

  const openList = () => {
    setTyped(false);
    setActiveIndex(options.indexOf(value));
    setOpen(true);
  };

  const selectOption = (option) => {
    onChange(name, option);
    setOpen(false);
    setTyped(false);
    inputRef.current?.blur(); // hides the phone keyboard
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openList();
      else setActiveIndex((i) => Math.min(i + 1, visibleOptions.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter' && open && visibleOptions[activeIndex]) {
      event.preventDefault();
      selectOption(visibleOptions[activeIndex]);
    } else if (event.key === 'Escape' || event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-0.5 text-gold-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && activeIndex >= 0 ? `${listId}-opt-${activeIndex}` : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          required={required}
          onChange={(event) => {
            onChange(name, event.target.value);
            setTyped(true);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onFocus={openList}
          onClick={() => {
            if (!open) openList();
          }}
          onBlur={() => onBlur && onBlur(name)}
          onKeyDown={handleKeyDown}
          className={`w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-11 text-sm text-navy-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-slate-300 hover:border-slate-400 focus:border-gold-500 focus:ring-gold-500/20'
          }`}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? 'Hide options' : 'Show options'}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => (open ? setOpen(false) : openList())}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-slate-500 transition hover:text-navy-900"
        >
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {open && visibleOptions.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto overscroll-contain rounded-xl border border-navy-100 bg-white py-1 shadow-sheet"
        >
          {visibleOptions.map((option, index) => {
            const selected = option === value;
            return (
              <li
                key={option}
                id={`${listId}-opt-${index}`}
                role="option"
                aria-selected={selected}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-start justify-between gap-3 px-3.5 py-2.5 text-sm ${
                  index === activeIndex ? 'bg-navy-50' : ''
                } ${selected ? 'font-semibold text-navy-900' : 'text-slate-700'}`}
              >
                <span>{option}</span>
                {selected && (
                  <Check size={16} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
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