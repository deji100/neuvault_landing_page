import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VideoStudio from "@/components/specific/video/VideoStudio";

/**
 * Scenes for the NeuVault intro video, built in the browser so each one can be
 * reviewed and recorded on its own. Dev server only: it is not part of the site
 * and answers "not found" in a production build.
 */
export const metadata: Metadata = { title: "Video studio", robots: { index: false, follow: false } };

export default function VideoStudioPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <VideoStudio />;
}
