import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { FormattedDate } from "@/lib/formatted-date";
import { IntentLink } from "@/components/intent-link";

const SECTION_DESKTOP_PLACEMENTS = [
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-5 lg:row-start-1",
] as const;

export function Footer() {
  const footerData = siteConfig.footer;

  return (
    <footer className="relative bg-ink text-white border-t border-ink">
      <div
        className="h-0.75 w-full bg-linear-to-r from-crimson via-brass-light to-primary"
        aria-hidden="true"
      />

      <div className="academic-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 sm:gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-20">
            <div className="col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-1">
              <h2
                className="font-serif text-2xl font-semibold mb-2.5 text-white"
                translate="no"
              >
                {footerData.siteName}
              </h2>
              <p className="text-sm text-white/85 mb-4 leading-relaxed max-w-md">
                {footerData.siteTagline}
              </p>
              <address className="not-italic text-xs text-white/65 leading-relaxed max-w-md">
                {footerData.address}
              </address>
            </div>

            {footerData.footerSections.map((section, idx) => (
              <nav
                key={section.title}
                aria-label={`${section.title} links`}
                className={SECTION_DESKTOP_PLACEMENTS[idx] ?? ""}
              >
                <h3 className="font-serif text-base font-semibold mb-3.5 text-brass-light">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <IntentLink
                        href={link.href}
                        className="academic-link inline-block text-sm text-white/75 hover:text-white transition-colors"
                      >
                        {link.label}
                      </IntentLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <nav
              aria-label="Quick links"
              className="lg:col-start-4 lg:col-span-2 lg:row-start-2"
            >
              <h3 className="font-serif text-base font-semibold mb-3.5 text-brass-light">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {footerData.quickLinks.slice(0, 5).map((link) => (
                  <li key={link.href}>
                    <IntentLink
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-white transition-colors"
                    >
                      <span className="academic-link">{link.title}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-brass-light opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </IntentLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-2">
              <h3 className="font-serif text-base font-semibold mb-3.5 text-brass-light">
                Important Dates
              </h3>
              <ul className="space-y-3">
                {footerData.importantDates.map((date) => (
                  <li
                    key={date.label}
                    className="flex flex-col gap-0.5 text-xs border-l-2 border-white/15 pl-3"
                  >
                    <div className="text-white/65">
                      {"href" in date && date.href ? (
                        <IntentLink
                          href={date.href}
                          className="text-white/80 underline decoration-white/30 underline-offset-2 hover:text-brass-light hover:decoration-brass-light transition-colors"
                        >
                          {date.label}
                        </IntentLink>
                      ) : (
                        date.label
                      )}
                    </div>
                    <FormattedDate
                      text={date.value}
                      className="text-white/95 font-medium text-sm"
                      strikeClassName="line-through decoration-brass-light/85 decoration-[1.5px] opacity-60 font-normal"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-2">
              <h3 className="font-serif text-base font-semibold mb-3.5 text-brass-light">
                Contact Us
              </h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="h-4 w-4 text-brass-light mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${footerData.email}`}
                    className="academic-link text-white/80 hover:text-white transition-colors wrap-break-word min-w-0"
                  >
                    {footerData.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="h-4 w-4 text-brass-light mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:+${footerData.phone.replace(/\D/g, "")}`}
                    className="academic-link text-white/80 hover:text-white transition-colors tabular-nums"
                  >
                    {footerData.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#09121F] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <p className="text-xs sm:text-sm text-white/65 text-center leading-relaxed">
            {footerData.copyright} | {footerData.departmentName}
          </p>
        </div>
      </div>
    </footer>
  );
}
