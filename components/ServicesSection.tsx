import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
// import Image from "next/image"; // only used by the commented video banner
import { getServices } from "@/lib/api";
import { ServiceCard, ServiceLinkCard } from "@/components/ServiceCard";
import ContactCTAButton from "@/components/ContactCTAButton";
import { groupLabel, groupOf, splitPrimaryServices } from "@/lib/service-groups";

export default async function ServicesSection() {
  const services = await getServices();
  const { primary, others } = splitPrimaryServices(services);
  const showGroupLabels = new Set(primary.map(groupOf)).size > 1;
  return (
    <section className="pb-12 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video banner disabled (re-enable by uncommenting)
        <div className="relative w-full mb-24 overflow-hidden rounded-2xl min-h-[320px] sm:min-h-[420px] lg:min-h-[500px]">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/Custom%20Software%20Need.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
           <noscript>
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background: "linear-gradient(135deg, #070A19 0%, #1a1f3a 50%, #070A19 100%)",
              }}
            >
             <Image
                src="/kamran-custom-software-developer.png"
                alt="Custom software development services"
                fill
                className="object-cover opacity-30"
              />
            </div>
          </noscript>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(7,10,25,0.72) 0%, rgba(7,10,25,0.50) 48%, rgba(7,10,25,0.10) 100%)",
            }}
          />
          <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 sm:p-12">
            <h2
              className="font-display font-bold text-white"
              style={{ maxWidth: "650px", fontSize: "clamp(2.5rem, 4vw, 4.5rem)", lineHeight: 1.05 }}
            >
              Software that fits how your <span className="text-accent">business actually runs</span>
            </h2>
            <p className="hidden sm:flex self-end text-right max-w-xs sm:max-w-sm text-white/85 text-sm sm:text-base leading-relaxed bg-black/10 backdrop-blur-sm rounded-xl px-4 py-3">
              Most businesses reach a point where spreadsheets and off-the-shelf tools stop working.
              I build custom software tailored to your exact operations.
            </p>
          </div>
        </div>
        */}

        {/* Three primary offers (audit KD-041): first service of each group. */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-2">Rescue. Modernize. Build.</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">How I can help</h2>
          </div>
          <Link
            href="/services"
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-[var(--color-accent-hover)] text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-accent/20"
          >
            See all services
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
        <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {primary.map((service) => (
            <div key={service.slug} className="flex flex-col">
              {showGroupLabels && (
                <span className="text-[11px] font-bold tracking-widest uppercase text-muted mb-2 pl-1">{groupLabel(service)}</span>
              )}
              <div className="flex-1 flex flex-col [&>div]:flex-1">
                <ServiceCard service={service} />
              </div>
            </div>
          ))}
        </Reveal>

        {others.length > 0 && (
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-text mb-4">Also available</h3>
            <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {others.map((service) => (
                <ServiceLinkCard key={service.slug} service={service} />
              ))}
            </Reveal>
          </div>
        )}

        <div className="mt-10">
          <span className="text-muted text-sm">
            Not sure what you need?{" "}
            <ContactCTAButton className="text-accent hover:underline font-medium">
              Describe the problem
            </ContactCTAButton>
            {" "}- I&apos;ll tell you what makes sense.
          </span>
        </div>
      </div>
    </section>
  );
}







