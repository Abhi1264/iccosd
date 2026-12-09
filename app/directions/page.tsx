import { MapPin, Plane, Train, Car } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";
import { renderTextWithStrikethroughSegments } from "@/lib/formatted-date";
import { buildPageMetadata } from "@/lib/seo";

const directionsContent = siteConfig.directions;

export const metadata = buildPageMetadata({
  title: directionsContent.title,
  description: directionsContent.description,
  path: "/directions",
  keywords: [
    "How to Reach BIT Mesra",
    "Ranchi Airport to BIT Mesra",
    "Ranchi Railway Station to BIT Mesra",
    "ICCoSD-26 Venue Directions",
  ],
});

export default function Directions() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    intro,
    transportTitles,
    locationTitle,
    distanceTitle,
    accommodationTitle,
    byAir,
    byTrain,
    byRoad,
    localTransport,
    location,
    distances,
    accommodation,
  } = directionsContent;

  const transportCards = [
    {
      title: transportTitles.byAir,
      body: renderTextWithStrikethroughSegments(byAir),
      Icon: Plane,
      accent: "border-t-crimson",
    },
    {
      title: transportTitles.byTrain,
      body: renderTextWithStrikethroughSegments(byTrain),
      Icon: Train,
      accent: "border-t-primary",
    },
    {
      title: transportTitles.byRoad,
      body: byRoad,
      Icon: Car,
      accent: "border-t-crimson",
    },
    {
      title: transportTitles.localTransport,
      body: localTransport,
      Icon: MapPin,
      accent: "border-t-primary",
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
          <p className="text-base sm:text-lg text-foreground leading-[1.8] max-w-[68ch]">
            {intro}
          </p>

          <div className="rounded-lg border border-border bg-surface p-2 shadow-[0_10px_28px_-14px_rgba(15,27,45,0.18)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d8860.198380764401!2d85.43843282694293!3d23.415091825241728!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4fb53f0c27be7%3A0x66180c1cf3c5e704!2sBirla%20Institute%20of%20Technology%20-%20Mesra!5e0!3m2!1sen!2sin!4v1773163182875!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BIT Mesra - Map Location"
              className="w-full h-[380px] sm:h-[440px] rounded-md min-w-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {transportCards.map(({ title, body, Icon, accent }) => (
              <article
                key={title}
                className={`rounded-lg border border-border border-t-2 ${accent} bg-surface p-6 sm:p-7 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-[0_12px_26px_-14px_rgba(15,27,45,0.14)]`}
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-primary shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                    {title}
                  </h2>
                </div>
                <p className="text-[15px] sm:text-base text-foreground leading-[1.78] whitespace-pre-line">
                  {body}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <InfoBlock
                title={locationTitle}
                type="highlight"
                headingLevel="h2"
              >
                <p className="whitespace-pre-line leading-[1.8]">
                  {renderTextWithStrikethroughSegments(location)}
                </p>
              </InfoBlock>
            </div>

            <section
              aria-labelledby="distance-major-cities-heading"
              className="lg:col-span-7 rounded-lg border border-border bg-surface p-6 sm:p-7"
            >
              <h2
                id="distance-major-cities-heading"
                className="font-serif text-xl sm:text-2xl font-semibold text-ink mb-5"
              >
                {distanceTitle}
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {distances.map((item) => (
                  <div
                    key={item.city}
                    className="flex items-center justify-between rounded-md border border-border bg-background/70 px-4 py-3 transition-colors hover:border-border-strong hover:bg-background"
                  >
                    <dt className="font-semibold text-ink text-[15px]">
                      {item.city}
                    </dt>
                    <dd className="text-sm font-medium text-primary tabular-nums font-mono">
                      {item.distance}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <InfoBlock
            title={accommodationTitle}
            type="notice"
            headingLevel="h2"
          >
            <p className="whitespace-pre-line leading-[1.8] max-w-[70ch]">
              {accommodation}
            </p>
          </InfoBlock>
        </div>
      </section>
    </main>
  );
}
