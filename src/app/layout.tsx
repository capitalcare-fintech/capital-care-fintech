import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next"
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { FooterShell } from "@/components/layout/FooterShell";
import { ThemeProvider } from "@/context/ThemeProvider";
import { SidebarProvider } from "@/context/SidebarProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { FaviconBrowserScheme } from "@/components/layout/FaviconBrowserScheme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.capitalcarefintech.com"),
  title: {
    default: "Capital Care Fintech | Loans & Insurance in Faridabad, Delhi NCR",
    template: "%s | Capital Care Fintech",
  },
  description: "Capital Care Fintech helps you compare personal, home, business and car loans plus health, life and motor insurance in Faridabad and Delhi NCR. Quick eligibility check, subject to bank/NBFC approval.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Capital Care Fintech | Loans & Insurance in Faridabad, Delhi NCR",
    description: "Compare loans and insurance with simple, transparent support in Faridabad and Delhi NCR. Quick eligibility check, subject to bank/NBFC approval.",
    url: "https://www.capitalcarefintech.com",
    siteName: "Capital Care Fintech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capital Care Fintech | Loans & Insurance in Faridabad, Delhi NCR",
    description: "Compare loans and insurance with simple, transparent support in Faridabad and Delhi NCR.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Capital Care Fintech",
  url: "https://www.capitalcarefintech.com",
  telephone: "+91-9205559500",
  address: {
    "@type": "PostalAddress",
    streetAddress: "TF-12, Third Floor, Varun Tower, Sector 20B, Mathura Road",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121007",
    addressCountry: "IN",
  },
  areaServed: ["Faridabad", "Delhi", "Delhi NCR", "Gurugram", "Noida", "Greater Noida", "Ballabhgarh", "Palwal", "Sohna", "Varanasi"],
  sameAs: [
    "https://www.linkedin.com/company/capital-care-fintech/",
    "https://www.instagram.com/digital_capitalcare_fintech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SidebarProvider>
            <FaviconBrowserScheme />
            <Navbar />
            <Sidebar />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
            <main>{children}</main>
            <FooterShell />
          </SidebarProvider>
        </ThemeProvider>
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0D2PZ2NH3Z"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0D2PZ2NH3Z');
          `}
        </Script>
      </body>
    </html>
  );
}
