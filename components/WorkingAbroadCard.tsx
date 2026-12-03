const items = [
  { label: "Time zone", value: "Pakistan (PKT, UTC+5): full-day overlap with the Gulf, UK mornings to afternoon, US East early mornings." },
  { label: "Communication", value: "Email, WhatsApp or scheduled video calls. Written updates at every milestone." },
  { label: "Contracts", value: "Written scope, milestones and acceptance criteria. NDA available on request." },
  { label: "Code ownership", value: "You own the source code and documentation once the project is paid in full." },
  { label: "Access & security", value: "Least-privilege access only. Never send passwords over chat." },
];

/** "How I work with clients abroad" (audit KD-037). Compact = sidebar variant. */
export default function WorkingAbroadCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`bg-surface border border-border rounded-xl ${compact ? "p-6" : "p-6 sm:p-8"}`}>
      <h2 className={`font-display font-bold text-text ${compact ? "text-base mb-4" : "text-xl sm:text-2xl mb-2"}`}>
        Working with clients abroad
      </h2>
      {!compact && (
        <p className="text-muted text-sm mb-6">
          I work remotely with businesses in the US, UK, Canada, Australia and the Gulf.
        </p>
      )}
      <dl className={compact ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"}>
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-xs text-muted uppercase tracking-wider mb-1">{item.label}</dt>
            <dd className="text-text text-sm leading-relaxed">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
