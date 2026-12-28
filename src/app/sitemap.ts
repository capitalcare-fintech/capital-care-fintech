import { MetadataRoute } from "next";

const BASE_URL = "https://www.capitalcarefintech.com";

const IMPORTANT_ROUTES = [
  "/",
  "/about-us",
  "/contact-us",
  "/partners",
  "/credit-score",
  "/become-partner",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",

  "/loans",
  "/loans/personal-loan",
  "/loans/business-loan",
  "/loans/loan-against-property",
  "/loans/home-loan",
  "/loans/new-car-loan",
  "/loans/used-car-loan",

  "/insurance",
  "/insurance/health-insurance",
  "/insurance/life-insurance",
  "/insurance/motor-insurance",
  "/insurance/travel-insurance",

  "/personal-loan-in-faridabad",
  "/home-loan-in-faridabad",
  "/business-loan-in-faridabad",

  "/blog", "/blog/cibil-score-kam-hai-loan-milega",
  "/blog/faridabad-me-home-loan-documents",
  "/blog/personal-loan-eligibility",
  "/blog/personal-loan-documents-checklist",
  "/blog/cibil-score-improve-kaise-karein",
  "/blog/home-loan-vs-rent",
  "/blog/balance-transfer-se-emi-kam",
  "/blog/business-loan-documents",
  "/blog/loan-against-property-guide",
  "/blog/education-loan-process",
  "/blog/health-insurance-kyun-zaroori",
  "/blog/emi-calculator-loan-se-pehle-check",
  "/blog/personal-loan-reject-kyun-hota-hai",
  "/blog/home-loan-prepayment-kab-karein",
  "/blog/business-loan-gst-documents",
  "/blog/loan-against-property-risks",
  "/blog/education-loan-moratorium-period",
  "/blog/balance-transfer-hidden-charges",
  "/blog/health-insurance-claim-reject-kyun",
  "/blog/term-insurance-kitna-cover-chahiye",
  "/blog/motor-insurance-ncb-fayda",
  "/blog/travel-insurance-kyun-zaroori",
  "/blog/credit-card-minimum-due-trap",
  "/blog/home-insurance-kyun-zaroori",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return IMPORTANT_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
  }));
}
