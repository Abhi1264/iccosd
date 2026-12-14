import { HeroSection } from "@/components/hero-section";
import { InfoBlock } from "@/components/info-block";
import { siteConfig } from "@/content/site-config";

const content = siteConfig.acceptedPapers;
const totalPapers = content.tracks.reduce(
  (sum, track) => sum + track.papers.length,
  0,
);

export const metadata = {
  title: content.title,
  description: content.description,
};

export default function AcceptedPapers() {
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
            <InfoBlock title={content.summaryTitle} type="highlight">
              <p className="text-base leading-relaxed">{content.summaryBody}</p>
            </InfoBlock>

            <nav
              aria-label="Technical tracks"
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center rounded-full bg-yellow-500 px-4 py-1.5 text-sm font-bold text-black">
                Total: {totalPapers} Papers
              </span>
              {content.tracks.map((track) => (
                <a
                  key={track.id}
                  href={`#${track.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-800 hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
                >
                  <span>{track.name}</span>
                  <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-900">
                    {track.papers.length}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-14">
            {content.tracks.map((track) => (
              <section
                key={track.id}
                id={track.id}
                className="scroll-mt-28 space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gray-200 pb-3">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary">
                    {track.name}
                  </h2>
                  <span className="text-sm font-semibold text-foreground/70">
                    {track.papers.length} papers
                  </span>
                </div>

                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-yellow-500 text-black">
                        {content.tableHeaders.map((header, idx) => (
                          <th
                            key={header}
                            scope="col"
                            className={`border-b border-gray-300 px-4 py-3 font-bold ${
                              idx < 2
                                ? "text-center whitespace-nowrap"
                                : "text-left"
                            }`}
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {track.papers.map((paper) => (
                        <tr
                          key={`${track.id}-${paper.paperId}-${paper.serialNumber}`}
                          className="border-t border-gray-300 odd:bg-yellow-100/70 even:bg-white align-top"
                        >
                          <td className="px-4 py-3 text-center font-medium text-gray-700 whitespace-nowrap">
                            {paper.serialNumber}
                          </td>
                          <td className="px-4 py-3 text-center font-semibold text-gray-900 whitespace-nowrap">
                            {paper.paperId}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-900 leading-snug min-w-[260px]">
                            {paper.title}
                          </td>
                          <td className="px-4 py-3 text-gray-700 min-w-[200px]">
                            <ul className="space-y-1">
                              {paper.authors.map((author, idx) => (
                                <li key={`${paper.paperId}-author-${idx}`}>
                                  {author}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="px-4 py-3 min-w-[220px]">
                            <ul className="space-y-1">
                              {paper.emails.map((email, idx) => (
                                <li key={`${paper.paperId}-email-${idx}`}>
                                  <a
                                    href={`mailto:${email}`}
                                    className="text-gray-800 underline underline-offset-2 hover:text-yellow-700 break-all"
                                  >
                                    {email}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile cards */}
                <div className="md:hidden space-y-4">
                  {track.papers.map((paper) => (
                    <article
                      key={`${track.id}-card-${paper.paperId}-${paper.serialNumber}`}
                      className="rounded-lg border border-gray-300 border-l-4 border-l-yellow-500 bg-white p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="text-gray-600">
                          S. No. {paper.serialNumber}
                        </span>
                        <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-yellow-900">
                          Paper ID: {paper.paperId}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-gray-900 leading-snug">
                        {paper.title}
                      </h3>

                      <div className="space-y-1 text-sm">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Authors
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                          {paper.authors.join(", ")}
                        </p>
                      </div>

                      <div className="space-y-1 text-sm">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Email ID
                        </p>
                        <ul className="space-y-1">
                          {paper.emails.map((email, idx) => (
                            <li key={`${paper.paperId}-mobile-email-${idx}`}>
                              <a
                                href={`mailto:${email}`}
                                className="text-gray-800 underline underline-offset-2 hover:text-yellow-700 break-all"
                              >
                                {email}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
