import Image, { getImageProps } from "next/image";
import { CTAButton } from "@/components/cta-button";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  backgroundImage: string;
  backgroundImageMobile?: string;
  heroTagline?: string;
  organizedBy?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: "home" | "page";
}

function normalizeImagePath(src: string): string {
  if (!src) return "/hero-conference.jpg";
  if (src.startsWith("/") || src.startsWith("http")) return src;
  return `/${src}`;
}

export function HeroSection({
  title,
  subtitle,
  backgroundImage,
  backgroundImageMobile,
  heroTagline = "",
  organizedBy,
  ctaText,
  ctaLink = "#",
  variant,
}: HeroSectionProps) {
  const resolvedVariant =
    variant ?? (ctaText || organizedBy ? "home" : "page");

  if (resolvedVariant === "page") {
    return (
      <section className="relative overflow-hidden bg-ink text-white border-b border-ink">
        <Image
          src="/hero-conference.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.18] select-none pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="academic-grid-pattern absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-[#09121F]/95 via-ink/85 to-[#0B3554]/75 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-16 sm:pb-16">
          <div className="hero-reveal max-w-3xl">
            {title ? (
              <h1 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-semibold leading-[1.15] tracking-[-0.015em] text-white">
                {title}
              </h1>
            ) : null}
            {subtitle ? (
              <p className="mt-3.5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl whitespace-pre-line">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div
          className="relative z-10 h-[2px] w-full bg-linear-to-r from-crimson via-brass-light to-primary"
          aria-hidden="true"
        />
      </section>
    );
  }

  const desktopBg = normalizeImagePath(backgroundImage);
  const mobileBg = normalizeImagePath(backgroundImageMobile ?? backgroundImage);
  const heroAlt =
    "Birla Institute of Technology Mesra main building with ICCoSD-2026, BIT Mesra, and IEEE emblems";

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    alt: heroAlt,
    src: desktopBg,
    width: 1920,
    height: 1080,
    sizes: "100vw",
    quality: 75,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    alt: heroAlt,
    src: mobileBg,
    width: 1080,
    height: 1920,
    sizes: "100vw",
    quality: 75,
  });

  return (
    <section className="relative min-h-[680px] sm:min-h-[740px] lg:min-h-[780px] flex flex-col justify-end overflow-hidden bg-[#152942]">
      <link
        rel="preload"
        as="image"
        imageSrcSet={desktopSrcSet}
        imageSizes="100vw"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        imageSrcSet={mobileSrcSet}
        imageSizes="100vw"
        media="(max-width: 767px)"
        fetchPriority="high"
      />

      {/* Art-directed <picture> ensures mobile downloads only the mobile hero and desktop downloads only desktop. */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={desktopSrcSet}
          sizes="100vw"
        />
        <img
          {...mobileImgProps}
          alt={heroAlt}
          srcSet={mobileSrcSet}
          sizes="100vw"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top select-none pointer-events-none"
        />
      </picture>

      {/* Keep top clear for baked-in institutional emblems; subtle dark-blue lower scrim */}
      <div
        className="absolute inset-0 bg-linear-to-b from-transparent via-[#0A2240]/18 via-[44%] to-[#081A33]/72 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-44 sm:pt-52 lg:pt-60 pb-10 sm:pb-14">
        <div className="hero-reveal rounded-xl border border-[#8AB4E8]/30 bg-[#0B2545]/68 backdrop-blur-[2px] px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_24px_60px_-14px_rgba(6,18,38,0.58)]">
          {heroTagline ? (
            <div className="inline-flex items-center rounded-full border border-brass-light/55 bg-[#081C36]/60 px-4 py-1.5 text-sm sm:text-base font-medium text-[#F5D99B] mb-5">
              {heroTagline}
            </div>
          ) : null}

          {title ? (
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] tracking-[-0.015em] text-white max-w-4xl mx-auto [text-shadow:0_2px_14px_rgba(9,18,31,0.75)]">
              {title}
            </h1>
          ) : null}

          {subtitle ? (
            <p className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-white tabular-nums whitespace-pre-line leading-snug [text-shadow:0_1px_10px_rgba(9,18,31,0.75)]">
              {subtitle}
            </p>
          ) : null}

          <div
            className="mx-auto my-5 h-px w-20 bg-linear-to-r from-transparent via-brass-light/70 to-transparent"
            aria-hidden="true"
          />

          {organizedBy ? (
            <p className="text-sm sm:text-base text-white/95 whitespace-pre-line leading-relaxed max-w-2xl mx-auto mb-7 [text-shadow:0_1px_10px_rgba(9,18,31,0.75)]">
              Organized by {organizedBy}
            </p>
          ) : null}

          {ctaText ? (
            <CTAButton href={ctaLink} variant="hero">
              {ctaText}
            </CTAButton>
          ) : null}
        </div>
      </div>

      <div
        className="relative z-10 h-0.75 w-full bg-linear-to-r from-ink via-brass-light to-crimson"
        aria-hidden="true"
      />
    </section>
  );
}
