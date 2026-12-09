import Link from "next/link";
import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { CTAButton } from "@/components/cta-button";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import {
  DatesLedger,
  linkifyUrls,
  renderTextWithStrikethroughSegments,
} from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const cfpContent = siteConfig.callForPapers;
const BULLET_LINE_REGEX = /^(\s*)-\s+(.*)$/;

export const metadata = buildPageMetadata({
  title: cfpContent.title,
  description: cfpContent.description,
  path: "/call-for-papers",
  keywords: [
    "Call for Papers",
    "IEEE Xplore",
    "VLSI & Embedded Systems",
    "Signal & Image Processing",
    "Next Generation Communication Systems",
    "MEMS Sensors",
  ],
});

function renderBulletList(content: string, className = "") {
  const structuredItems = content
    .split("\n")
    .flatMap((line) => {
      const match = line.match(BULLET_LINE_REGEX);
      return match
        ? [{ level: Math.floor(match[1].length / 2), text: match[2] }]
        : [];
    });

  return (
    <ul
      className={`list-disc pl-5 space-y-2.5 text-foreground marker:text-crimson/70 ${className}`.trim()}
    >
      {structuredItems.map((item) => (
        <li
          key={`${item.level}-${item.text}`}
          className={`leading-[1.72] ${item.level > 0 ? "ml-5 list-[circle]" : ""}`}
        >
          {linkifyUrls(item.text)}
        </li>
      ))}
    </ul>
  );
}

export default function CallForPapers() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    noticeTitle,
    noticeBody,
    submissionGuidelinesTitle,
    generalGuidelinesTitle,
    acceptedPapersTitle,
    researchTopicsTitle,
    importantDatesTitle,
    contactButtonText,
    generalGuidelines,
    acceptedPapers,
    topics,
    dates,
    ctaText,
  } = cfpContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-between gap-6">
              <InfoBlock
                title={noticeTitle}
                type="highlight"
                headingLevel="h2"
                className="flex-1"
              >
                <p>{renderTextWithStrikethroughSegments(noticeBody)}</p>
              </InfoBlock>

              <div>
                <CTAButton
                  href={cfpContent.registrationLink}
                  newTab
                  className="w-full sm:w-auto text-left sm:text-center"
                >
                  Click this link to Submit Camera Ready Paper on CMT (follow the
                  instructions given below)
                </CTAButton>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="h-full rounded-lg border border-border bg-surface p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_-6px_rgba(15,27,45,0.08)]">
                <h2 className="font-serif text-lg font-semibold text-ink mb-4">
                  QR Code to Submit Your Paper
                </h2>
                <div className="rounded-md border border-border bg-white p-2.5 shadow-2xs">
                  <Image
                    src={cfpContent.registrationQrCode}
                    alt="Submission QR Code"
                    width={144}
                    height={144}
                    className="w-36 h-36"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  Scan to submit your paper
                </p>
              </div>
            </div>
          </div>

          <section
            aria-labelledby="submission-guidelines-heading"
            className="rounded-lg border border-border bg-surface p-7 sm:p-10 space-y-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.05)]"
          >
            <h2
              id="submission-guidelines-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink"
            >
              {submissionGuidelinesTitle}
            </h2>

            <div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-4">
                {generalGuidelinesTitle}
              </h3>
              {renderBulletList(generalGuidelines, "max-w-[70ch]")}
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl font-semibold text-ink mb-4">
                {acceptedPapersTitle}
              </h3>
              <p className="whitespace-pre-line text-foreground leading-[1.8] max-w-[70ch]">
                {acceptedPapers}{" "}
                <Link
                  href="/registration#registration-process"
                  className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors"
                >
                  Follow the registration process
                </Link>
                .
              </p>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="font-serif text-xl font-semibold text-ink mb-6">
                {researchTopicsTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topics.map((topic) => (
                  <div
                    key={topic.title}
                    className="rounded-lg border border-border border-t-2 border-t-primary bg-background/70 p-6 transition-colors duration-200 hover:bg-surface hover:border-border-strong"
                  >
                    <h4 className="font-serif text-lg font-semibold text-ink mb-3.5 flex items-start gap-2">
                      <span
                        className="text-crimson shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        ▸
                      </span>
                      <span>{topic.title}</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-foreground pl-5 list-disc marker:text-brass">
                      {topic.items.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="cfp-important-dates-heading">
            <h2
              id="cfp-important-dates-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-6"
            >
              {importantDatesTitle}
            </h2>

            <DatesLedger dates={dates} />
          </section>

          <section className="rounded-lg border border-border bg-surface p-7 sm:p-9 text-center">
            <p className="text-foreground leading-relaxed max-w-2xl mx-auto mb-6 whitespace-pre-line">
              {ctaText}
            </p>
            <CTAButton href="/contact" variant="secondary">
              {contactButtonText}
            </CTAButton>
          </section>
        </div>
      </section>
    </main>
  );
}
