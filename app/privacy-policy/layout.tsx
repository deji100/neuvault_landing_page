import type { ReactNode } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy: How NeuVault Handles Your Data",
  description:
    "How NeuVault handles your data: your vault stays on your device, files sent for processing are deleted automatically, and only you hold the backup key.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return children;
}
