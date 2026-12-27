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
  "/insurance/car-insurance",
  "/blog",
  "/calculator",
  "/emi-calculator",
  "/income-tax-calculator",
  "/gst-calculator",
  "/capitalcare-knowledge-hub",
  "/knowledge-hub",
  "/testimonials",
  "/faqs",
];

type BlogSummary = {
  slug?: string;
  publishedAt?: string | null;
  updatedAt?: string | null;
};

async function getBlogRoutes(): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs?status=published`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as { blogs?: BlogSummary[] };
    const blogs = Array.isArray(data.blogs) ? data.blogs : [];

    return blogs
      .filter((blog) => blog.slug)
      .map((blog) => ({
        url: `${BASE_URL}/blog/${blog.slug}`,
        lastModified: blog.updatedAt || blog.publishedAt || new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = IMPORTANT_ROUTES.map((route) => ({
    url: `${BASE_URL}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? ("daily" as const) : ("weekly" as const),
    priority: route === "/" ? 1 : 0.8,
  }));

  const blogRoutes = await getBlogRoutes();

  return [...staticRoutes, ...blogRoutes];
}
