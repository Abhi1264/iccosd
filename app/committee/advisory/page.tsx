import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import {
  linkifyUrls,
  renderTextWithStrikethroughSegments,
} from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const advisoryContent = siteConfig.advisoryCommittee;

export const metadata = buildPageMetadata({
  title: advisoryContent.title,
  description: advisoryContent.description,
  path: "/committee/advisory",
  keywords: [
    "Advisory Committee",
    "International Advisory Committee",
    "National Advisory Committee",
    "ICCoSD-26",
  ],
});

export default function AdvisoryCommittee() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    intro,
    internationalTitle,
    nationalTitle,
    international,
    national,
    note,
  } = advisoryContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <p className="text-base sm:text-lg text-foreground leading-[1.8] max-w-[68ch]">
            {intro}
          </p>

          <section aria-labelledby="international-advisory-heading">
            <div className="flex items-center gap-4 mb-5">
              <h2
                id="international-advisory-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-ink shrink-0"
              >
                {internationalTitle}
              </h2>
              <div className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            <ul className="rounded-lg border border-border bg-surface overflow-hidden divide-y divide-border shadow-[0_2px_10px_-6px_rgba(15,27,45,0.06)]">
              {international.map((member) => (
                <li
                  key={member}
                  className="directory-item ledger-row px-5 py-4 sm:px-7 sm:py-5 hover:bg-background/90"
                >
                  <p className="text-[15px] sm:text-base text-ink leading-relaxed">
                    {linkifyUrls(member)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="national-advisory-heading">
            <div className="flex items-center gap-4 mb-5">
              <h2
                id="national-advisory-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-ink shrink-0"
              >
                {nationalTitle}
              </h2>
              <div className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            <ul className="rounded-lg border border-border bg-surface overflow-hidden divide-y divide-border shadow-[0_2px_10px_-6px_rgba(15,27,45,0.06)]">
              {national.map((member) => (
                <li
                  key={member}
                  className="directory-item ledger-row px-5 py-4 sm:px-7 sm:py-5 hover:bg-background/90"
                >
                  <p className="text-[15px] sm:text-base text-ink leading-relaxed">
                    {linkifyUrls(member)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <InfoBlock type="notice">
            <p>{renderTextWithStrikethroughSegments(note)}</p>
          </InfoBlock>
        </div>
      </section>
    </main>
  );
}
