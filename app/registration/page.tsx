import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import { renderTextWithStrikethroughSegments } from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const PROCESS_LINK_CLASS =
  "font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors";

function ProcessText({
  parts,
}: {
  parts: ReadonlyArray<{ text: string; href?: string }>;
}) {
  return parts.map((part, index) => {
    if (!part.href) {
      return (
        <span key={`${part.text}-${index}`}>
          {renderTextWithStrikethroughSegments(part.text)}
        </span>
      );
    }

    if (part.href.startsWith("http")) {
      return (
        <a
          key={`${part.text}-${index}`}
          href={part.href}
          target="_blank"
          rel="noopener noreferrer"
          className={PROCESS_LINK_CLASS}
        >
          {part.text}
        </a>
      );
    }

    return (
      <Link
        key={`${part.text}-${index}`}
        href={part.href}
        className={PROCESS_LINK_CLASS}
      >
        {part.text}
      </Link>
    );
  });
}

const registrationContent = siteConfig.registration;

export const metadata = buildPageMetadata({
  title: registrationContent.title,
  description: registrationContent.description,
  path: "/registration",
  keywords: [
    "ICCoSD Registration",
    "Conference Registration Fees",
    "IEEE Member Registration",
    "SBI Collect ICCSD-26",
  ],
});

export default function Registration() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    noticeTitle,
    noticeBody,
    introHeading,
    introBody,
    processTitle,
    processSteps,
    categoriesTitle,
    registrationInfoTitle,
    registrationContactTitle,
    registrationContactIntro,
    tableHeaders,
    feeRows,
    registrationInfoPoints,
    registrationContactDetails,
  } = registrationContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <InfoBlock title={noticeTitle} type="highlight" headingLevel="h2">
            <p className="whitespace-pre-line">
              {renderTextWithStrikethroughSegments(noticeBody)}
            </p>
          </InfoBlock>

          <section
            aria-labelledby="registration-details-heading"
            className="rounded-lg border border-border bg-surface p-7 sm:p-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.05)]"
          >
            <h2
              id="registration-details-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-5"
            >
              {introHeading}
            </h2>
            <p className="text-base sm:text-[17px] text-foreground leading-[1.8] whitespace-pre-line max-w-[70ch]">
              {renderTextWithStrikethroughSegments(introBody)}
            </p>
          </section>

          <section
            id="registration-process"
            aria-labelledby="registration-process-heading"
            className="scroll-mt-28 rounded-lg border border-border bg-surface p-7 sm:p-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.05)]"
          >
            <h2
              id="registration-process-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-7"
            >
              {processTitle}
            </h2>
            <ol className="space-y-4">
              {processSteps.map((step, idx) => (
                <li
                  key={step.map((part) => part.text).join("")}
                  className="flex items-start gap-4 rounded-md border border-border/75 bg-background/60 p-4 sm:p-5 transition-colors hover:border-border-strong hover:bg-background"
                >
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white tabular-nums mt-0.5"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <div className="text-base text-foreground leading-[1.75] min-w-0">
                    <ProcessText parts={step} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="registration-categories"
            aria-labelledby="registration-categories-heading"
            className="scroll-mt-28"
          >
            <h2
              id="registration-categories-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-6"
            >
              {categoriesTitle}
            </h2>

            <div className="overflow-x-auto rounded-lg border border-border bg-surface shadow-[0_2px_12px_-6px_rgba(15,27,45,0.08)]">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">{categoriesTitle}</caption>
                <thead>
                  <tr className="bg-ink text-white">
                    {tableHeaders.map((header, idx) => (
                      <th
                        key={header}
                        scope="col"
                        className={`px-5 py-4 text-sm font-semibold tracking-[0.01em] border-b border-ink ${
                          idx === 0 ? "text-left" : "text-center"
                        }`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[15px]">
                  {feeRows.map((row, idx) => (
                    <tr
                      key={row.category}
                      className={`transition-colors hover:bg-primary/[0.045] ${
                        idx % 2 === 1 ? "bg-background/70" : "bg-surface"
                      }`}
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-semibold text-ink text-left"
                      >
                        {row.category}
                      </th>
                      {row.fees.map((fee, feeIdx) => (
                        <td
                          key={`${row.category}-${tableHeaders[feeIdx + 1]}`}
                          className="px-5 py-4 text-center text-foreground font-medium tabular-nums"
                        >
                          {fee}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <InfoBlock
            title={registrationInfoTitle}
            type="notice"
            headingLevel="h2"
          >
            <ul className="space-y-2.5 list-disc pl-5 marker:text-primary">
              {registrationInfoPoints.map((point) => (
                <li key={point} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </InfoBlock>

          <section
            aria-labelledby="registration-contact-heading"
            className="rounded-lg border border-border bg-surface p-7 sm:p-9 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.05)]"
          >
            <h2
              id="registration-contact-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-4"
            >
              {registrationContactTitle}
            </h2>
            <p className="text-foreground mb-5">{registrationContactIntro}</p>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border pt-5">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground mb-1">
                  {registrationContactDetails.officerLabel}
                </dt>
                <dd className="text-[15px] font-medium text-ink">
                  {registrationContactDetails.officerName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground mb-1">
                  {registrationContactDetails.emailLabel}
                </dt>
                <dd className="text-[15px]">
                  <a
                    href={`mailto:${registrationContactDetails.email}`}
                    className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors break-all"
                  >
                    {registrationContactDetails.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground mb-1">
                  {registrationContactDetails.phoneLabel}
                </dt>
                <dd className="text-[15px]">
                  <a
                    href={`tel:+${registrationContactDetails.phone.replace(/\D/g, "")}`}
                    className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors tabular-nums"
                  >
                    {registrationContactDetails.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </section>
    </main>
  );
}
