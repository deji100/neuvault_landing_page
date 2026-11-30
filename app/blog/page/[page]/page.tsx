import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlogIndex from "@/components/specific/blog/BlogIndex";
import { blogPageCount, blogPagePath } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ page: string }> };
export const dynamicParams = false;
// Page 1 lives at /blog, so only pages 2 and up are built here.
export function generateStaticParams() {
  return Array.from({ length: Math.max(0, blogPageCount - 1) }, (_, index) => ({ page: String(index + 2) }));
}
const pageNumber = (value: string) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 2 && page <= blogPageCount ? page : null;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pageNumber((await params).page);
  if (!page) notFound();
  return buildMetadata({
    title: `Blog, Page ${page}: Dates, Renewals and Paperwork`,
    description: `Page ${page} of ${blogPageCount} of the NeuVault blog: plain answers about expiry dates, renewals, scanning paperwork and keeping records current.`,
    path: blogPagePath(page),
    feeds: { "application/rss+xml": "/blog/feed.xml" },
  });
}

export default async function BlogPagedIndex({ params }: Props) {
  const page = pageNumber((await params).page);
  if (!page) notFound();
  return <BlogIndex page={page} />;
}
