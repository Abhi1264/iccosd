import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import { renderTextWithStrikethroughSegments } from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const technicalContent = siteConfig.technicalCommittee;

export const metadata = buildPageMetadata({
  title: technicalContent.title,
  description: technicalContent.description,
  path: "/committee/technical",
  keywords: [
    "Technical Program Committee",
    "TPC Reviewers",
    "ICCoSD-26 Technical Committee",
  ],
});

export default function TechnicalCommittee() {
  const { heroTitle, heroSubtitle, heroImage, intro, members, note } =
    technicalContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <p className="text-base sm:text-lg text-foreground leading-[1.8] max-w-[68ch]">
            {intro}
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {members.map((member) => (
              <li
                key={member}
                className="directory-item ledger-row rounded-lg border border-border bg-surface px-5 py-4 transition-[border-color,background-color] hover:border-border-strong"
              >
                <p className="text-[15px] font-medium text-ink leading-relaxed">
                  {member}
                </p>
              </li>
            ))}
          </ul>

          <InfoBlock type="notice">
            <p>{renderTextWithStrikethroughSegments(note)}</p>
          </InfoBlock>
        </div>
      </section>
    </main>
  );
}
