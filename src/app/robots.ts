import { MetadataRoute } from "next";

const BASE_URL = "https://www.capitalcarefintech.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/sign-in",
        "/sign-up",
        "/partner-login",
        "/partner-apply",
        "/partner-dashboard",
        "/dashboard",
        "/add-lead",
        "/api/",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
