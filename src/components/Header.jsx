import { Download, Loader2 } from 'lucide-react';
import { UNIVERSITY_NAME } from '../config.js';
import logo from '../assets/sub-logo.png';

export default function Header({ onDownload, busy }) {
  return (
    <header className="border-b-4 border-gold-500 bg-navy-900 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          
          <img src="https://i.ibb.co.com/QvvJQhXB/sub-logo.png" alt="Southern University Bangladesh logo" className="h-14 w-14 shrink-0" />

          <div className="min-w-0">
            <h1 className="truncate font-serif text-lg font-semibold leading-tight sm:text-2xl">
              Assignment Cover Page Generator
            </h1>
            <p className="truncate text-xs text-navy-200 sm:text-sm">{UNIVERSITY_NAME}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDownload}
          disabled={busy}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-gold-400 disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? (
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
          ) : (
            <Download size={17} aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{busy ? 'Creating PDF...' : 'Download PDF'}</span>
          <span className="sm:hidden">{busy ? 'Wait...' : 'PDF'}</span>
        </button>
      </div>
    </header>
  );
}
