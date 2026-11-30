import type { ReactNode } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Save pages from your browser",
  description:
    "Save any web page or link to NeuVault from Chrome, Edge, Brave, Safari or your phone, with the Save to NeuVault extension, the Share menu or a bookmark.",
  path: "/save-from-browser",
});

export default function SaveFromBrowserLayout({ children }: { children: ReactNode }) {
  return children;
}
