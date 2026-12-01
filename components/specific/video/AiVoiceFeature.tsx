/* eslint-disable @next/next/no-img-element */
import AiVoicePanel, { type Spoken } from "./AiVoicePanel";
import cues from "./aiVoiceCues.json";
import { frameAt, FULL, TallEnd, WideEnd, type Part, type Take } from "./featureKit";
import type { SceneEntry } from "./shorts";
import type { CaptionWord } from "./WordCaption";
import styles from "./video.module.css";

/**
 * "NeuVault + ChatGPT and Claude", by voice. NeuVault fills the picture at full
 * size (the real desktop app, filmed while the rig made the same tool calls
 * ChatGPT or Claude make, each as its request ends), and the conversation is a
 * small voice card over it, so both are on screen at once. The card is
 * NeuVault's own drawing; the voices are recorded lines, not either product's.
 */
const TAKE: Take = { dir: "/video-studio/takes/aivoice3", fps: 30, frames: cues.frames };
const NOTE = "ChatGPT and Claude are named for compatibility only. NeuVault is not affiliated with OpenAI or Anthropic.";
const MARKS: number[] = cues.marks;
const SPOKEN: Spoken[] = cues.beats.map((beat) => ({ you: beat.you as [number, number], ai: beat.ai as [number, number] }));
const END: Extract<Part, { kind: "end" }> = { kind: "end", from: cues.endName - 140, name: cues.endName, free: cues.endFree };

/** The take plays at normal speed inside each exchange, and holds between them. */
function takeTime(time: number) {
  const index = cues.beats.findLastIndex((beat) => time >= beat.from);
  if (index < 0) return MARKS[0];
  return MARKS[index] + Math.min(time - cues.beats[index].from, cues.beats[index].dur) / 1000;
}

const WideScene = ({ time }: { time: number }) => (
  <div className={styles.appScene} data-full>
    <div className={styles.appWindow} style={{ width: FULL.width, height: FULL.height }}>
      <img src={frameAt(TAKE, takeTime(time))} alt="" width={FULL.width} height={FULL.height} style={{ display: "block" }} />
    </div>
    {/* In split screen the card moves to the empty band above the video, so the note stays in full view. */}
    <AiVoicePanel time={time} spoken={SPOKEN} floating="wide" side={time >= cues.beats[7].from + 2600 && time < END.from ? "left" : undefined} />
    {time >= END.from ? <WideEnd time={time} part={END} note={NOTE} /> : null}
  </div>
);

// ---- The short: NeuVault above, the voice card beneath it, both always in view ----
/** The part of the app each exchange happens in: centre x, centre y (app pixels) and scale. */
const FOCUS: Array<[number, number, number]> = [[760, 455, 0.95], [760, 455, 0.95], [640, 470, 1], [700, 520, 0.95], [680, 430, 1], [800, 520, 0.9], [760, 560, 0.9], [800, 500, 0.68], [1090, 420, 0.95]];
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
function focusAt(time: number) {
  const index = Math.max(0, cues.beats.findLastIndex((beat) => time >= beat.from));
  const to = FOCUS[index], from = FOCUS[Math.max(0, index - 1)];
  const k = ease((time - cues.beats[index].from) / 500);
  return [0, 1, 2].map((n) => from[n] + (to[n] - from[n]) * k);
}
const TallScene = ({ time }: { time: number }) => {
  const [cx, cy, s] = focusAt(time);
  return (
    <div className={styles.aiTall}>
      <div className={styles.aiTallApp}>
        <img src={frameAt(TAKE, takeTime(time))} alt="" style={{ position: "absolute", width: 1600 * s, height: 1000 * s, left: 540 - cx * s, top: 455 - cy * s, maxWidth: "none" }} />
      </div>
      <AiVoicePanel time={time} spoken={SPOKEN} floating="tall" />
      {time >= END.from ? <TallEnd time={time} part={END} note={NOTE} /> : null}
    </div>
  );
};

/** Captions for the narrator only: the conversation is written on its card as it is spoken. */
const words: CaptionWord[] = cues.narration.filter((word) => word.from < cues.endName).map((word) => ({ text: word.text, from: word.from, to: word.to }));
const entry = (Scene: (props: { time: number }) => React.ReactNode): SceneEntry[] => [
  { name: "NeuVault + ChatGPT and Claude (voice)", Scene, duration: cues.total, voice: { src: cues.src, startsAt: 0 }, captions: [], words },
];
export const AIVOICE_FEATURE = entry(WideScene);
export const AIVOICE_FEATURE_SHORT = entry(TallScene);
