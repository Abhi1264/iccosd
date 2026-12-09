import { siteConfig } from "@/content/site-config";
import type { SearchIndexEntry } from "./search-utils";

const SEARCH_PAGES: Array<{ href: string; label: string; text: string }> = [
  {
    href: "/",
    label: "Home",
    text: [
      siteConfig.home.title,
      siteConfig.home.description,
      siteConfig.home.aboutLead,
      siteConfig.home.aboutBody,
      siteConfig.home.themeDescription,
      siteConfig.home.highlights
        .map((h) => `${h.stat} ${h.label} ${h.description}`)
        .join(" "),
      siteConfig.home.homeDates.map((d) => `${d.label} ${d.date}`).join(" "),
      siteConfig.home.homeCtas
        .map((c) => `${c.title} ${c.description} ${c.cta}`)
        .join(" "),
    ].join("\n"),
  },
  {
    href: "/about",
    label: "About",
    text: [siteConfig.about.title, siteConfig.about.description].join("\n"),
  },
  {
    href: "/call-for-papers",
    label: "Call for Papers",
    text: [
      siteConfig.callForPapers.description,
      siteConfig.callForPapers.noticeBody,
      siteConfig.callForPapers.generalGuidelines,
      siteConfig.callForPapers.acceptedPapers,
      siteConfig.callForPapers.authorGuidelines,
      siteConfig.callForPapers.ctaText,
      siteConfig.callForPapers.topics
        .map((t) => `${t.title} ${t.items.join(" ")}`)
        .join(" "),
      siteConfig.callForPapers.dates
        .map((d) => `${d.label} ${d.date}`)
        .join(" "),
    ].join("\n"),
  },
  {
    href: "/committee/organizing",
    label: "Organizing Committee",
    text: [
      siteConfig.organizingCommittee.description,
      Object.values(siteConfig.organizingCommittee.committee)
        .flat()
        .map((m) => `${m.title} ${m.name} ${m.position}`)
        .join(" "),
      siteConfig.organizingCommittee.publicity
        .map((m) => `${m.name} ${m.position}`)
        .join(" "),
      siteConfig.organizingCommittee.accommodation
        .map((m) => `${m.name} ${m.position}`)
        .join(" "),
      siteConfig.organizingCommittee.registration
        .map((m) => `${m.name} ${m.position}`)
        .join(" "),
    ].join("\n"),
  },
  {
    href: "/committee/technical",
    label: "Technical Program Committee",
    text: [
      siteConfig.technicalCommittee.description,
      siteConfig.technicalCommittee.intro,
      siteConfig.technicalCommittee.members.join(" "),
      siteConfig.technicalCommittee.note,
    ].join("\n"),
  },
  {
    href: "/committee/advisory",
    label: "Advisory Committee",
    text: [
      siteConfig.advisoryCommittee.description,
      siteConfig.advisoryCommittee.intro,
      siteConfig.advisoryCommittee.international.join(" "),
      siteConfig.advisoryCommittee.national.join(" "),
      siteConfig.advisoryCommittee.note,
    ].join("\n"),
  },
  {
    href: "/abstract-proceedings",
    label: "Abstract Proceedings",
    text: [
      siteConfig.abstractProceedings.description,
      siteConfig.abstractProceedings.intro,
      siteConfig.abstractProceedings.aboutProceedings,
      siteConfig.abstractProceedings.downloadSection,
      siteConfig.abstractProceedings.publication
        .map((p) => `${p.label} ${p.value}`)
        .join(" "),
      siteConfig.abstractProceedings.note,
      siteConfig.abstractProceedings.citation,
    ].join("\n"),
  },
  {
    href: "/cmt-acknowledgement",
    label: "CMT Acknowledgement",
    text: [
      siteConfig.cmtAcknowledgement.description,
      siteConfig.cmtAcknowledgement.body,
    ].join("\n"),
  },
  {
    href: "/student-volunteers",
    label: "Student Volunteers",
    text: [
      siteConfig.studentVolunteers.description,
      siteConfig.studentVolunteers.intro,
      siteConfig.studentVolunteers.volunteers.join(" "),
      siteConfig.studentVolunteers.contributions,
    ].join("\n"),
  },
  {
    href: "/directions",
    label: "Directions",
    text: [
      siteConfig.directions.description,
      siteConfig.directions.intro,
      siteConfig.directions.byAir,
      siteConfig.directions.byTrain,
      siteConfig.directions.byRoad,
      siteConfig.directions.localTransport,
      siteConfig.directions.location,
      siteConfig.directions.distances
        .map((d) => `${d.city} ${d.distance}`)
        .join(" "),
      siteConfig.directions.accommodation,
    ].join("\n"),
  },
  {
    href: "/contact",
    label: "Contact",
    text: [
      siteConfig.contact.description,
      siteConfig.contact.mainEmail,
      siteConfig.contact.mainPhone,
      siteConfig.contact.organizingContacts
        .map((c) => `${c.role} ${c.name} ${c.title} ${c.phone} ${c.email}`)
        .join(" "),
      siteConfig.contact.secretaries
        .map((s) => `${s.name} ${s.title} ${s.phone} ${s.responsibility}`)
        .join(" "),
      siteConfig.contact.quickContacts
        .map((q) => `${q.category} ${q.person} ${q.phone}`)
        .join(" "),
      siteConfig.contact.content,
    ].join("\n"),
  },
  {
    href: "/registration",
    label: "Registration",
    text: [
      siteConfig.registration.description,
      siteConfig.registration.noticeBody,
      siteConfig.registration.introBody,
      siteConfig.registration.processTitle,
      siteConfig.registration.processSteps
        .flat()
        .map((part) => part.text)
        .join(" "),
    ].join("\n"),
  },
  {
    href: "/camera-ready-submission",
    label: "Camera Ready Submission",
    text: [
      siteConfig.submission.description,
      siteConfig.submission.paperSize,
      siteConfig.submission.templateBody,
      siteConfig.submission.templates.map((template) => template.label).join(" "),
      siteConfig.submission.step,
      siteConfig.submission.cmtLead,
      siteConfig.submission.policyBody,
      siteConfig.submission.plagiarismBody,
      siteConfig.submission.plagiarismCheck,
    ].join("\n"),
  },
  {
    href: "/keynote-speakers",
    label: "Keynote Speakers",
    text: "Keynote invited talks speakers plenary",
  },
];

