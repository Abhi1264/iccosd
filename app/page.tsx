import Image from "next/image";
import { FileText, ClipboardList, Users } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { CTAButton } from "@/components/cta-button";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site-config";
import { DatesLedger } from "@/lib/formatted-date";
import { buildPageMetadata, getConferenceEventJsonLd } from "@/lib/seo";

const CTA_ICONS = {
  FileText,
  ClipboardList,
  Users,
} as const;

const homeContent = siteConfig.home;

export const metadata = buildPageMetadata({
  title: homeContent.title,
  description: homeContent.description,
  path: "/",
  keywords: [
    "VLSI",
    "Signal Processing",
    "5G Communication",
    "MEMS Sensors",
    "Smart Devices Conference 2026",
  ],
});

export default function Home() {
  const {
    title,
    heroTagline,
    heroTitle,
    heroDate,
    organizedBy,
    heroCTA,
    heroCTALink,
    heroImageUrl,
    heroImageUrlMobile,
    highlights,
    aboutTitle,
    aboutLead,
    aboutBody,
    themeSectionTitle,
    themeHeadline,
    themeDescription,
    homeDates,
    homeCtas,
    homeOrganizers,
  } = homeContent;

  return (
    <main>
      <JsonLd data={getConferenceEventJsonLd()} />

      <HeroSection
        variant="home"
        heroTagline={heroTagline}
        title={title}
        subtitle={`${heroTitle} | ${heroDate}`}
        organizedBy={organizedBy}
        backgroundImage={heroImageUrl}
        backgroundImageMobile={heroImageUrlMobile}
        ctaText={heroCTA}
        ctaLink={heroCTALink}
      />

      <section
        aria-labelledby="why-attend-heading"
        className="bg-surface border-b border-border py-16 md:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            id="why-attend-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight text-center mb-12"
          >
            Why Attend {heroTitle}?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border border-y border-border">
            {highlights.slice(0, 3).map((item) => (
              <div
                key={item.label}
                className="px-6 py-8 md:px-8 md:py-10 text-center transition-colors duration-200 hover:bg-background/80"
              >
                <div className="font-serif text-4xl sm:text-5xl font-semibold text-crimson tabular-nums tracking-tight mb-2.5">
                  {item.stat}
                </div>
                <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                  {item.label}
                </h3>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-conference-heading"
        className="bg-background border-b border-border py-16 md:py-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,440px)] gap-10 lg:gap-14 items-start">
            <div className="min-w-0">
              <h2
                id="about-conference-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight mb-6"
              >
                {aboutTitle}
              </h2>
              <p className="text-base sm:text-[17px] text-foreground leading-[1.8] mb-5 max-w-[62ch]">
                {aboutLead}
              </p>
              <p className="text-base sm:text-[17px] text-foreground leading-[1.8] mb-8 max-w-[62ch]">
                {aboutBody}
              </p>
              <CTAButton href="/about" variant="secondary">
                Learn More About ICCoSD
              </CTAButton>
            </div>

            <figure className="min-w-0 space-y-3">
              <div className="overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.22)]">
                <Image
                  src="/hero-conference.jpg"
                  alt="Birla Institute of Technology, Mesra, Ranchi main academic building"
                  width={640}
                  height={480}
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="w-full h-auto rounded-md object-cover"
                  draggable={false}
                />
              </div>
              <figcaption className="text-sm text-muted-foreground italic pl-1">
                Venue: Birla Institute of Technology, Mesra, Ranchi
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="conference-theme-heading"
        className="relative overflow-hidden bg-ink text-white py-16 md:py-24"
      >
        <div
          className="academic-grid-pattern absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-xs p-7 sm:p-11">
            <div className="inline-flex items-center rounded-full border border-brass-light/45 bg-brass-light/12 px-4 py-1.5 text-sm font-medium text-[#F5D99B] mb-6">
              <h2
                id="conference-theme-heading"
                className="font-sans text-sm font-semibold text-[#F5D99B]"
              >
                {themeSectionTitle}
              </h2>
            </div>

            <div className="border-l-2 border-brass-light/75 pl-5 sm:pl-7">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug mb-4">
                {themeHeadline}
              </p>
              <p className="text-base sm:text-[17px] text-white/80 leading-[1.8] max-w-[65ch]">
                {themeDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="important-dates-heading"
        className="bg-surface border-b border-border py-16 md:py-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2
            id="important-dates-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight text-center mb-12"
          >
            Important Dates
          </h2>

          <DatesLedger
            dates={homeDates}
            dateClassName="text-base sm:text-[17px]"
          />
        </div>
      </section>

      <section
        aria-label="Conference actions"
        className="bg-background border-b border-border py-16 md:py-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {homeCtas.map((item, idx) => {
              const Icon =
                item.icon && item.icon in CTA_ICONS
                  ? CTA_ICONS[item.icon as keyof typeof CTA_ICONS]
                  : null;
              return (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-lg border border-border bg-surface p-7 sm:p-8 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_30px_-16px_rgba(15,27,45,0.16)]"
                >
                  <div>
                    {Icon ? (
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-primary/20 bg-primary/[0.06] text-primary mb-5">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </div>
                    ) : null}
                    <h3 className="font-serif text-2xl font-semibold text-ink mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed mb-7">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <CTAButton
                      href={item.link}
                      variant={idx === 1 ? "primary" : "secondary"}
                      className="w-full sm:w-auto"
                    >
                      {item.cta}
                    </CTAButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="organized-by-heading"
        className="bg-surface py-16 md:py-22"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2
            id="organized-by-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight text-center mb-12"
          >
            Organized By
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {homeOrganizers.map((org, idx) => (
              <div
                key={org.name}
                className="flex flex-col items-center justify-center text-center rounded-lg border border-border bg-surface p-8 transition-colors duration-200 hover:border-border-strong"
              >
                <div className="flex h-32 items-center justify-center mb-5">
                  <Image
                    src={org.imageUrl}
                    alt={org.name}
                    width={160}
                    height={128}
                    className="max-h-28 w-auto object-contain"
                    draggable={false}
                  />
                </div>
                <p className="font-serif text-lg font-semibold text-ink leading-snug">
                  {org.name}
                </p>
                <p className="text-sm text-muted-foreground mt-1.5">
                  {org.tagline}
                </p>
                {idx === 0 ? <span className="sr-only">Organizer</span> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
