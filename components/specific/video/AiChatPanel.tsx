import { ArrowUp, Check, FileText, MessageSquare } from "lucide-react";
import type { Exchange } from "./AiVoicePanel";
import styles from "./video.module.css";

/**
 * A typed conversation with an AI app, for the "NeuVault + ChatGPT and Claude"
 * video. Like the voice card, this is NeuVault's own drawing of a chat, not a
 * copy of either app: the two names are plain text and there are no logos.
 */
export const CHAT_EXCHANGES: Exchange[] = [
  { you: "Find my car insurance policy.", ai: "Found it. It's in Insurance, and it renews on February 3.", did: "Found in your vault", file: { name: "Car insurance policy 2026-27.pdf", where: "PDF · Insurance · Vehicle Insurance Record" } },
  { you: "What does it cover?", ai: "Accidental damage, fire and theft, with a courtesy car for up to 21 days.", did: "Read the document" },
  { you: "Open it in NeuVault.", ai: "It's open.", did: "Opened in NeuVault" },
  { you: "Save that answer to my vault.", ai: "Saved. NeuVault filed it under Insurance.", did: "Saved · filed under Insurance" },
  { you: "Remind me a month before it renews.", ai: "Done. You'll be reminded on January 4.", did: "Reminder set · Jan 4" },
  { you: "Add a task for Friday to compare quotes, and attach the policy.", ai: "Added for Friday, with the policy attached.", did: "Task added · 1 file attached" },
  { you: "Build a map of my car documents.", ai: "Done. Your car map is open in NeuVault.", did: "Vault Map created · 4 cards" },
  { you: "Connect the policy to the registration, and put them side by side.", ai: "Connected and moved.", did: "1 link drawn · cards side by side" },
];

/** When each request is typed and sent, and when its reply is written, in scene time. */
export type Typed = { from: number; sent: number; reply: [number, number] };

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export default function AiChatPanel({ time, typed, connectedAt, app = "ChatGPT", floating, side }: { time: number; typed: Typed[]; connectedAt: number; app?: "ChatGPT" | "Claude"; floating: "wide" | "tall"; side?: "top" }) {
  const index = typed.findLastIndex((t) => time >= t.from);
  const now = index < 0 ? null : typed[index];
  const exchange = index < 0 ? null : CHAT_EXCHANGES[index];
  // The request is typed into the box letter by letter, then sent: it leaves the box and becomes a bubble.
  const typing = now && exchange && time < now.sent ? exchange.you.slice(0, Math.ceil(Math.min(1, (time - now.from) / Math.max(1, now.sent - now.from - 120)) * exchange.you.length)) : "";
  const sent = !!now && time >= now.sent;
  const reply = now && exchange && time >= now.reply[0] ? exchange.ai.split(" ").slice(0, Math.ceil(Math.min(1, (time - now.reply[0]) / Math.max(1, now.reply[1] - now.reply[0])) * exchange.ai.split(" ").length)).join(" ") : "";
  const done = now ? ease((time - now.reply[1] + 100) / 260) : 0;
  const card = now && exchange?.file ? ease((time - now.reply[0] - 150) / 300) : 0;
  const connected = ease((time - connectedAt) / 350);
  const caret = Math.floor(time / 450) % 2 === 0;
  return (
    <div className={styles.aiChat} data-floating={floating} data-side={side} data-chat>
      <header>
        <span data-on={app === "ChatGPT" || undefined}>ChatGPT</span>
        <span data-on={app === "Claude" || undefined}>Claude</span>
        <em><MessageSquare size={22} /> Chat</em>
      </header>
      <div className={styles.aiChatLog}>
        {sent && exchange ? (
          <div className={styles.aiTurn}>
            <p className={styles.aiYou}>{exchange.you}</p>
            {reply ? <p className={styles.aiSays}>{reply}</p> : null}
            {exchange.file && card > 0 ? (
              <div className={styles.aiFile} style={{ opacity: card, transform: `translateY(${(1 - card) * 10}px)` }}>
                <span><FileText size={30} /></span>
                <div><strong>{exchange.file.name}</strong><em>{exchange.file.where}</em></div>
                <b>NeuVault</b>
              </div>
            ) : null}
            {reply && done > 0 ? <p className={styles.aiDid} style={{ opacity: done }}><Check size={20} /> NeuVault · {exchange.did}</p> : null}
          </div>
        ) : (
          <p className={styles.aiConnected} style={{ opacity: index < 0 ? connected : 0.55 }}><Check size={20} /> NeuVault connected</p>
        )}
      </div>
      <footer className={styles.aiType}>
        <p data-empty={!typing || undefined}>{typing || "Ask about your files"}<i style={{ opacity: caret ? 1 : 0 }} /></p>
        <b data-on={!!typing || undefined}><ArrowUp size={24} /></b>
      </footer>
    </div>
  );
}
