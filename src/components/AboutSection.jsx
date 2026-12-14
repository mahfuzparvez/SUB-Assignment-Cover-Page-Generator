export default function AboutSection() {
  return (
    <section className="no-print mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-navy-900">
          Southern University Bangladesh assignment cover page generator
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          SUB Assignment Cover Page Generator is a free tool for Southern University Bangladesh
          (SUB) students. Make your Southern University assignment cover page or SUB cover page
          online: type your name, ID, batch, course and teacher details, check the live preview,
          then download an A4 PDF or print it. No handwriting, no login.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          সাউদার্ন ইউনিভার্সিটি বাংলাদেশ (SUB) এর শিক্ষার্থীদের জন্য ফ্রি অ্যাসাইনমেন্ট কভার পেজ
          মেকার। সাউদার্ন ইউনিভার্সিটি কভার পেজ অনলাইনে তৈরি করে PDF ডাউনলোড করুন।
        </p>

        <h3 className="mt-6 font-serif text-lg font-semibold text-navy-900">How to use</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
          <li>Fill in your student details once. They are saved on your device.</li>
          <li>Enter the assignment, course and teacher information.</li>
          <li>Check the live preview, then click Download PDF or Print.</li>
        </ol>

        <h3 className="mt-6 font-serif text-lg font-semibold text-navy-900">Questions</h3>
        <dl className="mt-2 space-y-3 text-sm text-slate-600">
          <div>
            <dt className="font-semibold text-navy-900">Is it free?</dt>
            <dd>Yes. There is no login, sign-up or payment.</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy-900">Where is my information stored?</dt>
            <dd>Only in your own browser. Nothing is sent to a server.</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy-900">Can I use it on my phone?</dt>
            <dd>Yes. It works on mobile, tablet and desktop.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}