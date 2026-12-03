"use client";

import { Play } from "lucide-react";
import { useState } from "react";

import { VideoModal } from "@/components/specific/home/VideoCarousel";
import { getYouTubeVideo, shortOf, type YouTubeVideo } from "@/lib/youtube-videos";

/**
 * A button that plays one feature video in the page's pop-up player: the wide cut,
 * or its tall twin on a phone. Renders nothing while videos are hidden.
 */
export default function WatchVideoButton({ videoId, className, children = "Watch the video" }: { videoId: string; className?: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState<YouTubeVideo | null>(null);
  const video = getYouTubeVideo(videoId);
  if (!video) return null;

  return (
    <>
      <button
        type="button"
        className={className}
        style={{ cursor: "pointer", font: "inherit", fontWeight: 600 }}
        onClick={() => setOpen(window.matchMedia("(max-width: 640px)").matches ? shortOf(video) ?? video : video)}
      >
        <Play size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        {children}
        {video.duration ? <span style={{ opacity: 0.6, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{video.duration}</span> : null}
      </button>
      <VideoModal video={open} onClose={() => setOpen(null)} />
    </>
  );
}
