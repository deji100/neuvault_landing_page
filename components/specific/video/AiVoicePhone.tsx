import { Check, FileText, Link2, MicOff, Plus, SlidersHorizontal, X } from "lucide-react";
import { useId } from "react";
import { EXCHANGES, type Exchange, type Spoken } from "./AiVoicePanel";
import styles from "./video.module.css";

/**
 * The voice screen of an AI app, for the "by voice" video: a white screen, a round window onto
 * slow grey cloud that stirs while someone speaks, and the bar underneath. Drawn here from
 * `time`, so it renders frame by frame; no artwork or logo is borrowed.
 */
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
/** How loud the current speaker is, 0..1: a made-up but steady wave, so every frame is repeatable. */
const loudness = (time: number, rate: number) => 0.55 + 0.25 * Math.sin(time / rate) + 0.2 * Math.sin(time / (rate * 0.37) + 1.3);

/**
 * The orb. Three layers of cloud drift at different speeds behind a round window, so the cloud
 * keeps changing shape as it flows instead of sliding past as one picture: the bank of cloud
 * itself, pale wisps crossing it one way and darker ones the other. It never stops; `energy`
 * (0 quiet .. 1 someone speaking) makes it churn harder and swell.
 */
export function VoiceOrb({ time, energy, size }: { time: number; energy: number; size: number }) {
  const id = useId().replace(/:/g, "");
  const t = time / 1000;
  const level = energy * loudness(time, 170);
  const bank = t * 34, pale = t * 58, dark = t * 21;
  // The cloud bank rolls: its edge rises and falls slowly, and faster while someone speaks.
  const swell = Math.sin(t * 0.9) * 9 + Math.sin(t * 2.3 + 1) * 4 + level * Math.sin(t * 7.1) * 7;
  const stir = 80 + Math.sin(t * 0.6) * 14 + level * 70;
  return (
    <svg className={styles.voiceOrb} width={size} height={size} viewBox="0 0 300 300" style={{ transform: `scale(${1 + level * 0.035})` }} aria-hidden="true">
      <defs>
        <clipPath id={`${id}c`}><circle cx="150" cy="150" r="150" /></clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141414" /><stop offset=".3" stopColor="#262626" /><stop offset=".47" stopColor="#f2f2f2" />
          <stop offset=".62" stopColor="#d9d9d9" /><stop offset="1" stopColor="#a4a4a4" />
        </linearGradient>
        <filter id={`${id}f`} x="-20%" y="-25%" width="140%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.0065 0.011" numOctaves="4" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={stir} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        {/* Wisps: noise turned into soft patches of one colour. */}
        {([["w", 23, "0.012 0.02", "1 1 1"], ["d", 41, "0.009 0.017", "0.13 0.13 0.13"]] as const).map(([key, seed, freq, rgb]) => {
          const [r, g, bl] = rgb.split(" ");
          return (
            <filter key={key} id={`${id}${key}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="3" seed={seed} />
              <feColorMatrix type="matrix" values={`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${bl}  2.6 0 0 0 -1.25`} />
              <feGaussianBlur stdDeviation="5" />
            </filter>
          );
        })}
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".3" stopColor="#fff" /><stop offset=".7" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}k`}><rect x="-2000" y="60" width="6000" height="180" fill={`url(#${id}m)`} /></mask>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="300" height="300" fill="#9d9d9d" />
        {/* Noise is fixed to a shape's own coordinates. Each layer's coordinates slide with a transform while its
            rectangle is moved back by the same amount, so only the window's worth of cloud is drawn and it can drift
            for as long as the video runs without ever repeating or jumping. */}
        <g transform={`translate(${-bank} ${swell})`}><rect x={bank - 90} y="-60" width="480" height="420" fill={`url(#${id}g)`} filter={`url(#${id}f)`} /></g>
        <g mask={`url(#${id}k)`}>
          <g transform={`translate(${-pale} ${swell * 0.6})`} opacity={0.62 + level * 0.2}><rect x={pale - 30} y="30" width="360" height="240" filter={`url(#${id}w)`} /></g>
          <g transform={`translate(${dark} ${-swell * 0.5})`} opacity={0.4}><rect x={-dark - 30} y="30" width="360" height="240" filter={`url(#${id}d)`} /></g>
        </g>
      </g>
    </svg>
  );
}

/** What is being said right now, word by word, with who is saying it. */
function said(text: string, [from, to]: [number, number], time: number) {
  const words = text.split(" ");
  return words.slice(0, Math.max(0, Math.min(words.length, Math.ceil(((time - from) / Math.max(1, to - from)) * words.length)))).join(" ");
}

export function useVoiceTurn(time: number, spoken: Spoken[], exchanges: Exchange[] = EXCHANGES) {
  const index = spoken.findLastIndex((s) => time >= s.you[0]);
  const now = index < 0 ? null : spoken[index];
  const exchange = index < 0 ? null : exchanges[index];
  const who: "you" | "ai" | "idle" = !now ? "idle" : time < now.you[1] ? "you" : time >= now.ai[0] && time < now.ai[1] ? "ai" : "idle";
  // How much anyone is speaking, easing in and out at the ends of each line so the orb never jumps.
  const during = ([from, to]: [number, number]) => ease((time - from) / 350) * ease((to - time) / 350);
  const energy = now ? Math.max(during(now.you) * 0.7, during(now.ai)) : 0;
  return { index, now, exchange, who, energy };
}

/**
 * The phone: the two round buttons, the conversation, the orb, and the bar at the bottom.
 * The conversation sits above the orb as a chat: what you said in a bubble on the right, the
 * assistant's reply on the left, each appearing word by word as it is spoken, and under the
 * reply what NeuVault did. The exchange before stays above it, faded.
 */
export function AiVoicePhone({ time, spoken, exchanges = EXCHANGES, app = "ChatGPT", layout, pasted }: { time: number; spoken: Spoken[]; exchanges?: Exchange[]; app?: "ChatGPT" | "Claude"; layout: "wide" | "tall"; /** Something pasted into the bar (a link), shown in place of the hint. */ pasted?: string | null }) {
  const { energy } = useVoiceTurn(time, spoken, exchanges);
  const tall = layout === "tall";
  // An exchange that starts with a pasted link comes on screen a moment early, link first.
  const PASTE = 1500;
  const starts = spoken.map((s, i) => s.you[0] - (exchanges[i]?.link ? PASTE : 0));
  const index = starts.findLastIndex((start) => time >= start);
  return (
    <div className={styles.voicePhone} data-layout={layout}>
      <div className={styles.voiceTop}>
        <span><i /><i /></span>
        <span><SlidersHorizontal size={tall ? 30 : 24} strokeWidth={2.2} /></span>
      </div>
      <div className={styles.voiceChat}>
        {exchanges.map((exchange, i) => {
          const s = spoken[i];
          if (!s || i > index || i < index - 1) return null;
          const reply = time >= s.ai[0];
          const done = ease((time - s.ai[1] + 150) / 300);
          // The one before slides up and fades as the next request starts.
          const leaving = i < index ? ease((time - starts[index]) / 400) : 0;
          const pasted = exchange.link ? ease((time - starts[i]) / 300) : 0;
          return (
            <div key={exchange.you} className={styles.voiceTurn} style={{ opacity: 1 - leaving * 0.62 }}>
              {exchange.link ? (
                <div className={styles.voiceLink} style={{ opacity: pasted, transform: `translateY(${(1 - pasted) * 10}px)` }}>
                  <span><Link2 size={tall ? 30 : 21} /></span>
                  <div><strong>{exchange.link.title}</strong><small>{exchange.link.url}</small></div>
                </div>
              ) : null}
              {time >= s.you[0] ? <p data-you>{said(exchange.you, s.you, time)}</p> : null}
              {reply ? <p>{said(exchange.ai, s.ai, time)}</p> : null}
              {/* The document it found, as a reference under the reply. */}
              {exchange.file && time >= s.ai[0] + 250 ? (
                <div className={styles.voiceFile} style={{ opacity: ease((time - s.ai[0] - 250) / 350), transform: `translateY(${(1 - ease((time - s.ai[0] - 250) / 350)) * 10}px)` }}>
                  <span><FileText size={tall ? 34 : 24} /></span>
                  <div><strong>{exchange.file.name}</strong><small>{exchange.file.where}</small></div>
                  <b>NeuVault</b>
                </div>
              ) : null}
              {reply && done > 0 ? <em style={{ opacity: done }}><Check size={tall ? 24 : 18} strokeWidth={3} /> NeuVault · {exchange.did}</em> : null}
            </div>
          );
        })}
      </div>
      <div className={styles.voiceMiddle}><VoiceOrb time={time} energy={energy} size={tall ? 270 : 230} /></div>
      <div className={styles.voiceBar}>
        <div data-pasted={pasted ? "" : undefined}><Plus size={tall ? 36 : 27} strokeWidth={2.2} /> <span>{pasted || `Ask ${app}`}</span></div>
        <span><MicOff size={tall ? 32 : 25} strokeWidth={2.2} /></span>
        <span data-end><X size={tall ? 34 : 26} strokeWidth={2.6} /></span>
      </div>
    </div>
  );
}
