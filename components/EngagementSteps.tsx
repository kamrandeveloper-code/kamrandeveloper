const steps = [
  {
    title: "Free fit call",
    detail: "15 minutes to understand the problem, urgency and constraints. No code changes, no obligation.",
  },
  {
    title: "Fixed-price audit",
    detail: "I review the app or system and send a plain-English report: priorities, risks and a scoped plan.",
  },
  {
    title: "Scoped sprint",
    detail: "Agreed scope, milestones and acceptance criteria before work starts. Staging first, then release.",
  },
  {
    title: "Handover & support",
    detail: "Documentation, environment guide and a walkthrough. Optional monthly support afterwards.",
  },
];

/** "How engagements work" strip (audit KD-020), engagement shapes, no prices. */
export default function EngagementSteps({ className = "" }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="engagement-steps-heading">
      <h2 id="engagement-steps-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-2">
        How engagements work
      </h2>
      <p className="text-muted text-sm sm:text-base mb-8 max-w-2xl">
        Every project starts small and evidence-first, so you never commit to a large build before the scope is clear.
      </p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, i) => (
          <li key={step.title} className="relative bg-surface border border-border rounded-xl p-5">
            <span className="w-8 h-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center mb-4">
              {i + 1}
            </span>
            <h3 className="font-semibold text-text text-base mb-1.5">{step.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
