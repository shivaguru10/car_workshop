import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Prime Auto Works | Premium Car Service & Repairs in Chennai",
    template: "%s | Prime Auto Works",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Prime Auto Works | Premium Car Service & Repairs in Chennai",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: "/images/hero-car.png", width: 1200, height: 630, alt: "Prime Auto Works Chennai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Auto Works | Premium Car Service & Repairs in Chennai",
    description: siteConfig.description,
    images: ["/images/hero-car.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteConfig.name,
  description: siteConfig.description,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.contact.city,
    addressRegion: siteConfig.contact.region,
    addressCountry: "IN",
  },
  areaServed: "Chennai, Tamil Nadu",
  openingHours: "Mo-Sa 09:00-19:00",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
          type="application/ld+json"
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
