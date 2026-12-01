import { Bell, CalendarCheck, FileText, Keyboard, Mic, Waypoints } from "lucide-react";
import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 7: ChatGPT and Claude, paced to the voiceover (vo-7). On the left what
 * you ask in your AI app, on the right what appears in NeuVault. The AI apps are
 * named in plain text only: no logos and none of their own styling
 * (SHOW_AI_APP_LOGOS is off across the site), so this is a drawing of the idea,
 * not a picture of either app.
 */
const voice = VOICE[7];
const LEAD = 500;
const TAIL = 1700;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 Or 1 just 2 ask 3 ChatGPT 4 or 5 Claude 6 by 7 voice 8 or 9 text 10 Find 11 a 12 file
// 13 set 14 a 15 reminder 16 add 17 a 18 task 19 or 20 build 21 a 22 Vault 23 Map 24 from
// 25 related 26 files 27 in 28 your 29 vault
export const AIAPPS_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const AIAPPS_DURATION = LEAD + (voice?.duration ?? 10400) + TAIL;
export const AIAPPS_CAPTIONS = [
  { from: word(0, 90), to: word(6, 2810) - 80, text: "Or just ask ChatGPT or Claude," },
  { from: word(6, 2810), to: word(10, 4320) - 80, text: "by voice or text." },
  { from: word(10, 4320), to: word(19, 7550) - 60, text: "Find a file, set a reminder, add a task," },
  { from: word(19, 7550), to: AIAPPS_DURATION, text: "or build a Vault Map from related files in your vault." },
];
const T = { chatgpt: word(3, 1010), claude: word(5, 2010), voice: word(7, 2920), text: word(9, 3660) };
const ASKS = [
  { at: word(10, 4320), ask: "Find my car insurance policy." },
  { at: word(13, 5350), ask: "Remind me before it renews." },
  { at: word(16, 6490), ask: "Add a task to compare quotes." },
  { at: word(20, 7670), ask: "Build a Vault Map for my car." },
];
/** NeuVault's answer lands a moment after each request. */
const REPLY = 420;
/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const AIAPPS_MARKS = { ...T, lead: LEAD, asks: ASKS.map((item) => item.at), reply: REPLY };

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 360) => ease((time - at) / span);
const lit = (time: number, at: number) => (time >= at ? 1 : 0.32);

export default function AiAppsScene({ time }: { time: number }) {
  const shown = (i: number) => rise(time, ASKS[i].at + REPLY);
  const sending = ASKS.some((a) => time >= a.at && time < a.at + REPLY + 250);
  return (
    <div className={styles.aiScene}>
      <section className={styles.aiPanel}>
        <header>
          <strong>Your AI app</strong>
          <span style={{ opacity: lit(time, T.chatgpt), background: time >= T.chatgpt ? "#12382b" : undefined, color: time >= T.chatgpt ? "#6ee7b7" : undefined }}>ChatGPT</span>
          <span style={{ opacity: lit(time, T.claude), background: time >= T.claude ? "#3d2716" : undefined, color: time >= T.claude ? "#fdba74" : undefined }}>Claude</span>
        </header>
        <div className={styles.aiModes}>
          <div style={{ opacity: lit(time, T.voice), borderColor: time >= T.voice ? "#2f7cf6" : undefined }}>
            <Mic size={30} />
            <span>Voice</span>
            <i>{Array.from({ length: 16 }, (_, k) => <b key={k} style={{ height: time >= T.voice ? 6 + Math.abs(Math.sin(time / 170 + k * 0.8)) * 26 : 6 }} />)}</i>
          </div>
          <div style={{ opacity: lit(time, T.text), borderColor: time >= T.text ? "#2f7cf6" : undefined }}>
            <Keyboard size={30} />
            <span>Text</span>
          </div>
        </div>
        <div className={styles.aiAsks}>
          {ASKS.map((item) => {
            const on = rise(time, item.at, 300);
            return <p key={item.ask} style={{ opacity: on, transform: `translateY(${(1 - on) * 16}px)` }}>{item.ask}</p>;
          })}
        </div>
      </section>

      <div className={styles.aiLink} data-on={sending || undefined}><i /><i /><i /><i /><i /></div>

      <section className={styles.aiPanel} data-vault>
        <header>
          <AppLogo size={50} />
          <strong>NeuVault</strong>
          <em><i />Connected</em>
        </header>
        <div className={styles.aiResults}>
          <article style={{ opacity: shown(0), transform: `translateX(${(1 - shown(0)) * 30}px)` }}>
            <span style={{ color: "#64d2ff" }}><FileText size={34} /></span>
            <div><strong>Car insurance policy 2026-27.pdf</strong><em>Found in Insurance · Vehicle Insurance Record</em></div>
          </article>
          <article style={{ opacity: shown(1), transform: `translateX(${(1 - shown(1)) * 30}px)` }}>
            <span style={{ color: "#ffb340" }}><Bell size={34} /></span>
            <div><strong>Reminder set</strong><em>Renews February 3 · first notice January 4</em></div>
          </article>
          <article style={{ opacity: shown(2), transform: `translateX(${(1 - shown(2)) * 30}px)` }}>
            <span style={{ color: "#30d158" }}><CalendarCheck size={34} /></span>
            <div><strong>Task added to Planner</strong><em>Compare renewal quotes · January 20</em></div>
          </article>
          <article data-map style={{ opacity: shown(3), transform: `translateX(${(1 - shown(3)) * 30}px)` }}>
            <span style={{ color: "#bf5af2" }}><Waypoints size={34} /></span>
            <div><strong>Vault Map created: My car</strong><em>3 related files linked</em></div>
            <svg viewBox="-2 0 308 96" aria-hidden="true">
              <path d="M62 48 H118 M182 48 H238" stroke="#5b4a78" strokeWidth="3" strokeDasharray="300" strokeDashoffset={300 - rise(time, ASKS[3].at + REPLY + 250, 700) * 300} />
              {["Policy", "Registration", "Service log"].map((label, k) => (
                <g key={label} opacity={rise(time, ASKS[3].at + REPLY + 150 + k * 160, 300)}>
                  <rect x={k * 120 + 2} y="22" width="60" height="52" rx="9" fill="#221a2e" stroke="#bf5af2" strokeWidth="2" />
                  <text x={k * 120 + 32} y="92" textAnchor="middle" fill="#b0b0b6" fontSize="11">{label}</text>
                </g>
              ))}
            </svg>
          </article>
        </div>
      </section>
    </div>
  );
}
