import { useLayoutEffect, useRef, useState } from 'react';
import { Printer } from 'lucide-react';
import CoverPage from './CoverPage.jsx';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../config.js';

/** Live, scaled-to-fit view of the cover page. Updates on every keystroke. */
export default function CoverPreview({ personal, assignment, onPrint }) {
  const frameRef = useRef(null);
  const [scale, setScale] = useState(0.6);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const update = () => setScale(Math.min(1, frame.clientWidth / PAGE_WIDTH));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Cover page preview" className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold text-navy-900">Live preview</h2>
          <p className="text-sm text-slate-500">A4 portrait. Updates as you type.</p>
        </div>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-3.5 py-2 text-sm font-semibold text-navy-800 transition hover:border-navy-700 hover:bg-navy-50"
        >
          <Printer size={16} aria-hidden="true" />
          Print
        </button>
      </div>

      <div ref={frameRef} className="w-full rounded-2xl bg-navy-100/70 p-3 sm:p-5">
        <div
          className="mx-auto overflow-hidden rounded-sm bg-white shadow-sheet"
          style={{ width: PAGE_WIDTH * scale, height: PAGE_HEIGHT * scale }}
        >
          <div
            style={{
              width: PAGE_WIDTH,
              height: PAGE_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <CoverPage personal={personal} assignment={assignment} showPlaceholders />
          </div>
        </div>
      </div>
    </section>
  );
}
