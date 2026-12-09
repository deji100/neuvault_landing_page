// sitemap.ts
import type { MetadataRoute } from "next";
import { guidePages } from "@/lib/guides";
import { comparisonPages } from "@/lib/comparisons";
import { workflows } from "@/lib/workflows";
import { blogPosts } from "@/lib/blog";
import { SITE_URL, solutionPages } from "@/lib/seo";
import { SHOW_VIDEOS } from "@/lib/youtube-videos";

/**
 * When a page's content last really changed. Only pages listed here get a lastModified date; update the
 * date whenever you change that page, so search engines know what to fetch again (never a future date).
 */
const STATIC_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-09",
  "/about": "2026-12-09",
  "/privacy-and-backups": "2026-12-09",
  "/faq": "2026-12-09",
  "/videos": "2026-12-09",
  "/business": "2026-12-09",
  "/use-cases": "2026-12-09",
  "/compare": "2026-12-09",
  "/privacy-policy": "2026-12-09",
};

const staticRoutes = [
  ...(SHOW_VIDEOS ? [{ path: "/videos", changeFrequency: "weekly" as const, priority: 0.75 }] : []),
  {
    path: "/",
    changeFrequency: "weekly" as const,
    priority: 1,
  },
  {
    path: "/use-cases",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  },
  {
    path: "/privacy-and-backups",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    path: "/about",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    path: "/faq",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  {
    path: "/guides",
    changeFrequency: "weekly" as const,
    priority: 0.85,
  },
  {
    path: "/blog",
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    path: "/pricing",
    changeFrequency: "monthly" as const,
    priority: 0.82,
  },
  {
    path: "/compare",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  {
    path: "/feedback",
    changeFrequency: "daily" as const,
    priority: 0.6,
  },
  {
    path: "/business",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    path: "/contact",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    path: "/privacy-policy",
    changeFrequency: "yearly" as const,
    priority: 0.35,
  },
  {
    path: "/terms-and-conditions",
    changeFrequency: "yearly" as const,
    priority: 0.3,
  },
  {
    path: "/connectors",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/how-to-use-extension",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/save-from-browser",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/meeting-notes-without-a-bot",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    path: "/refund-policy",
    changeFrequency: "yearly" as const,
    priority: 0.3,
  },
  {
    path: "/account-deletion",
    changeFrequency: "yearly" as const,
    priority: 0.25,
  },
];

// No lastModified: a date stamped at build time says every page changed on every
// deploy, and search engines learn to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    ...(STATIC_LAST_MODIFIED[route.path] ? { lastModified: STATIC_LAST_MODIFIED[route.path] } : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const solutionEntries: MetadataRoute.Sitemap = solutionPages.map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const guideEntries: MetadataRoute.Sitemap = guidePages.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Each comparison is re-checked against the vendor's site on a known date.
  const comparisonEntries: MetadataRoute.Sitemap = comparisonPages.map((page) => ({
    url: `${SITE_URL}/compare/${page.slug}`,
    lastModified: page.factsCheckedOn,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const workflowEntries: MetadataRoute.Sitemap = workflows.map((workflow) => ({
    url: `${SITE_URL}/use-cases/${workflow.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // A post's own date is real, so it is the one place lastModified is stated.
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.dateModified ?? post.datePublished,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...solutionEntries, ...guideEntries, ...comparisonEntries, ...workflowEntries, ...blogEntries];
}
