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
  description: "Capital Care Fintech helps you compare personal, home, business and car loans plus health, life and motor insurance. Primary focus Delhi NCR — Faridabad, Gurugram, Noida, Palwal — with service across PAN India. Quick eligibility check, subject to bank/NBFC approval.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Capital Care Fintech | Loans & Insurance in Faridabad, Delhi NCR",
    description: "Compare loans and insurance with simple, transparent support. Primary focus Delhi NCR, service PAN India. Quick eligibility check, subject to bank/NBFC approval.",
    url: "https://www.capitalcarefintech.com",
    siteName: "Capital Care Fintech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capital Care Fintech | Loans & Insurance in Faridabad, Delhi NCR",
    description: "Compare loans and insurance. Primary focus Delhi NCR, service PAN India.",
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
  areaServed: ["Faridabad", "Gurugram", "Noida", "Greater Noida", "Delhi", "Delhi NCR", "Ballabhgarh", "Palwal", "Sohna", "India"],
  sameAs: [
    "https://www.linkedin.com/company/capital-care-fintech/",
    "https://www.instagram.com/digital_capitalcare_fintech",
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('capitalcare-theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Single icon: Chromium ignores media on rel=icon (last link won). FaviconBrowserScheme sets href by prefers-color-scheme. */}
        <link
          id="theme-favicon"
          rel="icon"
          href="/faviconLight.png"
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased transition-colors duration-300`}
      >
        <ThemeProvider>
          <SidebarProvider>
            <FaviconBrowserScheme />
            <div className="min-h-screen bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
              <div className="pointer-events-none fixed inset-0 -z-10 opacity-90 transition-opacity duration-300 dark:opacity-60" />
              <Navbar />
              <Analytics />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
              <main>{children}</main>
              <FooterShell />
              <Sidebar />
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
