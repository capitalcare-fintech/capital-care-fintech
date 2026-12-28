import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["jspdf"],
  async redirects() {
    return [
      { source: "/personal-loan", destination: "/loans/personal-loan", permanent: true },
      { source: "/home-loan", destination: "/loans/home-loan", permanent: true },
      { source: "/business-loan", destination: "/loans/business-loan", permanent: true },
      { source: "/loan-against-property", destination: "/loans/loan-against-property", permanent: true },
      { source: "/health-insurance", destination: "/insurance/health-insurance", permanent: true },
      { source: "/life-insurance", destination: "/insurance/life-insurance", permanent: true },
      { source: "/motor-insurance", destination: "/insurance/motor-insurance", permanent: true },
      { source: "/travel-insurance", destination: "/insurance/travel-insurance", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
    ];
  },
};

export default nextConfig;
