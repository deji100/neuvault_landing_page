"use client";

import { Play } from "lucide-react";
import { useState } from "react";

import { VideoModal } from "@/components/specific/home/VideoCarousel";
import type { YouTubeVideo } from "@/lib/youtube-videos";

/** The button and pop-up player; WatchVideoButton decides which cut a phone gets. */
export default function WatchVideoButtonClient({
  video,
  phoneVideo,
  className,
  children,
}: {
  video: YouTubeVideo;
  /** The tall cut, only when YouTube is serving it publicly. */
  phoneVideo?: YouTubeVideo;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState<YouTubeVideo | null>(null);

  return (
    <>
      <button
        type="button"
        className={className}
        style={{ cursor: "pointer", font: "inherit", fontWeight: 600 }}
        onClick={() => setOpen(window.matchMedia("(max-width: 640px)").matches ? phoneVideo ?? video : video)}
      >
        <Play size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
        {children}
        {video.duration ? <span style={{ opacity: 0.6, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{video.duration}</span> : null}
      </button>
      <VideoModal video={open} onClose={() => setOpen(null)} />
    </>
  );
}
