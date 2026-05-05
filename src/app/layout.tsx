import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Disclaimer } from "@/components/layout/disclaimer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ewjcapital.com"),
  title: {
    default: "EWJ Capital | Forex Trading, Signals, Mentorship & Capital Management",
    template: "%s | EWJ Capital",
  },
  description:
    "EWJ Capital is a professional forex trading platform offering capital management, forex signals, and mentorship. Learn market structure, liquidity, and risk management with a disciplined approach designed for consistent results.",
  keywords: [
    // Brand & Founder
    "EWJ Capital",
    "Biggest Jay",
    "JohnDavid Chidera",
    "Biggest Jay forex",
    "JohnDavid Chidera trader",
    "Biggest Jay trader",
    "Biggest Jay trading",
    "EWJ Capital forex",
    "EWJ Capital trading",
    "EWJ Capital mentorship",
    "EWJ Capital signals",
    "EWJ Capital capital management",
    // Forex Trading Core
    "forex trading",
    "forex trader",
    "professional forex trader",
    "forex signals",
    "live forex signals",
    "accurate forex signals",
    "forex trade alerts",
    "forex market analysis",
    "currency trading",
    "FX trading",
    "foreign exchange trading",
    "forex strategy",
    "forex system",
    "forex risk management",
    "forex money management",
    "market structure forex",
    "liquidity analysis forex",
    "high probability forex setups",
    "forex entry and exit strategy",
    "forex stop loss take profit",
    // Capital Management
    "capital management",
    "forex capital management",
    "fund management",
    "forex fund manager",
    "managed forex accounts",
    "investment management",
    "portfolio management forex",
    "forex investment",
    "profit sharing forex",
    "forex ROI",
    // Mentorship & Education
    "forex mentorship",
    "forex mentor",
    "forex coaching",
    "forex course",
    "forex education",
    "learn forex trading",
    "forex for beginners",
    "advanced forex trading",
    "forex trading academy",
    "1 on 1 forex mentorship",
    "private forex mentor",
    "forex trading lessons",
    "forex trading discipline",
    "trading psychology",
    "forex mindset",
    // Trading Concepts
    "smart money trading",
    "ICT concepts",
    "price action trading",
    "order flow trading",
    "institutional trading",
    "support and resistance forex",
    "forex breakout strategy",
    "trend following forex",
    "swing trading forex",
    "day trading forex",
    "scalping forex",
    "position trading",
    // General & Search Intent
    "best forex signals",
    "top forex trader",
    "trusted forex mentor",
    "forex results",
    "consistent forex profits",
    "disciplined trading",
    "structured trading system",
    "forex passive income",
    "how to trade forex",
    "forex trading tips",
    "forex trading guide",
    "forex trading platform",
    "make money trading forex",
  ],
  authors: [{ name: "JohnDavid Chidera", url: "https://www.ewjcapital.com/about" }],
  creator: "JohnDavid Chidera (Biggest Jay)",
  publisher: "EWJ Capital",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.ewjcapital.com",
    siteName: "EWJ Capital",
    title: "EWJ Capital | Forex Trading, Capital Management & Mentorship",
    description:
      "Professional forex trading, structured capital management, trade signals, and elite mentorship by JohnDavid Chidera (Biggest Jay).",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "EWJ Capital - Precision Trading & Capital Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@j_ayyd",
    creator: "@j_ayyd",
    title: "EWJ Capital | Forex Trading, Capital Management & Mentorship",
    description:
      "Professional forex trading, structured capital management, trade signals, and elite mentorship by JohnDavid Chidera (Biggest Jay).",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://www.ewjcapital.com",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EWJ Capital",
  url: "https://www.ewjcapital.com",
  logo: "https://www.ewjcapital.com/logo.png",
  description:
    "EWJ Capital is a professional forex trading firm offering capital management, trade signals, and structured mentorship, founded by JohnDavid Chidera (Biggest Jay).",
  founder: {
    "@type": "Person",
    name: "JohnDavid Chidera",
    alternateName: "Biggest Jay",
    jobTitle: "Founder & CEO",
    url: "https://www.ewjcapital.com/about",
    sameAs: [
      "https://x.com/j_ayyd",
      "https://www.instagram.com/j_ayyd/",
      "https://www.youtube.com/@Jaybigmoney",
      "https://t.me/+JHpwZRgtEOwxZTlk",
    ],
  },
  sameAs: [
    "https://x.com/j_ayyd",
    "https://www.instagram.com/j_ayyd/",
    "https://www.youtube.com/@Jaybigmoney",
    "https://t.me/+JHpwZRgtEOwxZTlk",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@ewjcapital.com",
    contactType: "Customer Support",
    availableLanguage: "English",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Forex Capital Management",
      description: "Structured capital management with 50/50 profit split and disciplined risk management.",
      url: "https://www.ewjcapital.com/portfolio",
    },
    {
      "@type": "Offer",
      name: "Forex Signal Service",
      description: "Precision forex trade signals with exact entries, stop loss, and take profit levels.",
      url: "https://www.ewjcapital.com/signals",
    },
    {
      "@type": "Offer",
      name: "Forex Mentorship",
      description: "Monthly structured forex mentorship covering market structure, risk management, and trading psychology.",
      url: "https://www.ewjcapital.com/mentorship",
    },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "JohnDavid Chidera",
  alternateName: "Biggest Jay",
  jobTitle: "Founder & CEO of EWJ Capital",
  description:
    "JohnDavid Chidera, known as Biggest Jay, is a professional forex trader and entrepreneur. He is the founder and CEO of EWJ Capital, specializing in market structure, liquidity analysis, and high-probability trade execution.",
  url: "https://www.ewjcapital.com/about",
  image: "https://www.ewjcapital.com/founder.jpg",
  worksFor: {
    "@type": "Organization",
    name: "EWJ Capital",
    url: "https://www.ewjcapital.com",
  },
  knowsAbout: [
    "Forex Trading",
    "Capital Management",
    "Market Structure",
    "Liquidity Analysis",
    "Risk Management",
    "Trading Psychology",
    "Forex Mentorship",
    "Trade Signals",
  ],
  sameAs: [
    "https://x.com/j_ayyd",
    "https://www.instagram.com/j_ayyd/",
    "https://www.youtube.com/@Jaybigmoney",
    "https://t.me/+JHpwZRgtEOwxZTlk",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Disclaimer />
        <Footer />
      </body>
    </html>
  );
}
