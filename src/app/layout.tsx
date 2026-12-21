import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MatrixBackground } from "@/components/matrix-background";
import { Analytics } from "@vercel/analytics/next";
import { Chatbot } from "@/components/chatbot";

const fontHeading = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
});

const fontBody = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neurstack.com"),
  title: {
    default: "Neural Stack | Compliance-First Growth for Health & Medical Brands",
    template: "%s | Neural Stack",
  },
  description:
    "Neural Stack helps regulated health & medical businesses grow: LegitScript certification and ad compliance, paid media measured on revenue, AI search visibility, custom performance dashboards, and the websites and apps that tie it together. Austin, TX.",
  applicationName: "Neural Stack",
  authors: [{ name: "Neural Stack", url: "https://neurstack.com" }],
  creator: "Neural Stack",
  publisher: "Neural Stack",
  category: "Digital Marketing",
  keywords: [
    "medical marketing agency",
    "med spa marketing agency",
    "medical weight loss advertising",
    "GLP-1 ad compliance",
    "semaglutide advertising",
    "peptide advertising",
    "injectables marketing",
    "healthcare digital marketing",
    "Google Ads compliance",
    "Meta health ads",
    "LegitScript certification",
    "LegitScript consultant",
    "AI search visibility",
    "ChatGPT SEO",
    "pharmacy marketing",
    "custom marketing dashboard",
    "local SEO",
    "Google Business Profile management",
    "Austin marketing agency",
    "telehealth marketing",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Neural Stack | Compliance-First Digital Marketing",
    description:
      "LegitScript, compliant paid media, AI search, dashboards, websites and apps for regulated health & medical brands.",
    url: "https://neurstack.com",
    siteName: "Neural Stack",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/brain_still.png",
        width: 1024,
        height: 1024,
        alt: "Neural Stack — compliance-first digital marketing for health & medical brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neural Stack | Compliance-First Digital Marketing",
    description:
      "LegitScript, compliant paid media, AI search, dashboards, websites and apps for regulated health & medical brands.",
    images: ["/brain_still.png"],
  },
};

// Structured data: Organization + WebSite + ProfessionalService (local business)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://neurstack.com/#organization",
      name: "Neural Stack",
      url: "https://neurstack.com",
      logo: "https://neurstack.com/logotrans.png",
      email: "James@neurstack.com",
      description:
        "Compliance-first digital marketing agency for regulated health & medical brands — paid ads, SEO, Google Business Profile management, websites, and content.",
      sameAs: ["https://www.linkedin.com/company/neurstack"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Austin",
        addressRegion: "TX",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://neurstack.com/#website",
      url: "https://neurstack.com",
      name: "Neural Stack",
      publisher: { "@id": "https://neurstack.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://neurstack.com/#service",
      name: "Neural Stack",
      image: "https://neurstack.com/brain_still.png",
      url: "https://neurstack.com",
      email: "James@neurstack.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Austin",
        addressRegion: "TX",
        addressCountry: "US",
      },
      areaServed: { "@type": "Country", name: "United States" },
      knowsAbout: [
        "medical weight loss advertising",
        "GLP-1 ad compliance",
        "peptide advertising",
        "injectables marketing",
        "med spa marketing",
        "Google Ads policy",
        "Meta advertising policy",
        "LegitScript certification",
        "AI search visibility",
        "pharmacy marketing",
        "marketing analytics dashboards",
        "Next.js web development",
        "local SEO",
        "Google Business Profile management",
      ],
      parentOrganization: { "@id": "https://neurstack.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${fontHeading.variable} ${fontBody.variable} font-body antialiased min-h-screen flex flex-col relative`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Matrix rain background — ported from the original neurstack.com */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <MatrixBackground />
        </div>
        <Navbar />
        <main className="flex-grow relative z-10">
          {children}
        </main>
        <Footer />
        <Analytics />
        <Chatbot />
      </body>
    </html>
  );
}
