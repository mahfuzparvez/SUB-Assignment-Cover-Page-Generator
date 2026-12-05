import { useEffect, useState } from 'react';

/**
 * useState that persists to localStorage.
 * - Restores saved values on load (merged over the defaults).
 * - Writes whenever the value changes.
 * - Removes the key again when the value equals the defaults, so
 *   "Clear saved information" leaves nothing behind.
 */
export function useLocalStorage(key, defaults) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    } catch {
      return { ...defaults };
    }
  });

  useEffect(() => {
    try {
      if (JSON.stringify(value) === JSON.stringify(defaults)) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // Storage can be unavailable (private mode, quota). The app still works.
    }
  }, [key, value, defaults]);

  return [value, setValue];
}
