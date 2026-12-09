import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const volunteersContent = siteConfig.studentVolunteers;

export const metadata = buildPageMetadata({
  title: volunteersContent.title,
  description: volunteersContent.description,
  path: "/student-volunteers",
  keywords: ["Student Volunteers", "BIT Mesra Students", "ICCoSD-26 Volunteers"],
});

export default function StudentVolunteers() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    intro,
    volunteers,
    contributions,
  } = volunteersContent;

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

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {volunteers.map((volunteer) => (
              <li
                key={volunteer}
                className="ledger-row rounded-lg border border-border bg-surface px-5 py-4 transition-[border-color,background-color] hover:border-border-strong"
              >
                <p className="font-serif text-lg font-semibold text-ink">
                  {volunteer}
                </p>
              </li>
            ))}
          </ul>

          <InfoBlock
            title="Volunteer Contributions"
            type="notice"
            headingLevel="h2"
          >
            <p className="whitespace-pre-line leading-[1.8]">{contributions}</p>
          </InfoBlock>
        </div>
      </section>
    </main>
  );
}