const MD_IMAGE = /!\[[^\]]*\]\([^)]*\)/g;
const MD_LINK = /\[([^\]]+)\]\([^)]*\)/g;
const MD_HEADING = /^#{1,6}\s+/gm;
const MD_BOLD = /\*\*([^*]+)\*\*/g;
const MD_ITALIC = /\*([^*]+)\*/g;
const MD_BOLD_UNDER = /__([^_]+)__/g;
const MD_ITALIC_UNDER = /_([^_]+)_/g;
const MD_CODE = /`([^`]+)`/g;
const MD_BULLET = /^\s*[-*+]\s+/gm;
const MD_ORDERED = /^\s*\d+\.\s+/gm;
const MULTI_SPACE = /\s+/g;

function markdownToPlainText(md: string): string {
  return md
    .replace(MD_IMAGE, " ")
    .replace(MD_LINK, "$1")
    .replace(MD_HEADING, " ")
    .replace(MD_BOLD, "$1")
    .replace(MD_ITALIC, "$1")
    .replace(MD_BOLD_UNDER, "$1")
    .replace(MD_ITALIC_UNDER, "$1")
    .replace(MD_CODE, "$1")
    .replace(MD_BULLET, " ")
    .replace(MD_ORDERED, " ")
    .replace(MULTI_SPACE, " ")
    .trim();
}

export function getSearchIndexArray(): SearchIndexEntry[] {
  const seen = new Set<string>();
  const entries: SearchIndexEntry[] = [];

  for (const page of SEARCH_PAGES) {
    if (seen.has(page.href)) continue;
    seen.add(page.href);
    entries.push({
      href: page.href,
      label: page.label,
      text: markdownToPlainText(page.text),
    });
  }

  return entries;
}
