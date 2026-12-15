import { Fragment } from "react";
import { ExternalLink, Video } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";

const content = siteConfig.programmeSchedule;

export const metadata = {
  title: content.title,
  description: content.description,
};

function JoinLinkButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-yellow-500 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
    >
      <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
    </a>
  );
}

function EventList({
  events,
}: {
  events: ReadonlyArray<{
    time: string;
    event: string;
    meetingUrl: string | null;
  }>;
}) {
  return (
    <>
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-300">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-yellow-500 text-black">
              <th
                scope="col"
                className="w-44 border-b border-gray-300 px-4 py-3 text-left font-bold whitespace-nowrap"
              >
                Time
              </th>
              <th
                scope="col"
                className="border-b border-gray-300 px-4 py-3 text-left font-bold"
              >
                Programme / Event
              </th>
            </tr>
          </thead>
          <tbody>
            {events.map((item, idx) => (
              <tr
                key={`${item.time}-${idx}`}
                className="border-t border-gray-300 odd:bg-yellow-100/70 even:bg-white align-top"
              >
                <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap tabular-nums">
                  {item.time}
                </td>
                <td className="px-4 py-3 text-gray-800 leading-relaxed">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span className="max-w-3xl">{item.event}</span>
                    {item.meetingUrl && (
                      <JoinLinkButton href={item.meetingUrl} label="Join Zoom" />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        {events.map((item, idx) => (
          <article
            key={`${item.time}-mobile-${idx}`}
            className="rounded-lg border border-gray-300 border-l-4 border-l-yellow-500 bg-white p-4 space-y-2.5"
          >
            <span className="inline-block rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-900 tabular-nums">
              {item.time}
            </span>
            <p className="text-sm text-gray-800 leading-relaxed">{item.event}</p>
            {item.meetingUrl && (
              <div className="pt-0.5">
                <JoinLinkButton
                  href={item.meetingUrl}
                  label="Join Zoom Meeting"
                />
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export default function ProgrammeSchedule() {
  return (
    <main>
      <HeroSection
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
        backgroundImage={content.heroImage}
        backgroundImageMobile={content.heroImageUrlMobile}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-6">
            <InfoBlock title={content.overviewTitle} type="highlight">
              <p className="text-base leading-relaxed">{content.overviewBody}</p>
            </InfoBlock>

            <nav
              aria-label="Programme schedule sections"
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center rounded-full bg-yellow-500 px-4 py-1.5 text-sm font-bold text-black">
                17–18 December 2026
              </span>
              {content.days.map((day) => (
                <Fragment key={day.id}>
                  <a
                    href={`#${day.id}`}
                    className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-800 hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
                  >
                    {day.shortLabel}
                  </a>
                  <a
                    href={`#${day.parallelSessionsId}`}
                    className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-800 hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
                  >
                    {day.shortLabel} Parallel Sessions
                  </a>
                </Fragment>
              ))}
              <a
                href="#valedictory-function"
                className="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-800 hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
              >
                Valedictory Function
              </a>
            </nav>
          </div>

          <div className="space-y-16">
            {content.days.map((day) => (
              <section
                key={day.id}
                id={day.id}
                className="scroll-mt-28 space-y-8"
              >
                <div className="border-b-2 border-yellow-500 pb-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {day.title}
                  </h2>
                </div>

                <EventList events={day.mainEvents} />

                <div
                  id={day.parallelSessionsId}
                  className="scroll-mt-28 space-y-4"
                >
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {day.parallelSessionsTitle}
                  </h3>

                  {/* Desktop parallel sessions matrix */}
                  <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-300">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-yellow-500 text-black">
                          <th
                            scope="col"
                            className="w-32 border-b border-r border-gray-300 px-4 py-3 text-center font-bold whitespace-nowrap"
                          >
                            Time
                          </th>
                          {day.venues.map((venue, venueIdx) => (
                            <th
                              key={`${day.id}-${venue}`}
                              scope="col"
                              className={`border-b border-gray-300 px-4 py-3 text-left font-bold ${
                                venueIdx < day.venues.length - 1
                                  ? "border-r"
                                  : ""
                              }`}
                            >
                              {venue}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {day.parallelBlocks.map((block, blockIdx) => (
                          <Fragment key={`${day.id}-block-${blockIdx}`}>
                            {block.breakBefore && (
                              <tr className="border-t border-gray-300 bg-yellow-200 text-black">
                                <td
                                  colSpan={day.venues.length + 1}
                                  className="px-4 py-2.5 text-center font-bold"
                                >
                                  {block.breakBefore}
                                </td>
                              </tr>
                            )}
                            <tr className="border-t border-gray-300 bg-yellow-100 align-top">
                              <td className="border-r border-gray-300 px-4 py-3 text-center text-xs font-semibold text-gray-700">
                                Track &amp; Link
                              </td>
                              {block.sessions.map((session, sIdx) => (
                                <td
                                  key={`${day.id}-block-${blockIdx}-session-${sIdx}`}
                                  className={`px-4 py-3 ${
                                    sIdx < block.sessions.length - 1
                                      ? "border-r border-gray-300"
                                      : ""
                                  }`}
                                >
                                  <p className="font-bold text-gray-900">
                                    {session.track}
                                  </p>
                                  <div className="mt-2">
                                    <JoinLinkButton
                                      href={session.meetUrl}
                                      label="Join Meet"
                                    />
                                  </div>
                                </td>
                              ))}
                            </tr>
                            {block.slots.map((slot, slotIdx) => (
                              <tr
                                key={`${day.id}-block-${blockIdx}-slot-${slotIdx}`}
                                className="border-t border-gray-300 odd:bg-white even:bg-yellow-50/60"
                              >
                                <td className="border-r border-gray-300 px-4 py-2.5 text-center font-semibold text-gray-900 whitespace-nowrap tabular-nums">
                                  {slot.time}
                                </td>
                                {slot.papers.map((paper, pIdx) => (
                                  <td
                                    key={`${day.id}-block-${blockIdx}-slot-${slotIdx}-p-${pIdx}`}
                                    className={`px-4 py-2.5 font-medium text-gray-800 whitespace-nowrap tabular-nums ${
                                      pIdx < slot.papers.length - 1
                                        ? "border-r border-gray-300"
                                        : ""
                                    }`}
                                  >
                                    {paper || "—"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile venue-grouped cards */}
                  <div className="md:hidden space-y-6">
                    {day.parallelBlocks.map((block, blockIdx) => (
                      <div
                        key={`${day.id}-mobile-block-${blockIdx}`}
                        className="space-y-4"
                      >
                        {block.breakBefore && (
                          <div className="rounded-lg bg-yellow-200 px-4 py-2.5 text-center text-sm font-bold text-black">
                            {block.breakBefore}
                          </div>
                        )}
                        {block.sessions.map((session, roomIdx) => (
                          <article
                            key={`${day.id}-mobile-block-${blockIdx}-room-${roomIdx}`}
                            className="rounded-lg border border-gray-300 border-l-4 border-l-yellow-500 bg-white overflow-hidden"
                          >
                            <div className="bg-yellow-100/80 px-4 py-3 border-b border-gray-200 space-y-2">
                              <div>
                                <p className="text-xs font-semibold text-yellow-900">
                                  {day.venues[roomIdx]}
                                </p>
                                <h4 className="text-base font-bold text-gray-900">
                                  {session.track}
                                </h4>
                              </div>
                              <div>
                                <JoinLinkButton
                                  href={session.meetUrl}
                                  label="Join Meet"
                                />
                              </div>
                            </div>
                            <ul className="divide-y divide-gray-200">
                              {block.slots.map((slot, slotIdx) => {
                                const paper = slot.papers[roomIdx];
                                if (!paper) return null;
                                return (
                                  <li
                                    key={`${day.id}-mobile-block-${blockIdx}-room-${roomIdx}-slot-${slotIdx}`}
                                    className="flex items-center justify-between px-4 py-2.5 text-sm tabular-nums"
                                  >
                                    <span className="font-semibold text-gray-700">
                                      {slot.time}
                                    </span>
                                    <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-900">
                                      {paper}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </article>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  id={day.closingSectionId}
                  className="scroll-mt-28 space-y-4"
                >
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {day.closingSectionTitle}
                  </h3>
                  <EventList events={day.closingEvents} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
