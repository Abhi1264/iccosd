import Image from "next/image";
import { Download, ExternalLink } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { CTAButton } from "@/components/cta-button";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import { renderTextWithStrikethroughSegments } from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const content = siteConfig.submission;
const cfp = siteConfig.callForPapers;

export const metadata = buildPageMetadata({
  title: content.title,
  description: content.description,
  path: "/camera-ready-submission",
  keywords: [
    "Camera Ready Submission",
    "IEEE Paper Template",
    "Microsoft CMT",
    "IEEE Plagiarism Policy",
    "LaTeX Template",
  ],
});

const textLinkClass =
  "text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors";

export default function Submission() {
  return (
    <main>
      <HeroSection
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
        backgroundImage={content.heroImage}
        backgroundImageMobile={content.heroImageUrlMobile}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoBlock title={content.paperSizeTitle} headingLevel="h2">
              <p>{renderTextWithStrikethroughSegments(content.paperSize)}</p>
            </InfoBlock>

            <InfoBlock title={content.templateTitle} headingLevel="h2">
              <p>{content.templateBody}</p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {content.templates.map((template) => {
                  const isExternal = template.href.startsWith("http");
                  return (
                    <a
                      key={template.href}
                      href={template.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3.5 py-2 text-sm font-medium text-ink transition-[border-color,background-color,color] duration-150 hover:border-primary hover:bg-primary/[0.05] hover:text-primary"
                    >
                      {isExternal ? (
                        <ExternalLink
                          className="h-3.5 w-3.5 text-primary shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Download
                          className="h-3.5 w-3.5 text-crimson shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{template.label}</span>
                    </a>
                  );
                })}
              </div>
            </InfoBlock>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-between gap-6">
              <InfoBlock
                title={content.stepsTitle}
                headingLevel="h2"
                className="flex-1"
              >
                <p>{content.step}</p>
                <p>{content.cmtLead}</p>
                <p>
                  {content.cmtHelp}{" "}
                  <a
                    href={`mailto:${siteConfig.footer.email}`}
                    className={textLinkClass}
                  >
                    {siteConfig.footer.email}
                  </a>
                </p>
              </InfoBlock>

              <div>
                <CTAButton href={cfp.registrationLink} newTab>
                  {content.cmtButton}
                </CTAButton>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="h-full rounded-lg border border-border bg-surface p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_-6px_rgba(15,27,45,0.08)]">
                <h2 className="font-serif text-xl font-semibold text-ink mb-4">
                  {content.qrTitle}
                </h2>
                <div className="rounded-md border border-border bg-white p-2.5 shadow-2xs">
                  <Image
                    src={cfp.registrationQrCode}
                    alt="CMT submission QR code"
                    width={144}
                    height={144}
                    className="w-36 h-36"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  {content.qrCaption}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-6 sm:p-7">
            <p className="text-[15px] sm:text-base text-foreground leading-[1.8] max-w-[72ch]">
              {siteConfig.cmtAcknowledgement.body}
            </p>
          </div>

          <InfoBlock
            title={content.policyTitle}
            type="notice"
            headingLevel="h2"
          >
            <p>{content.policyBody}</p>
          </InfoBlock>

          <InfoBlock
            title={content.plagiarismTitle}
            type="highlight"
            headingLevel="h2"
          >
            <p>{content.plagiarismBody}</p>
            <p>{renderTextWithStrikethroughSegments(content.plagiarismCheck)}</p>
          </InfoBlock>
        </div>
      </section>
    </main>
  );
}
