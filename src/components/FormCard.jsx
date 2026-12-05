/** Rounded card with an icon, title and optional badge, used to group form fields. */
export default function FormCard({ icon: Icon, title, description, badge, children }) {
  return (
    <section className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:p-6">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
            <Icon size={18} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-serif text-lg font-semibold leading-tight text-navy-900">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
          </div>
        </div>
        {badge}
      </header>
      {children}
    </section>
  );
}
