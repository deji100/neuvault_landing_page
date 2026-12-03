"use client";

import { useState } from "react";

import { VideoCard, VideoModal } from "@/components/specific/home/VideoCarousel";
import type { YouTubeVideo } from "@/lib/youtube-videos";

import styles from "./VideoLibrary.module.css";

/** Every video on one page: the feature videos in a grid, then the Shorts once there are any. */
export default function VideoLibrary({ videos, shorts }: { videos: YouTubeVideo[]; shorts: YouTubeVideo[] }) {
  const [open, setOpen] = useState<YouTubeVideo | null>(null);

  return (
    <>
      <section className={styles.section} aria-labelledby="videos-heading">
        <h2 id="videos-heading">Feature videos</h2>
        <ul className={styles.grid}>
          {videos.map((video) => (
            <li key={video.id}><VideoCard video={video} onPlay={() => setOpen(video)} /></li>
          ))}
        </ul>
      </section>

      {shorts.length > 0 && (
        <section className={styles.section} aria-labelledby="shorts-heading">
          <h2 id="shorts-heading">Shorts</h2>
          <p>The same videos in tall format, made for your phone.</p>
          <ul className={styles.shorts}>
            {shorts.map((video) => (
              <li key={video.id}><VideoCard video={video} onPlay={() => setOpen(video)} /></li>
            ))}
          </ul>
        </section>
      )}

      <VideoModal video={open} onClose={() => setOpen(null)} />
    </>
  );
}
