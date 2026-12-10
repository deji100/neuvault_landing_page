import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink } from "lucide-react";

import styles from "@/components/specific/compare/Compare.module.css";
import VideoLibrary from "@/components/specific/videos/VideoLibrary";
import library from "@/components/specific/videos/VideoLibrary.module.css";
import { buildBreadcrumbJsonLd, buildMetadata, YOUTUBE_CHANNEL_URL } from "@/lib/seo";
import { scheduledShorts, SHOW_VIDEOS, videoJsonLd, visibleYouTubeShorts, visibleYouTubeVideos } from "@/lib/youtube-videos";
import { liveShorts } from "@/lib/youtube-live";
import PrivacyExplainerLink from "@/components/specific/solutions/PrivacyExplainerLink";

export const metadata: Metadata = buildMetadata({
  title: "NeuVault Videos: Every Feature, Shown in the Real App",
  absoluteTitle: true,
  description:
    "Watch NeuVault work: files organized automatically, reminders from dates inside documents, meeting notes without a bot, Vault Map, and ChatGPT and Claude.",
  path: "/videos",
});

function jsonLdScript(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

/** Rebuilt at most every 15 minutes, so a Short shows up soon after it goes public. */
export const revalidate = 900;

export default async function VideosPage() {
  if (!SHOW_VIDEOS) notFound();

  const shorts = await liveShorts(visibleYouTubeShorts, scheduledShorts);

  const videos = visibleYouTubeVideos.filter((video) => video.id);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos" },
  ]);
  const structured = [...videos, ...shorts].filter((video) => video.uploadDate).map(videoJsonLd);

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd)} />
      {structured.map((video) => (
        <script key={video.embedUrl} type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(video)} />
      ))}
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Videos</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.kicker}>Videos</p>
          <h1>Watch NeuVault work.</h1>
          <p className={styles.lede}>
            A smarter Finder for macOS and File Explorer for Windows, shown one feature at a time. Every video is the
            real app, and most are under a minute.
          </p>
          <PrivacyExplainerLink />
        </header>

        <VideoLibrary videos={videos} shorts={shorts} />

        <div className={library.channel}>
          <p>
            <strong>New videos go up on YouTube first.</strong>
            Subscribe to see each one as it lands.
          </p>
          <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            NeuVault on YouTube <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
