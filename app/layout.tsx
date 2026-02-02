import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Archies Restro - Lounge & Bar near IIT Roorkee",
  description:
    "Premium lounge, bar, and restaurant near IIT Roorkee. Book tables and private cabins for the perfect evening.",
  keywords: [
    "restaurant near IIT Roorkee",
    "lounge near IIT Roorkee",
    "bar near Roorkee",
    "private cabin booking",
    "Archies Restro",
  ],
};

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Archies Restro",
    description: "Premium lounge, bar, and restaurant near IIT Roorkee",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near IIT Roorkee",
      addressLocality: "Roorkee",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
    servesCuisine: ["Indian", "Continental", "Beverages"],
    priceRange: "₹₹",
    telephone: "+91-97602-45340",
    openingHours: "Mo-Th 17:00-23:00, Fr-Su 17:00-00:00",
    acceptsReservations: true,
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.className} ${inter.variable} ${poppins.variable} relative min-h-screen`}>
        <Script
          type="module"
          src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
          strategy="beforeInteractive"
        />
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[url('/images/restro.png')] bg-cover bg-center blur-[2px] scale-105" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_45%,rgba(0,0,0,0.75)_100%)]" />
        </div>
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <div className="pointer-events-none fixed inset-0 z-[60] bg-[url('/images/grain.svg')] opacity-20 mix-blend-soft-light" />
      </body>
    </html>
  );
}
