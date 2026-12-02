/* eslint-disable @next/next/no-img-element */
import AiChatPanel, { type Typed } from "./AiChatPanel";
import cues from "./aiChatCues.json";
import { frameAt, FULL, TallEnd, WideEnd, type Part, type Take } from "./featureKit";
import type { SceneEntry } from "./shorts";
import type { CaptionWord } from "./WordCaption";
import styles from "./video.module.css";

/**
 * "NeuVault + ChatGPT and Claude", by text. NeuVault fills the picture (the real
 * desktop app, filmed while the rig made the same tool calls ChatGPT or Claude
 * make, each just after its request is sent), and the typed conversation is a
 * small chat card over it. The waits for a screen to load are cut out.
 */
const TAKE: Take = { dir: "/video-studio/takes/aichat", fps: 30, frames: cues.frames };
const NOTE = "ChatGPT and Claude are named for compatibility only. NeuVault is not affiliated with OpenAI or Anthropic.";
const BEATS = cues.beats as Array<{ from: number; dur: number; act: number; cut: [number, number] | null }>;
const TYPED: Typed[] = BEATS.map((beat, i) => {
  const sent = beat.from + beat.act - 150;
  const reply = sent + 320;
  return { from: beat.from, sent, reply: [reply, Math.min(reply + 900, (BEATS[i + 1]?.from ?? beat.from + beat.dur) - 350)] };
});
const END: Extract<Part, { kind: "end" }> = { kind: "end", from: cues.endName - 140, name: cues.endName, free: cues.endFree };

/** The take plays at normal speed inside each exchange (less its cut), and holds between them. */
function takeTime(time: number) {
  const index = BEATS.findLastIndex((beat) => time >= beat.from);
  if (index < 0) return cues.marks[0];
  const beat = BEATS[index];
  const local = Math.min(time - beat.from, beat.dur);
  return cues.marks[index] + (beat.cut && local >= beat.cut[0] ? local + beat.cut[1] : local) / 1000;
}

const WideScene = ({ time }: { time: number }) => (
  <div className={styles.appScene} data-full>
    <div className={styles.appWindow} style={{ width: FULL.width, height: FULL.height }}>
      <img src={frameAt(TAKE, takeTime(time))} alt="" width={FULL.width} height={FULL.height} style={{ display: "block" }} />
    </div>
    {time < END.from + 300 ? <AiChatPanel time={time} typed={TYPED} connectedAt={cues.connect} floating="wide" side="top" /> : null}
    {time >= END.from ? <WideEnd time={time} part={END} note={NOTE} /> : null}
  </div>
);

// ---- The short: NeuVault above, the captions, then the chat card ----
/** The part of the app each exchange happens in: centre x, centre y (app pixels) and scale. */
const FOCUS: Array<[number, number, number]> = [[700, 400, 0.95], [700, 400, 0.95], [650, 440, 0.95], [800, 500, 0.675], [640, 520, 1], [640, 400, 1], [960, 520, 0.8], [860, 520, 0.8]];
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
function focusAt(time: number) {
  const index = Math.max(0, BEATS.findLastIndex((beat) => time >= beat.from));
  const to = FOCUS[index], from = FOCUS[Math.max(0, index - 1)];
  const k = ease((time - BEATS[index].from) / 400);
  return [0, 1, 2].map((n) => from[n] + (to[n] - from[n]) * k);
}
const TallScene = ({ time }: { time: number }) => {
  const [cx, cy, s] = focusAt(time);
  return (
    <div className={styles.aiTall} data-chat>
      <div className={styles.aiTallApp}>
        <img src={frameAt(TAKE, takeTime(time))} alt="" style={{ position: "absolute", width: 1600 * s, height: 1000 * s, left: 540 - cx * s, top: 420 - cy * s, maxWidth: "none" }} />
      </div>
      <AiChatPanel time={time} typed={TYPED} connectedAt={cues.connect} floating="tall" />
      {time >= END.from ? <TallEnd time={time} part={END} note={NOTE} /> : null}
    </div>
  );
};

const words: CaptionWord[] = cues.narration.filter((word) => word.from < cues.endName).map((word) => ({ text: word.text, from: word.from, to: word.to }));
const entry = (Scene: (props: { time: number }) => React.ReactNode): SceneEntry[] => [
  { name: "NeuVault + ChatGPT and Claude (chat)", Scene, duration: cues.total, voice: { src: cues.src, startsAt: 0 }, captions: [], words },
];
export const AICHAT_FEATURE = entry(WideScene);
export const AICHAT_FEATURE_SHORT = entry(TallScene);
