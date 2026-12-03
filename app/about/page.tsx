import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { developer } from "@/data/developer";
import { experiences } from "@/data/experience";
import { getProjects } from "@/lib/api";
import ContactCTAButton from "@/components/ContactCTAButton";
import FaqAccordion from "@/components/FaqAccordion";
import EngagementSteps from "@/components/EngagementSteps";
import WorkingAbroadCard from "@/components/WorkingAbroadCard";
import { groupIcons } from "@/components/ServiceCard";
import { iconFor } from "@/components/ui/card-icons";
import { NotchCard, NotchCardArrow, NotchCardHeader } from "@/components/ui/NotchCard";
import { SERVICE_GROUPS } from "@/lib/service-groups";
import { personSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { baseMetadata, BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = baseMetadata({
  title: "About Kamran",
  description:
    "Kamran is a full-stack software developer in Pakistan who rescues AI-built apps, modernizes legacy systems and builds custom business software for clients worldwide.",
  alternates: buildAlternates("/about"),
  openGraph: {
    title: "About Kamran | Kamran Developer",
    description: "Rescue. Modernize. Build. Custom business software, management systems and integrations, working directly with one engineer.",
    url: `${BASE_URL}/about`,
  },
});

const STARTED_YEAR = 2020;

const industries = [
  { name: "Healthcare", detail: "Clinic, hospital and patient management systems" },
  { name: "Dental", detail: "Appointment scheduling, billing and treatment records" },
  { name: "Pharmacy", detail: "Inventory, prescription and dispensing management" },
  { name: "Education", detail: "School management, attendance and fee collection" },
  { name: "Retail", detail: "POS systems, inventory tracking and multi-location management" },
  { name: "E-Commerce", detail: "Multi-vendor marketplaces and online store platforms" },
];

const stack = [
  { category: "Backend", items: ["ASP.NET Core", "C#", ".NET MVC", "Web API", "Entity Framework Core"] },
  { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { category: "Databases", items: ["SQL Server", "PostgreSQL", "MySQL"] },
  { category: "Tools & practices", items: ["Git", "REST APIs", "JWT auth", "Visual Studio", "VS Code"] },
];

const aboutMeFaqs = [
  {
    question: "Where are you based?",
    answer: "I'm based in Pakistan (PKT, UTC+5) and work remotely with clients worldwide. My hours overlap fully with the Gulf, with UK mornings to afternoon and with US East Coast early mornings, and I schedule calls around your day.",
  },
  {
    question: "Are you a freelancer or an agency?",
    answer: "I'm a solo developer. You work directly with me from the first call to final delivery, no account managers and no hand-offs to junior developers.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. All communication, proposals and documentation are in English, and I work with businesses in the US, UK, Canada, Australia and the Gulf.",
  },
  {
    question: "What industries do you know well?",
    answer: "Healthcare, dental, pharmacy, education, retail and e-commerce, sectors where off-the-shelf tools consistently fall short and custom software makes a real operational difference.",
  },
  {
    question: "Are you available right now?",
    answer: "Check the availability badge at the top of this page. When I'm fully booked I say so honestly, so you can plan accordingly.",
  },
];

const aboutWorkFaqs = [
  {
    question: "What kind of projects do you take on?",
    answer: "Rescuing AI-built or unfinished apps, modernizing legacy systems and data, and building custom business software: management systems, POS, e-commerce, dashboards and API integrations.",
  },
  {
    question: "How long does a typical project take?",
    answer: "A focused management system or small web app takes 4–6 weeks. A multi-module platform with complex workflows runs 2–4 months. Every proposal includes a clear timeline before work begins.",
  },
  {
    question: "What does your process look like?",
    answer: "Fit call → fixed-price audit or written proposal (scope, timeline, price) → development in milestones on a staging site → testing → handover. You see progress throughout, not just at the end.",
  },
  {
    question: "Do you build mobile apps?",
    answer: "I build web-based software that works well on all screen sizes, including mobile browsers. I don't build native iOS or Android apps. If that's your need I'll tell you upfront.",
  },
  {
    question: "What happens after the project is delivered?",
    answer: "You receive the full source code, deployment and a handover session, plus a short support window for bug fixes. Ongoing maintenance or new features can be arranged separately.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer: "Yes. I review, extend or refactor existing projects, including ones built with AI tools, and I'm upfront if the existing code needs fixing before new work can be added cleanly.",
  },
];

const socialIcons: Record<string, { label: string; path: string }> = {
  linkedin: { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  github: { label: "GitHub", path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
  twitter: { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  facebook: { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
};

const arrow = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-2">{eyebrow}</p>
      <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-2">{title}</h2>
      {intro && <p className="text-muted text-sm sm:text-base leading-relaxed">{intro}</p>}
    </div>
  );
}

export default async function AboutPage() {
  const projects = await getProjects();
  const years = new Date().getFullYear() - STARTED_YEAR;
  const industryCount = new Set(projects.map((p) => p.industry.trim().toLowerCase()).filter(Boolean)).size;

  const facts = [
    { value: `${years}+`, label: "Years building business software" },
    { value: `${projects.length}`, label: "Projects shipped" },
    { value: `${Math.max(industryCount, industries.length)}`, label: "Industries served" },
    { value: "1:1", label: "You work directly with me" },
  ];

  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "About", url: `${BASE_URL}/about` },
  ]);
  const faqs = faqSchema([...aboutMeFaqs, ...aboutWorkFaqs]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqs) }} />

      <main className="min-h-screen bg-bg pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Hero ── */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center mb-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">About · Rescue. Modernize. Build.</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight mb-5">
                Hi, I&apos;m Kamran. I build software{" "}
                <span className="text-accent">businesses rely on</span>
              </h1>
              <p className="text-muted text-base sm:text-lg leading-relaxed mb-4">
                I&apos;m a full-stack software developer based in Pakistan. I help founders and businesses rescue
                AI-built or unfinished apps, modernize outdated systems and build custom software around how they
                actually work.
              </p>
              <p className="text-muted leading-relaxed mb-7">{developer.bio}</p>

              {developer.available && (
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-7 bg-surface border border-green-500/30 rounded-full">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
                  </span>
                  <span className="text-green-700 text-sm font-medium">Available for new projects</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <ContactCTAButton className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-[var(--color-accent-hover)] text-white font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-accent/20">
                  Discuss your project {arrow}
                </ContactCTAButton>
                <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-accent text-muted hover:text-accent rounded-xl transition-colors text-sm font-medium">
                  See my work
                </Link>
              </div>

              <ul className="flex flex-wrap items-center gap-2" aria-label="Profiles">
                {Object.entries(developer.social).map(([key, url]) => {
                  const icon = socialIcons[key];
                  if (!icon || !url) return null;
                  return (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        aria-label={`Kamran on ${icon.label}`}
                        className="w-11 h-11 rounded-xl bg-surface border border-border text-muted hover:text-accent hover:border-accent/40 flex items-center justify-center transition-colors"
                      >
                        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-3 rounded-xl bg-gradient-to-br from-accent/20 via-accent/5 to-teal/20 blur-2xl" aria-hidden="true" />
              <div className="relative aspect-[3/2] rounded-xl overflow-hidden ring-1 ring-border shadow-2xl shadow-accent/10 bg-surface-2">
                <Image src="/profile.webp" alt="Kamran, custom software developer" fill priority className="object-cover object-[72%_30%]" sizes="(max-width: 1024px) 92vw, 576px" />
              </div>
              <div className="absolute -bottom-6 left-4 sm:left-6 bg-surface/95 backdrop-blur border border-border rounded-xl px-4 py-3 shadow-lg">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent">Based in Pakistan</p>
                <p className="text-sm text-text font-medium">PKT (UTC+5) · Remote worldwide</p>
              </div>
            </div>
          </section>

          {/* ── Facts ── */}
          <section aria-label="Key facts" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-20">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-surface border border-border rounded-xl px-5 py-5 shadow-sm">
                <p className="font-display font-bold text-3xl text-text">{fact.value}</p>
                <p className="text-muted text-sm leading-snug mt-1">{fact.label}</p>
              </div>
            ))}
          </section>

          {/* ── What I do ── */}
          <section className="mb-20">
            <SectionHeading eyebrow="What I do" title="Three ways I help" intro="Every engagement starts small and evidence-first, so you never commit to a large build before the scope is clear." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICE_GROUPS.map((group) => (
                <NotchCard key={group.key} icon={groupIcons[group.key]}>
                  <NotchCardHeader title={group.label} eyebrow={group.heading} href={`/services#${group.key}`} />
                  <p className="text-muted text-sm leading-relaxed mb-5 flex-1">{group.intro}</p>
                  <NotchCardArrow label="See services" />
                </NotchCard>
              ))}
            </div>
          </section>

          {/* ── Industries ── */}
          <section className="mb-20">
            <SectionHeading eyebrow="Industries" title="Where I do most of my work" intro="Sectors where standard tools fall short and purpose-built software gives a clear operational advantage." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry) => (
                <NotchCard key={industry.name} icon={iconFor(industry.name, industry.detail)}>
                  <NotchCardHeader title={industry.name} />
                  <p className="text-muted text-sm leading-relaxed">{industry.detail}</p>
                </NotchCard>
              ))}
            </div>
          </section>

          {/* ── Experience timeline ── */}
          {experiences.length > 0 && (
            <section className="mb-20">
              <SectionHeading eyebrow="Experience" title="Timeline" />
              <ol className="relative border-l-2 border-border ml-3 space-y-10">
                {experiences.map((exp) => (
                  <li key={exp.id} className="relative pl-8">
                    <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#6D72F6] to-[#4338CA] ring-4 ring-bg shadow-md shadow-accent/30" aria-hidden="true" />
                    <span className="inline-block text-xs font-semibold text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1 mb-3">{exp.period}</span>
                    <h3 className="font-display font-bold text-text text-xl">{exp.role}</h3>
                    <p className="text-muted text-sm font-medium mb-3">{exp.company}</p>
                    <p className="text-muted leading-relaxed mb-4 max-w-3xl">{exp.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-text/80 bg-surface border border-border rounded-xl px-4 py-3">
                          <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-surface border border-border text-muted">{tech}</span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* ── Tech stack ── */}
          <section className="mb-20">
            <SectionHeading eyebrow="Tech stack" title="Tools I work with" intro="ASP.NET Core and SQL Server on the back end, Next.js and React on the front end, across the full stack." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stack.map((group) => (
                <div key={group.category} className="bg-surface border border-border rounded-xl p-5 shadow-sm">
                  <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent mb-3">{group.category}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-bg border border-border text-text/80">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── How I work ── */}
          <EngagementSteps className="mb-12" />
          <div className="mb-20">
            <WorkingAbroadCard />
          </div>

          {/* ── FAQ ── */}
          <section className="mb-20">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display font-semibold text-text mb-4">About me</h3>
                <FaqAccordion items={aboutMeFaqs} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-text mb-4">About my work</h3>
                <FaqAccordion items={aboutWorkFaqs} />
              </div>
            </div>
          </section>

          {/* ── CTA ── */}
          <section className="bg-accent rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,255,255,0.10),transparent)]" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">Have a project in mind?</h2>
              <p className="text-white/80 mb-8 max-w-md mx-auto">
                Tell me what&apos;s broken, outdated or missing. I&apos;ll tell you honestly what makes sense to build.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ContactCTAButton className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-white/90 text-accent font-semibold rounded-xl transition-colors shadow-lg shadow-black/10">
                  Get in touch {arrow}
                </ContactCTAButton>
                <Link href="/case-studies" className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white rounded-xl transition-colors text-sm font-medium">
                  Read case studies
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
