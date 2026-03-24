import { Sidebar } from "@/components/Sidebar";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { twMerge } from "tailwind-merge";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const siteUrl = "https://mithleshsharma.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mithlesh Sharma | Full-Stack Product Engineer | React, Node.js, AWS",
    template: "%s | Mithlesh Sharma",
  },
  description:
    "Full-stack product engineer with 1.5+ years shipping web & mobile apps used by 10,000+ users. React, React Native, Node.js, TypeScript, AWS Certified Developer. Open to opportunities.",
  keywords: [
    "Mithlesh Sharma",
    "full stack developer",
    "product engineer",
    "React developer",
    "React Native developer",
    "Node.js developer",
    "TypeScript developer",
    "AWS certified developer",
    "frontend engineer",
    "backend engineer",
    "software engineer portfolio",
    "hire full stack developer",
    "Next.js developer",
    "JavaScript developer",
    "web developer India",
  ],
  authors: [{ name: "Mithlesh Sharma", url: siteUrl }],
  creator: "Mithlesh Sharma",
  icons: {
    icon: "/image.png",
    shortcut: "/image.png",
    apple: "/image.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mithlesh Sharma | Portfolio",
    title: "Mithlesh Sharma | Full-Stack Product Engineer",
    description:
      "Full-stack product engineer building scalable web & mobile apps with React, Node.js, and AWS. AWS Certified Developer – Associate.",
    images: [
      {
        url: "/image.png",
        width: 800,
        height: 800,
        alt: "Mithlesh Sharma | Full-Stack Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mithlesh Sharma | Full-Stack Product Engineer",
    description:
      "Full-stack product engineer shipping web & mobile apps with React, Node.js, and AWS. Open to opportunities.",
    creator: "@Ermithlesh01",
    images: ["/image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

// JSON-LD structured data for rich search results
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mithlesh Sharma",
  url: siteUrl,
  image: `${siteUrl}/image.png`,
  jobTitle: "Associate Software Product Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Atobic Technologies Pvt. Ltd.",
  },
  description:
    "Full-stack product engineer with 1.5+ years of experience building web and mobile applications used by 10,000+ users.",
  knowsAbout: [
    "React", "React Native", "Next.js", "Node.js", "TypeScript",
    "AWS", "MongoDB", "Express.js", "Tailwind CSS", "Socket.io",
  ],
  sameAs: [
    "https://www.linkedin.com/in/ermithleshsharma/",
    "https://github.com/Er-Mithleshsharma",
    "https://x.com/Ermithlesh01",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Apeejay Institute of Management Engineering & Technical Campus",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "AWS Certified Developer – Associate",
    credentialCategory: "Professional Certification",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/image.png" sizes="any" />
        <link rel="shortcut icon" href="/image.png" type="image/x-icon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={twMerge(
          inter.className,
          "flex antialiased h-screen overflow-hidden bg-gray-100"
        )}
      >
        <Sidebar />
        <div className="lg:pl-2 lg:pt-2 bg-gray-100 flex-1 overflow-y-auto">
          <div className="flex-1 bg-white min-h-screen lg:rounded-tl-xl border border-transparent lg:border-neutral-200 overflow-y-auto">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
