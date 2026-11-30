import type { ReactNode } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How to use Save to NeuVault",
  description:
    "Save the page you're reading or any link to NeuVault in one click, from the toolbar button, a keyboard shortcut, right-click or Safari's Share menu.",
  path: "/how-to-use-extension",
});

export default function HowToUseExtensionLayout({ children }: { children: ReactNode }) {
  return children;
}
