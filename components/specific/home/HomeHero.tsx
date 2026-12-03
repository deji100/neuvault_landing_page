"use client";

import { ArrowRight, BellRing, Laptop, LockKeyhole, Play, ServerOff, WifiOff, type LucideIcon } from "lucide-react";
import { useState } from "react";

import { getYouTubeVideo, shortOf, type YouTubeVideo } from "@/lib/youtube-videos";

import { VideoModal } from "./VideoCarousel";
import styles from "./HomeHero.module.css";
import { useStoreUrl } from "./useStoreUrl";

const trust: { label: string; icon: LucideIcon }[] = [
  { label: "Reminders before documents expire", icon: BellRing },
  { label: "Local-first storage", icon: ServerOff },
  { label: "Works offline", icon: WifiOff },
  { label: "Encrypted backups you control", icon: LockKeyhole },
  { label: "Mac, Windows, iPhone & Android", icon: Laptop },
];

const ASSISTANTS = [
  { name: "ChatGPT", tone: "blue" },
  { name: "Claude", tone: "purple" },
  { name: "Nova AI", tone: "green" },
] as const;

/** The ChatGPT and Claude video. */
const AI_VIDEO = getYouTubeVideo("367egfKjapM");

export default function HomeHero() {
  const [video, setVideo] = useState<YouTubeVideo | null>(null);
  const storeUrl = useStoreUrl();
  const external = storeUrl.startsWith("http");

  return (
    <header className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>Your local-first personal workspace</p>
          <h1>
            From scattered information{" "}
            <span className={styles.accent}>to a clear next step.</span>
          </h1>

          <p className={styles.lede}>
            Your smarter Finder for macOS and File Explorer for Windows — one that organizes itself.
            <br />
            No setup, no templates to build. Just add your files, or point it at a folder, and it keeps itself
            organized. It finds the expiry, renewal and due dates inside them and reminds you before they pass.
          </p>
          <p className={styles.lede}>
            An intelligent, local-first personal information workspace that makes your files actionable without taking
            ownership or control away from you.
          </p>

          <p className={styles.privacyNote}><strong>Your files stay yours. Your originals stay untouched.</strong></p>
          {/* Plain-text names only, in NeuVault's own tints: no logos (SHOW_AI_APP_LOGOS is off), no partner styling. */}
          <ul className={styles.assistants} aria-label="Works with">
            {ASSISTANTS.map(({ name, tone }) => <li key={name} data-tone={tone}>{name}</li>)}
          </ul>
          {AI_VIDEO && (
            <button
              type="button"
              className={styles.aiVideo}
              onClick={() => setVideo(window.matchMedia("(max-width: 640px)").matches ? shortOf(AI_VIDEO) ?? AI_VIDEO : AI_VIDEO)}
            >
              <span aria-hidden="true"><Play size={11} fill="currentColor" strokeWidth={0} /></span>
              Watch ChatGPT and Claude work with NeuVault
              <em>{AI_VIDEO.duration}</em>
            </button>
          )}
          <p className={styles.syncNote}>AI features send relevant content for online processing. <a href="#privacy-at-a-glance">How local-first works</a></p>

          <div className={styles.actions}>
            <a
              className={styles.primary}
              href={storeUrl}
              data-download-location="home_hero"
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              Download free
            </a>
            <a className={styles.secondary} href="#capture">
              <span className={styles.playDot} aria-hidden="true">
                <ArrowRight size={16} />
              </span>
              See it in action
            </a>
          </div>

          <ul className={styles.trust}>
            {trust.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={15} strokeWidth={2} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

      </div>
      <VideoModal video={video} onClose={() => setVideo(null)} />
    </header>
  );
}
