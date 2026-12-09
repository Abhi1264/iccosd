import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const keynoteContent = siteConfig.keynoteSpeakers;

export const metadata = buildPageMetadata({
  title: keynoteContent.title,
  description: keynoteContent.description,
  path: "/keynote-speakers",
  keywords: [
    "Keynote Speakers",
    "Invited Speakers",
    "IEEE Plenary Speakers",
    ...keynoteContent.featuredSpeakers.map((s) => s.name),
  ],
});

export default function KeynoteSpeakers() {
  const { heroTitle, heroSubtitle, heroImage, featuredSpeakers } =
    keynoteContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section
        aria-labelledby="keynote-speakers-heading"
        className="bg-background py-16 md:py-22"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2
              id="keynote-speakers-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight"
            >
              Keynote &amp; Invited Speakers
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Distinguished experts from leading institutions worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {featuredSpeakers.map((speaker) => (
              <article
                key={speaker.name}
                className="group flex flex-col items-center text-center rounded-lg border border-border bg-surface p-6 sm:p-7 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_14px_30px_-16px_rgba(15,27,45,0.16)]"
              >
                <div className="relative h-32 w-32 sm:h-36 sm:w-36 mb-5 rounded-full overflow-hidden ring-2 ring-border-strong ring-offset-4 ring-offset-surface bg-surface-subtle transition-[box-shadow,transform] duration-200 group-hover:ring-crimson/70">
                  <Image
                    src={speaker.imageUrl}
                    alt={speaker.name}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 128px, 144px"
                  />
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                  {speaker.name}
                </h3>
                <p className="text-sm text-foreground mt-2 leading-relaxed">
                  {speaker.position}
                </p>
                <p className="text-xs font-medium text-primary mt-2 pt-2 border-t border-border/70 w-full leading-relaxed">
                  {speaker.affiliation}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
