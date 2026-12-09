import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://iccosd.bitmesra.ac.in";
}

export const SITE_URL = resolveSiteUrl();

const SITE_NAME = "ICCoSD-2026 | BIT Mesra";

const BASE_KEYWORDS = [
  "ICCoSD-2026",
  "ICCoSD-26",
  "International Conference on Communication and Smart Devices",
  "IEEE Conference",
  "BIT Mesra",
  "Birla Institute of Technology Mesra",
  "Ranchi",
  "From Silicon to Intelligence",
  "Electronics and Communication Engineering",
  "IEEE Kolkata Section",
];

const OG_IMAGE = {
  url: "/hero-conference.png",
  width: 1920,
  height: 1080,
  alt: siteConfig.home.title,
};

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Department of Electronics and Communication Engineering, BIT Mesra",
  addressLocality: "Ranchi",
  addressRegion: "Jharkhand",
  postalCode: "835215",
  addressCountry: "IN",
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords: [...BASE_KEYWORDS, ...keywords],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function getConferenceEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: siteConfig.home.title,
    alternateName: siteConfig.home.heroTitle,
    description: `${siteConfig.home.aboutLead} ${siteConfig.home.themeDescription}`,
    startDate: "2026-12-17",
    endDate: "2026-12-18",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    url: SITE_URL,
    image: [`${SITE_URL}/hero-conference.png`, `${SITE_URL}/hero-conference.jpg`],
    location: [
      {
        "@type": "Place",
        name: "Birla Institute of Technology, Mesra",
        address: POSTAL_ADDRESS,
        geo: {
          "@type": "GeoCoordinates",
          latitude: 23.415092,
          longitude: 85.438433,
        },
      },
      {
        "@type": "VirtualLocation",
        url: SITE_URL,
      },
    ],
    organizer: {
      "@type": "EducationalOrganization",
      name: siteConfig.footer.departmentName,
      url: "https://www.bitmesra.ac.in",
      email: siteConfig.footer.email,
      telephone: siteConfig.footer.phone,
    },
    sponsor: {
      "@type": "Organization",
      name: "IEEE Kolkata Section",
      url: "https://www.ieee.org",
    },
    performer: siteConfig.keynoteSpeakers.featuredSpeakers.map((speaker) => ({
      "@type": "Person",
      name: speaker.name,
      jobTitle: speaker.position,
      affiliation: {
        "@type": "Organization",
        name: speaker.affiliation,
      },
    })),
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ICCoSD-2026 — Department of Electronics and Communication Engineering, BIT Mesra",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.jpeg`,
    email: siteConfig.footer.email,
    telephone: siteConfig.footer.phone,
    address: POSTAL_ADDRESS,
  };
}
