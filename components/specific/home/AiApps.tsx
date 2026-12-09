"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Play, CalendarCheck, FilePlus2, MessageCircle, Network, Search, type LucideIcon } from "lucide-react";
import { SHOW_AI_APP_LOGOS } from "@/lib/brand";
import { useEffect, useRef, useState } from "react";

import { getYouTubeVideo, shortOf, type YouTubeVideo } from "@/lib/youtube-videos";

import styles from "./AiApps.module.css";
import { VideoModal } from "./VideoCarousel";

/**
 * ChatGPT and Claude on the home page. Every line is something the NeuVault connector does
 * (updv-desktop electron/mcpProtocol.cjs); the sample prompts match the app's own help.
 */
type Ability = { id: string; icon: LucideIcon; title: string; body: string; prompt: string; shot: string; alt: string };

/* Each picture is a frame from the ChatGPT and Claude video, and the prompt is what was said in that frame. */
const abilities: Ability[] = [
  {
    id: "find", icon: Search, title: "Find and read",
    body: "Search your vault, read what a document says, and answer from your own files.",
    prompt: "What does my car insurance cover?",
    shot: "/ai-apps/find.jpg",
    alt: "The car insurance policy open in NeuVault, next to ChatGPT answering what it covers",
  },
  {
    id: "create", icon: FilePlus2, title: "Create and save",
    body: "Make a PDF, Word, Excel or PowerPoint file, or a note, and NeuVault files it in the right folder. Keep web pages and YouTube videos too.",
    prompt: "Make a spreadsheet of my running costs, and save it.",
    shot: "/ai-apps/create.jpg",
    alt: "NeuVault's Vehicles folder, next to ChatGPT confirming a running-costs spreadsheet was saved",
  },
  {
    id: "plan", icon: CalendarCheck, title: "Plan",
    body: "Hear what’s on this week, add tasks and events, attach documents, move them across your board, or mark them done.",
    prompt: "Add a task for Friday to compare quotes, and attach the policy.",
    shot: "/ai-apps/plan.jpg",
    alt: "NeuVault's Planner, next to ChatGPT adding a task for Friday with the policy attached",
  },
  {
    id: "remind", icon: BellRing, title: "Remind",
    body: "Set a reminder for anything in NeuVault or anything else, attach a document to it, and hear what’s coming up.",
    prompt: "Remind me a month before the policy renews.",
    shot: "/ai-apps/remind.jpg",
    alt: "NeuVault's Reminders page with countdowns, next to ChatGPT setting a reminder for January third",
  },
  {
    id: "map", icon: Network, title: "Vault Maps",
    body: "Open a map, add notes and checklists, connect the pieces, group and tidy cards, and tick items off.",
    prompt: "Add a note with questions for the garage, and connect it to the service history.",
    shot: "/ai-apps/map.jpg",
    alt: "A Vault Map of car documents and photos, next to ChatGPT adding a connected note",
  },
];

const AI_VIDEO = getYouTubeVideo("367egfKjapM");
const STEP_MS = 6500;

export default function AiApps() {
  const [active, setActive] = useState(0);
  // Steps through the five on its own while the section is on screen, until the visitor picks one.
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [video, setVideo] = useState<YouTubeVideo | null>(null);
  const showRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const el = showRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible || video) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % abilities.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, auto, visible, video]);

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const playVideo = () => {
    if (!AI_VIDEO) return;
    setAuto(false);
    setVideo(window.matchMedia("(max-width: 640px)").matches ? shortOf(AI_VIDEO) ?? AI_VIDEO : AI_VIDEO);
  };

  return (
    <section id="ai-apps" className={styles.section} aria-labelledby="ai-apps-title">
      <div className={styles.wrap}>
        <div className={styles.heading}>
          {SHOW_AI_APP_LOGOS ? (
            <div className={styles.logos} aria-label="Works with ChatGPT and Claude">
              <span className={styles.logo}><Image src="/connectors/chatgpt.png" alt="ChatGPT" width={40} height={40} /></span>
              <span className={styles.logo}><Image src="/connectors/claude.png" alt="Claude" width={40} height={40} /></span>
            </div>
          ) : (
            <div className={styles.logos} aria-hidden="true">
              <span className={`${styles.logo} ${styles.neutral}`}><MessageCircle size={28} /></span>
            </div>
          )}
          <p className={styles.eyebrow}>Works with ChatGPT and Claude</p>
          <h2 id="ai-apps-title">Your vault. Your AI. Just ask.</h2>
          <p className={styles.intro}>
            Connect ChatGPT or Claude to create documents, find files in NeuVault, update checklists, manage tasks, and build
            Vault Maps, all through natural conversation. Type it or use voice commands.
          </p>
        </div>

        <div className={styles.show} ref={showRef}>
          <div className={styles.tabs} role="tablist" aria-label="What ChatGPT and Claude can do in NeuVault">
            {abilities.map(({ id, icon: Icon, title, body, prompt }, i) => {
              const on = i === active;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`ai-tab-${id}`}
                  aria-selected={on}
                  aria-controls="ai-apps-stage"
                  tabIndex={on ? 0 : -1}
                  className={styles.tab}
                  data-on={on || undefined}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                    e.preventDefault();
                    const next = (i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + abilities.length) % abilities.length;
                    choose(next);
                    document.getElementById(`ai-tab-${abilities[next].id}`)?.focus();
                  }}
                >
                  <span className={styles.icon} aria-hidden="true"><Icon size={18} /></span>
                  <span className={styles.tabText}>
                    <span className={styles.tabTitle}>{title}</span>
                    <span className={styles.tabBody}>{body}</span>
                    <span className={styles.prompt}>“{prompt}”</span>
                  </span>
                  {on && auto && <span key={`bar-${active}`} className={styles.bar} style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <p className={styles.phoneNote} aria-hidden="true">{abilities[active].body}</p>

          <div className={styles.stage} id="ai-apps-stage" role="tabpanel" aria-labelledby={`ai-tab-${abilities[active].id}`}>
            {abilities.map(({ id, shot, alt }, i) => (
              <Image
                key={id}
                src={shot}
                alt={i === active ? alt : ""}
                aria-hidden={i === active ? undefined : true}
                width={1400}
                height={765}
                sizes="(max-width: 900px) 100vw, 760px"
                className={styles.shot}
                data-on={i === active || undefined}
              />
            ))}
            <p className={styles.bubble} key={`say-${active}`}>
              <span aria-hidden="true">🎙</span> “{abilities[active].prompt}”
            </p>
            {AI_VIDEO && (
              <button type="button" className={styles.watch} onClick={playVideo}>
                <Play size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" /> Watch the whole conversation
              </button>
            )}
          </div>
        </div>

        <div className={styles.note}>
          <p>
            <strong>Your files stay on your computer.</strong> NeuVault is local-first, so ChatGPT and Claude reach your
            vault through the NeuVault app while it’s open, from the web, their desktop apps, or their phone apps. What
            they read is shared with the AI app you use, under its own privacy terms. They can’t delete anything, and you
            choose what each one may do.
          </p>
          <Link href="/connectors" className={styles.cta}>
            How to connect <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <p className={styles.trademarks}>ChatGPT is a trademark of OpenAI. Claude is a trademark of Anthropic.</p>
      </div>
      <VideoModal video={video} onClose={() => setVideo(null)} />
    </section>
  );
}
