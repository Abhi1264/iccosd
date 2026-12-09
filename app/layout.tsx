import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTopButton } from "@/components/scroll-chrome";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site-config";
import { SITE_URL, buildPageMetadata, getOrganizationJsonLd } from "@/lib/seo";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-ibm-plex-sans",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-ibm-plex-mono",
});

const home = siteConfig.home;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1B2D",
  colorScheme: "light",
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: home.title,
    description: home.description,
    path: "/",
  }),
  metadataBase: new URL(SITE_URL),
  applicationName: "ICCoSD-2026",
  authors: [
    {
      name: siteConfig.footer.departmentName,
      url: "https://www.bitmesra.ac.in",
    },
  ],
  creator: siteConfig.footer.departmentName,
  publisher: "Birla Institute of Technology, Mesra",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.jpeg",
    apple: "/icon.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={getOrganizationJsonLd()} />
        <Header />
        <div
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </div>
        <Footer />
        <BackToTopButton />
        <Analytics />
      </body>
    </html>
  );
}
