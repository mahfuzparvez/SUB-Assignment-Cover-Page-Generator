export default function AboutSection() {
  return (
    <section className="no-print mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-navy-900">
          SUB Assignment Cover Page Generator - Free Online Tool for Southern University Bangladesh
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Create clean, properly formatted assignment cover pages online for Southern University Bangladesh (SUB) in minutes. Simply enter your student name, ID, batch, course details, and teacher information, inspect the live A4 preview, and download a print-ready A4 PDF or print directly-with no handwriting and no login required.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          সাউদার্ন ইউনিভার্সিটি বাংলাদেশ (SUB)-এর শিক্ষার্থীদের জন্য সহজে ও দ্রুত অ্যাসাইনমেন্ট কভার পেজ তৈরি করার ফ্রি অনলাইন টুল। আপনার নাম, আইডি, ব্যাচ, কোর্স ও শিক্ষকের তথ্য লিখে লাইভ প্রিভিউ দেখুন এবং মুহূর্তেই A4 সাইজের PDF ডাউনলোড অথবা প্রিন্ট করুন-কোনো লগইন বা হাতের লেখার ঝামেলা ছাড়াই।
        </p>

        <h3 className="mt-6 font-serif text-lg font-semibold text-navy-900">How to use</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
          <li>Fill in your student details once. They are saved on your device.</li>
          <li>Enter the assignment, course and teacher information.</li>
          <li>Check the live preview, then download, print, or share the PDF.</li>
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
          <div>
            <dt className="font-semibold text-navy-900">Can I share the PDF on WhatsApp?</dt>
            <dd>
              On supported mobile browsers, click Share PDF on WhatsApp, choose WhatsApp,
              and select the contact. A browser cannot automatically send a file to a
              specific person.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}