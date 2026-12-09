import { Mail, Phone, MapPin } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { MarkdownContent } from "@/components/markdown-content";
import { CopyButton } from "@/components/copy-button";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/seo";

const contactContent = siteConfig.contact;
const NON_DIGITS_REGEX = /\D/g;

export const metadata = buildPageMetadata({
  title: contactContent.title,
  description: contactContent.description,
  path: "/contact",
  keywords: [
    "Contact ICCoSD-26",
    "BIT Mesra ECE Contact",
    "Conference Organizing Contacts",
  ],
});

function toTelHref(phone: string): string | null {
  const digits = phone.replace(NON_DIGITS_REGEX, "");
  return digits.length >= 7 ? `tel:+${digits}` : null;
}

export default function Contact() {
  const {
    heroTitle,
    heroSubtitle,
    heroImage,
    contactInfoTitle,
    generalInquiriesTitle,
    keyContactsTitle,
    addressLabel,
    emailLabel,
    phoneLabel,
    mainEmail,
    mainPhone,
    organizingContacts,
    secretaries,
    department,
    quickContacts,
    content,
  } = contactContent;

  const mainPhoneHref = toTelHref(mainPhone);

  return (
    <main>
      <HeroSection
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={heroImage}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-8">
              {contactInfoTitle}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 rounded-lg border border-border bg-surface p-6 sm:p-7 shadow-[0_2px_10px_-6px_rgba(15,27,45,0.06)]">
                <h3 className="font-serif text-xl font-semibold text-ink mb-6 pb-3 border-b border-border">
                  {generalInquiriesTitle}
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-3.5">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary mt-0.5">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink mb-1">
                        {addressLabel}
                      </p>
                      <address className="not-italic text-sm text-foreground leading-relaxed">
                        {department?.name}
                        <br />
                        {department?.institution}
                        <br />
                        {department?.city}, {department?.state}-
                        {department?.pincode}, {department?.country}
                      </address>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary mt-0.5">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink mb-1">
                        {emailLabel}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${mainEmail}`}
                          className="text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors break-all"
                        >
                          {mainEmail}
                        </a>
                        <CopyButton
                          value={mainEmail}
                          label="Copy email address"
                          copiedLabel="Email address copied"
                          iconOnly
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3.5">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary mt-0.5">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink mb-1">
                        {phoneLabel}
                      </p>
                      {mainPhoneHref ? (
                        <a
                          href={mainPhoneHref}
                          className="text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors tabular-nums"
                        >
                          {mainPhone}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground tabular-nums">
                          {mainPhone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-lg border border-border bg-surface overflow-hidden shadow-[0_2px_10px_-6px_rgba(15,27,45,0.06)]">
                <div className="px-6 py-5 sm:px-7 border-b border-border bg-background/60">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {keyContactsTitle}
                  </h3>
                </div>
                <div className="divide-y divide-border">
                  {organizingContacts.map((c) => {
                    const telHref = toTelHref(c.phone);
                    return (
                      <div
                        key={`${c.role}-${c.name}`}
                        className="ledger-row px-6 py-4 sm:px-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 hover:bg-background/80"
                      >
                        <p className="text-xs font-semibold text-crimson">
                          {c.role}
                        </p>
                        <p className="text-sm sm:text-[15px] text-ink">
                          {c.name}:{" "}
                          {telHref ? (
                            <a
                              href={telHref}
                              className="font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors tabular-nums"
                            >
                              {c.phone}
                            </a>
                          ) : (
                            c.phone
                          )}
                        </p>
                      </div>
                    );
                  })}

                  {secretaries.map((s) => {
                    const telHref = toTelHref(s.phone);
                    return (
                      <div
                        key={s.name}
                        className="ledger-row px-6 py-4 sm:px-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 hover:bg-background/80"
                      >
                        <p className="text-xs font-semibold text-primary">
                          {s.title}
                        </p>
                        <p className="text-sm sm:text-[15px] text-ink">
                          {s.name}:{" "}
                          {telHref ? (
                            <a
                              href={telHref}
                              className="font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:text-crimson hover:decoration-crimson transition-colors tabular-nums"
                            >
                              {s.phone}
                            </a>
                          ) : (
                            s.phone
                          )}
                        </p>
                      </div>
                    );
                  })}

                  {quickContacts.map((q) => (
                    <div
                      key={q.category}
                      className="ledger-row px-6 py-4 sm:px-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 hover:bg-background/80"
                    >
                      <p className="text-xs font-semibold text-muted-foreground">
                        {q.category}
                      </p>
                      <p className="text-sm sm:text-[15px] text-ink">
                        {q.person}:{" "}
                        <span className="text-muted-foreground">{q.phone}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section
            aria-labelledby="department-contact-heading"
            className="rounded-lg border border-border border-l-[3px] border-l-crimson bg-surface p-7 sm:p-10 shadow-[0_2px_12px_-6px_rgba(15,27,45,0.05)]"
          >
            <h2
              id="department-contact-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-6"
            >
              {department?.name}
            </h2>
            <MarkdownContent content={content} className="max-w-[70ch]" />
          </section>
        </div>
      </section>
    </main>
  );
}
