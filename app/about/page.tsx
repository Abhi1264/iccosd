import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { MarkdownContent } from "@/components/markdown-content";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const aboutContent = siteConfig.about;

export const metadata = buildPageMetadata({
  title: aboutContent.title,
  description: aboutContent.description,
  path: "/about",
  keywords: ["BIT Mesra", "5G Use Cases Lab", "Space Engineering", "About ICCoSD"],
});

export default function About() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    aboutBitMesraTitle,
    aboutBitMesraImageCaption,
    aboutBitMesraBody,
    aboutConferenceTitle,
    aboutConferenceBody,
  } = aboutContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section
        aria-labelledby="about-bit-mesra-heading"
        className="bg-surface border-b border-border py-14 md:py-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2
            id="about-bit-mesra-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-8"
          >
            {aboutBitMesraTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <figure className="md:col-span-5">
              <div className="overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-[0_10px_28px_-14px_rgba(15,27,45,0.2)]">
                <Image
                  src="/hero-conference.jpg"
                  alt={aboutBitMesraImageCaption}
                  width={480}
                  height={360}
                  className="w-full h-auto object-cover rounded-md"
                  sizes="(max-width: 768px) 100vw, 420px"
                  draggable={false}
                />
              </div>
              <figcaption className="text-center text-sm text-muted-foreground mt-3 italic">
                {aboutBitMesraImageCaption}
              </figcaption>
            </figure>

            <div className="md:col-span-7">
              <MarkdownContent content={aboutBitMesraBody} />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-iccosd-heading"
        className="bg-background py-14 md:py-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-lg border border-border bg-surface p-7 sm:p-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.06)]">
            <h2
              id="about-iccosd-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-6"
            >
              {aboutConferenceTitle}
            </h2>
            <MarkdownContent
              content={aboutConferenceBody}
              className="max-w-[70ch]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
