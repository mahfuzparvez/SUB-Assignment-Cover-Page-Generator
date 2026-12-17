import { useMemo, useRef, useState } from 'react';
import { Download, Loader2, MessageCircle } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentInfoForm from './components/StudentInfoForm.jsx';
import AssignmentForm from './components/AssignmentForm.jsx';
import CoverPreview from './components/CoverPreview.jsx';
import CoverPage from './components/CoverPage.jsx';
import ToastStack from './components/ToastStack.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useToasts } from './hooks/useToasts.js';
import AboutSection from './components/AboutSection.jsx';
import {
  DEFAULT_PERSONAL,
  REQUIRED_FIELDS,
  STORAGE_KEY,
  createDefaultAssignment,
} from './config.js';
import { validate } from './utils/validation.js';
import { buildFilename } from './utils/format.js';

export default function App() {
  const [personal, setPersonal] = useLocalStorage(STORAGE_KEY, DEFAULT_PERSONAL);
  const [assignment, setAssignment] = useState(createDefaultAssignment);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [busyAction, setBusyAction] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const exportRef = useRef(null);
  const { toasts, push, dismiss } = useToasts();

  const errors = useMemo(() => validate(personal, assignment), [personal, assignment]);

  // Only show an error once the field was visited or a download was attempted.
  const visibleErrors = useMemo(() => {
    const result = {};
    Object.keys(errors).forEach((key) => {
      if (attempted || touched[key]) result[key] = errors[key];
    });
    return result;
  }, [errors, touched, attempted]);

  const handlePersonalChange = (name, value) =>
    setPersonal((current) => ({ ...current, [name]: value }));
  const handleAssignmentChange = (name, value) =>
    setAssignment((current) => ({ ...current, [name]: value }));
  const handleBlur = (name) => setTouched((current) => ({ ...current, [name]: true }));

  const handleResetAssignment = () => {
    setAssignment(createDefaultAssignment());
    setTouched({});
    setAttempted(false);
    push('success', 'Assignment details reset.');
  };

  const handleClearSaved = () => {
    setPersonal({ ...DEFAULT_PERSONAL });
    setConfirmClear(false);
    push('success', 'Saved information cleared.');
  };

  // Shared guard for download and print.
  const ensureValid = () => {
    setAttempted(true);
    const missing = Object.keys(REQUIRED_FIELDS).filter((key) => errors[key]);
    if (missing.length === 0) return true;
    push(
      'error',
      `Fill in ${missing.length === 1 ? 'the highlighted field' : 'the highlighted fields'} to continue.`
    );
    document.getElementById(`field-${missing[0]}`)?.focus();
    return false;
  };

  const handleDownload = async () => {
    if (busy || !ensureValid()) return;
    const filename = buildFilename(personal, assignment);
    setBusy(true);
    setBusyAction('download');
    try {
      const { downloadCoverPdf } = await import('./utils/pdf.js');
      await downloadCoverPdf(exportRef.current, filename);
      push('success', `Downloaded ${filename}`);
    } catch (error) {
      console.error(error);
      push('error', 'Could not create the PDF. Please try again.');
    } finally {
      setBusy(false);
      setBusyAction(null);
    }
  };

  const handleShare = async () => {
    if (busy || !ensureValid()) return;
    const filename = buildFilename(personal, assignment);
    setBusy(true);
    setBusyAction('share');
    try {
      const { shareCoverPdf } = await import('./utils/pdf.js');
      const result = await shareCoverPdf(exportRef.current, filename);
      if (result === 'shared') {
        push('success', 'PDF shared successfully.');
      } else if (result === 'downloaded') {
        push('success', 'File sharing is unavailable here. The PDF was downloaded instead.');
      }
    } catch (error) {
      console.error(error);
      push('error', 'Could not share the PDF. Please try Download PDF instead.');
    } finally {
      setBusy(false);
      setBusyAction(null);
    }
  };

  const handlePrint = () => {
    if (ensureValid()) window.print();
  };

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-navy-50">
        <Header onDownload={handleDownload} busy={busy} />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div className="min-w-0 space-y-6">
              <StudentInfoForm
                values={personal}
                errors={visibleErrors}
                onChange={handlePersonalChange}
                onBlur={handleBlur}
                onClear={() => setConfirmClear(true)}
              />
              <AssignmentForm
                values={assignment}
                errors={visibleErrors}
                onChange={handleAssignmentChange}
                onBlur={handleBlur}
                onReset={handleResetAssignment}
              />
              <button
                type="button"
                onClick={handleDownload}
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3.5 text-base font-bold text-white shadow-card transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70"
              >
                {busy ? (
                  <Loader2 size={19} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Download size={19} aria-hidden="true" />
                )}
                {busy ? 'Creating PDF...' : 'Download PDF'}
              </button>
              <button
                type="button"
                onClick={handleShare}
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-green-600 bg-white px-5 py-3.5 text-base font-bold text-green-700 shadow-card transition hover:bg-green-50 disabled:cursor-wait disabled:opacity-70"
              >
                {busyAction === 'share' ? (
                  <Loader2 size={19} className="animate-spin" aria-hidden="true" />
                ) : (
                  <MessageCircle size={19} aria-hidden="true" />
                )}
                {busyAction === 'share' ? 'Preparing PDF...' : 'Share PDF on WhatsApp'}
              </button>
            </div>

            <div className="min-w-0 lg:sticky lg:top-6">
              <CoverPreview personal={personal} assignment={assignment} onPrint={handlePrint} />
            </div>
          </div>
        </main>
        <AboutSection />
        <Footer />
      </div>

      {/* Full-size copy used for PDF export and printing. */}
      <div className="print-area" aria-hidden="true">
        <CoverPage ref={exportRef} personal={personal} assignment={assignment} />
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear saved information?"
        message="This removes your name, ID, department and other saved details from this device and resets the form. Assignment details are not affected."
        confirmLabel="Clear information"
        onConfirm={handleClearSaved}
        onCancel={() => setConfirmClear(false)}
      />

      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </>
  );
}
