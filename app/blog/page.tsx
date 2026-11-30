import type { Metadata } from "next";

import BlogIndex from "@/components/specific/blog/BlogIndex";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog: Expiry Dates, Renewals and Paperwork",
  description: "Plain answers about renewing passports, tracking expiry dates, insurance renewals, scanning paperwork and keeping business records current.",
  path: "/blog",
  feeds: { "application/rss+xml": "/blog/feed.xml" },
});

export default function BlogIndexPage() {
  return <BlogIndex page={1} />;
}
