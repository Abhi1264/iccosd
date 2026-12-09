import { HeroSection } from "@/components/hero-section";
import { CTAButton } from "@/components/cta-button";
import { InfoBlock } from "@/components/info-block";
import { CopyButton } from "@/components/copy-button";
import { siteConfig } from "@/content/site-config";
import { renderTextWithStrikethroughSegments } from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const proceedingsContent = siteConfig.abstractProceedings;

export const metadata = buildPageMetadata({
  title: proceedingsContent.title,
  description: proceedingsContent.description,
  path: "/abstract-proceedings",
  keywords: [
    "Abstract Proceedings",
    "IEEE Xplore Proceedings",
    "ICCoSD-26 BibTeX Citation",
  ],
});

export default function AbstractProceedings() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    intro,
    proceedingsTitle,
    aboutTitle,
    downloadTitle,
    downloadButtonText,
    downloadHelpText,
    publicationTitle,
    citationTitle,
    aboutProceedings,
    downloadSection,
    publication,
    note,
    citation,
  } = proceedingsContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-4">
              {proceedingsTitle}
            </h2>
            <p className="text-base sm:text-lg text-foreground leading-[1.8] max-w-[68ch]">
              {intro}
            </p>
          </div>

          <InfoBlock title={aboutTitle} type="highlight" headingLevel="h3">
            <p className="whitespace-pre-line">
              {renderTextWithStrikethroughSegments(aboutProceedings)}
            </p>
          </InfoBlock>

          <div className="rounded-lg border border-border bg-surface p-7 sm:p-9 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.06)]">
            <h3 className="font-serif text-2xl font-semibold text-ink mb-3">
              {downloadTitle}
            </h3>
            <p className="text-foreground leading-[1.78] mb-6 whitespace-pre-line max-w-[65ch]">
              {downloadSection}
            </p>
            <div className="space-y-3">
              <CTAButton href="#">{downloadButtonText}</CTAButton>
              <p className="text-sm text-muted-foreground">
                {downloadHelpText}
              </p>
            </div>
          </div>

          <section
            aria-labelledby="publication-details-heading"
            className="rounded-lg border border-border bg-surface p-7 sm:p-9"
          >
            <h3
              id="publication-details-heading"
              className="font-serif text-2xl font-semibold text-ink mb-5"
            >
              {publicationTitle}
            </h3>
            <dl className="divide-y divide-border border-t border-border">
              {publication.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-ink">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm sm:text-[15px] text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <InfoBlock type="notice">
            <p className="whitespace-pre-line">{note}</p>
          </InfoBlock>

          <section
            aria-labelledby="citation-information-heading"
            className="rounded-lg border border-border bg-surface overflow-hidden shadow-[0_2px_12px_-6px_rgba(15,27,45,0.06)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border bg-background/80 px-5 py-3.5 sm:px-6">
              <h3
                id="citation-information-heading"
                className="font-serif text-xl font-semibold text-ink"
              >
                {citationTitle}
              </h3>
              <CopyButton
                value={citation}
                label="Copy BibTeX"
                copiedLabel="Copied"
              />
            </div>
            <div className="bg-ink text-white/90 p-5 sm:p-6 font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre-wrap leading-relaxed">
                <code>{citation}</code>
              </pre>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
