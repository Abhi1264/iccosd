import { HeroSection } from "@/components/hero-section";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const organizingContent = siteConfig.organizingCommittee;

export const metadata = buildPageMetadata({
  title: organizingContent.title,
  description: organizingContent.description,
  path: "/committee/organizing",
  keywords: [
    "Organizing Committee",
    "BIT Mesra ECE",
    "ICCoSD-26 Chairs",
    "Conference Convenor",
  ],
});

export default function OrganizingCommittee() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    committee,
    publicity,
    accommodation,
    registration,
    sectionTitles,
  } = organizingContent;

  const extraSections = [
    { id: "publicity", title: sectionTitles.publicity, members: publicity },
    {
      id: "accommodation",
      title: sectionTitles.accommodation,
      members: accommodation,
    },
    {
      id: "registration",
      title: sectionTitles.registration,
      members: registration,
    },
  ];

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          {Object.entries(committee).map(([section, members]) => (
            <section key={section} aria-labelledby={`committee-${section}`}>
              <div className="flex items-center gap-4 mb-5">
                <h2
                  id={`committee-${section}`}
                  className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-ink capitalize shrink-0"
                >
                  {section.replace(/([A-Z])/g, " $1").trim()}
                </h2>
                <div className="h-px flex-1 bg-border" aria-hidden="true" />
              </div>

              <div className="rounded-lg border border-border bg-surface overflow-hidden divide-y divide-border shadow-[0_2px_10px_-6px_rgba(15,27,45,0.06)]">
                {members.map((member) => (
                  <div
                    key={`${member.title}-${member.name}`}
                    className="ledger-row px-5 py-4 sm:px-7 sm:py-5 hover:bg-background/90"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-6">
                      <div>
                        <p className="text-xs font-semibold text-crimson tracking-wide">
                          {member.title}
                        </p>
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink mt-0.5">
                          {member.name}
                        </h3>
                      </div>
                      <p className="text-sm text-muted-foreground sm:text-right">
                        {member.position}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {extraSections.map((group) =>
            group.members.length > 0 ? (
              <section key={group.id} aria-labelledby={`committee-${group.id}`}>
                <div className="flex items-center gap-4 mb-5">
                  <h2
                    id={`committee-${group.id}`}
                    className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-ink shrink-0"
                  >
                    {group.title}
                  </h2>
                  <div className="h-px flex-1 bg-border" aria-hidden="true" />
                </div>
                <div className="rounded-lg border border-border bg-surface overflow-hidden divide-y divide-border">
                  {group.members.map((member) => (
                    <div
                      key={`${member.name}-${member.position}`}
                      className="ledger-row px-5 py-4 sm:px-7 hover:bg-background/90"
                    >
                      <h3 className="font-serif text-lg font-semibold text-ink">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {member.position}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null,
          )}
        </div>
      </section>
    </main>
  );
}
