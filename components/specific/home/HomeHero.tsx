"use client";

import { FileCheck2, Laptop, LockKeyhole, Play, ServerOff, WifiOff, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { pricingPlans } from "@/lib/pricing";
import { getYouTubeVideo, shortOf, type YouTubeVideo } from "@/lib/youtube-videos";

import HomeHeadlineRotator from "./HomeHeadlineRotator";
import { VideoModal } from "./VideoCarousel";
import styles from "./HomeHero.module.css";
import { useStoreUrl } from "./useStoreUrl";

const trust: { label: string; icon: LucideIcon }[] = [
  { label: "Files stay on your device", icon: ServerOff },
  { label: "Originals untouched", icon: FileCheck2 },
  { label: "Works offline", icon: WifiOff },
  { label: "Encrypted backups you control", icon: LockKeyhole },
  { label: "Mac, Windows, iPhone & Android", icon: Laptop },
];

const ASSISTANTS = [
  { name: "ChatGPT", tone: "blue" },
  { name: "Claude", tone: "purple" },
  { name: "Nova AI", tone: "green" },
] as const;

/** The free start, from the pricing page's own numbers. */
const FREE_CREDITS = pricingPlans.find((plan) => plan.id === "explorer")?.allowance ?? "500";

/** The ChatGPT and Claude video. */
const AI_VIDEO = getYouTubeVideo("367egfKjapM");

export default function HomeHero() {
  const [video, setVideo] = useState<YouTubeVideo | null>(null);
  const storeUrl = useStoreUrl();
  const external = storeUrl.startsWith("http");
  const playAiVideo = () => {
    if (!AI_VIDEO) return;
    setVideo(window.matchMedia("(max-width: 640px)").matches ? shortOf(AI_VIDEO) ?? AI_VIDEO : AI_VIDEO);
  };

  return (
    <header className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>A smarter Finder and File Explorer</p>
          <h1>
            From scattered information{" "}
            <span className={styles.accent}>to a clear next step.</span>
          </h1>

          <HomeHeadlineRotator />

          <p className={styles.lede}>
            NeuVault organizes your files by itself and reminds you before the dates inside them pass. Ask ChatGPT or
            Claude to find, save and plan for you, by voice or text.
          </p>
          <p className={styles.local}>
            <LockKeyhole size={15} strokeWidth={2.4} aria-hidden="true" />
            Everything you save stays on your device. No cloud storage.
          </p>

          <div className={styles.actions}>
            <a
              className={styles.primary}
              href={storeUrl}
              data-download-location="home_hero"
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              Download free
            </a>
            {AI_VIDEO && (
              <button type="button" className={styles.secondary} onClick={playAiVideo}>
                <span className={styles.playDot} aria-hidden="true">
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                </span>
                Watch the demo
              </button>
            )}
          </div>
          <p className={styles.freeLine}>
            <strong>Free to start:</strong> {FREE_CREDITS} AI credits for 14 days. Your vault keeps working after that.{" "}
            <Link href="/pricing">See plans</Link>
          </p>

          {/* Plain-text names only, in NeuVault's own tints: no logos (SHOW_AI_APP_LOGOS is off), no partner styling. */}
          <div className={styles.worksWith}>
            <span>Works with</span>
            <ul className={styles.assistants} aria-label="Works with">
              {ASSISTANTS.map(({ name, tone }) => <li key={name} data-tone={tone}>{name}</li>)}
            </ul>
          </div>
        </div>

        {AI_VIDEO && (
          <button type="button" className={styles.shot} onClick={playAiVideo} aria-label="Play: ChatGPT and Claude working with NeuVault">
            <Image
              src="/hero-ai-vault.jpg"
              alt="NeuVault's Vault on a computer, with folders for vehicles, insurance, finance and more, next to a ChatGPT voice chat asking to find the car insurance"
              width={1600}
              height={874}
              priority
              sizes="(max-width: 1100px) 100vw, 1040px"
            />
            <span className={styles.shotPlay} aria-hidden="true">
              <Play size={26} fill="currentColor" strokeWidth={0} />
            </span>
            <span className={styles.shotCaption}>See ChatGPT and Claude work with NeuVault</span>
          </button>
        )}

        <ul className={styles.trust}>
          {trust.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <p className={styles.syncNote}>AI features send relevant content for online processing. <a href="#privacy-at-a-glance">How local-first works</a></p>
      </div>
      <VideoModal video={video} onClose={() => setVideo(null)} />
    </header>
  );
}
