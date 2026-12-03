import { Check, FileText, Mic } from "lucide-react";
import styles from "./video.module.css";

/**
 * A voice conversation with an AI app, for the "NeuVault + ChatGPT and Claude"
 * video. This is NeuVault's own drawing of a chat screen, not a copy of either
 * app: the two names appear as plain text and there are no logos or borrowed
 * artwork (SHOW_AI_APP_LOGOS is off until written permission exists).
 */
export type Exchange = {
  you: string;
  ai: string;
  /** What NeuVault did, shown as a small confirmation under the reply. */
  did: string;
  /** A file found in the vault, shown as a card in the chat. */
  file?: { name: string; where: string };
  /** A link the user pasted just before speaking, shown as their own message above the request. */
  link?: { title: string; url: string };
};
/** When each line is spoken, in scene time: [start, end] for the request and for the reply. */
export type Spoken = { you: [number, number]; ai: [number, number] };

export const EXCHANGES: Exchange[] = [
  { you: "Find my car insurance policy.", ai: "Found it. It's in Insurance, and it renews on February third.", did: "Found in your vault", file: { name: "Car insurance policy 2026-27.pdf", where: "PDF · Insurance · Vehicle Insurance Record" } },
  { you: "What does it cover?", ai: "Accidental damage, fire and theft, with a courtesy car for up to twenty-one days.", did: "Read the document" },
  { you: "Open it in NeuVault.", ai: "It's open.", did: "Opened in NeuVault" },
  { you: "Remind me a month before it renews.", ai: "Done. You'll be reminded on January fourth.", did: "Reminder set · Jan 4" },
  { you: "Add a task for Friday to compare quotes, and attach the policy.", ai: "Added for Friday, with the policy attached.", did: "Task added · 1 file attached" },
  { you: "Add the policy to my car map, and open it.", ai: "Added. Your car map is open in NeuVault.", did: "Added to My car · map opened" },
  { you: "Connect it to the registration, and put them side by side.", ai: "Connected and moved.", did: "1 link drawn · cards side by side" },
  { you: "Open the car video next to my service history note, in split screen.", ai: "Opened, side by side.", did: "Split screen opened" },
  { you: "Add to the note: brake pads replaced in September.", ai: "Done. I've updated the note.", did: "Note updated" },
];

/** The words of a line said so far: they appear as they are spoken. */
function said(text: string, [from, to]: [number, number], time: number) {
  const words = text.split(" ");
  const shown = Math.max(0, Math.min(words.length, Math.ceil(((time - from) / Math.max(1, to - from)) * words.length)));
  return words.slice(0, shown).join(" ");
}
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/** : a small card that shows only the exchange in progress, to sit over NeuVault. */
export default function AiVoicePanel({ time, spoken, app = "ChatGPT", floating, side }: { time: number; spoken: Spoken[]; app?: "ChatGPT" | "Claude"; floating?: "wide" | "tall"; side?: "left" }) {
  const index = spoken.findLastIndex((s) => time >= s.you[0]);
  const now = index < 0 ? null : spoken[index];
  const who = !now ? "idle" : time < now.you[1] ? "you" : time >= now.ai[0] && time < now.ai[1] ? "ai" : "idle";
  return (
    <div className={styles.aiChat} data-floating={floating} data-side={side}>
      <header>
        <span data-on={app === "ChatGPT" || undefined}>ChatGPT</span>
        <span data-on={app === "Claude" || undefined}>Claude</span>
        <em><Mic size={22} /> Voice</em>
      </header>
      <div className={styles.aiChatLog}>
        {EXCHANGES.map((exchange, i) => {
          const s = spoken[i];
          if (!s || time < s.you[0] || (floating && i !== index)) return null;
          const reply = time >= s.ai[0];
          const done = ease((time - s.ai[1] + 150) / 300);
          const card = exchange.file ? ease((time - s.ai[0] - 250) / 350) : 0;
          return (
            <div key={exchange.you} className={styles.aiTurn} style={{ opacity: i < index - 1 ? 0.45 : 1 }}>
              <p className={styles.aiYou}>{said(exchange.you, s.you, time)}</p>
              {reply ? <p className={styles.aiSays}>{said(exchange.ai, s.ai, time)}</p> : null}
              {exchange.file && card > 0 ? (
                <div className={styles.aiFile} style={{ opacity: card, transform: `translateY(${(1 - card) * 10}px)` }}>
                  <span><FileText size={30} /></span>
                  <div><strong>{exchange.file.name}</strong><em>{exchange.file.where}</em></div>
                  <b>NeuVault</b>
                </div>
              ) : null}
              {reply && done > 0 ? <p className={styles.aiDid} style={{ opacity: done }}><Check size={20} /> NeuVault · {exchange.did}</p> : null}
            </div>
          );
        })}
      </div>
      <footer data-who={who}>
        <div className={styles.aiOrb}>
          {Array.from({ length: 5 }, (_, k) => <i key={k} style={{ height: who === "idle" ? 10 : 14 + Math.abs(Math.sin(time / (who === "you" ? 130 : 170) + k * 1.1)) * (who === "you" ? 46 : 34) }} />)}
        </div>
        <span>{who === "you" ? "Listening…" : who === "ai" ? "Speaking…" : "Just talk"}</span>
      </footer>
    </div>
  );
}
