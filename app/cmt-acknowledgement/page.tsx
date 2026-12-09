import { HeroSection } from "@/components/hero-section";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const cmtContent = siteConfig.cmtAcknowledgement;

export const metadata = buildPageMetadata({
  title: cmtContent.title,
  description: cmtContent.description,
  path: "/cmt-acknowledgement",
  keywords: [
    "Microsoft CMT",
    "Conference Management Toolkit",
    "Peer Review Acknowledgement",
  ],
});

export default function CMTAcknowledgement() {
  const { heroTitle, heroSubtitle, heroImage, heroImageUrlMobile, body } =
    cmtContent;

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
        backgroundImageMobile={heroImageUrlMobile}
      />

      <section className="bg-background py-14 md:py-22">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-lg border border-border border-l-[3px] border-l-primary bg-surface p-7 sm:p-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.06)]">
            <p className="text-base sm:text-lg text-foreground leading-[1.85]">
              {body}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
