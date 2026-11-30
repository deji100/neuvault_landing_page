import type { ReactNode } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund Policy and How to Request a Refund",
  description:
    "How refunds work for NeuVault plans and extra credits, whether you bought in the App Store, on Google Play, or on our website through Paddle.",
  path: "/refund-policy",
});

export default function RefundPolicyLayout({ children }: { children: ReactNode }) {
  return children;
}
