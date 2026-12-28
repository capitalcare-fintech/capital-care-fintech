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

  "/loans/personal-loan",
  "/loans/business-loan",
  "/loans/loan-against-property",
  "/loans/home-loan",
  "/loans/new-car-loan",
  "/loans/used-car-loan",

  "/insurance/health-insurance",
  "/insurance/life-insurance",
  "/insurance/motor-insurance",

  "/personal-loan-in-faridabad",
  "/home-loan-in-faridabad",
  "/business-loan-in-faridabad",

  "/blog", "/blog/cibil-score-kam-hai-loan-milega",
  "/blog/faridabad-me-home-loan-documents",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return IMPORTANT_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
  }));
}
