/* eslint-disable @next/next/no-img-element */
import { AiVoicePhone } from "./AiVoicePhone";
import type { Spoken } from "./AiVoicePanel";
import cues from "./aiVoiceCues.json";
import { frameAt, TallEnd, WideEnd, type Part, type Take } from "./featureKit";
import type { SceneEntry } from "./shorts";
import type { CaptionWord } from "./WordCaption";
import styles from "./video.module.css";

/**
 * "NeuVault + ChatGPT and Claude", by voice, second cut: the real NeuVault app beside a phone
 * showing the AI app's voice screen. For now it plays the first cut's take and recording, so the
 * layout can be judged; the full-tour take and recording replace them (FEATURE_VIDEO_SCRIPTS.md 7c).
 */
const TAKE: Take = { dir: "/video-studio/takes/aivoice3", fps: 30, frames: cues.frames };
const NOTE = "Simulated voice screen. ChatGPT and Claude are named for compatibility only; NeuVault is not affiliated with OpenAI or Anthropic.";
const MARKS: number[] = cues.marks;
const SPOKEN: Spoken[] = cues.beats.map((beat) => ({ you: beat.you as [number, number], ai: beat.ai as [number, number] }));
const END: Extract<Part, { kind: "end" }> = { kind: "end", from: cues.endName - 140, name: cues.endName, free: cues.endFree };

function takeTime(time: number) {
  const index = cues.beats.findLastIndex((beat) => time >= beat.from);
  if (index < 0) return MARKS[0];
  return MARKS[index] + Math.min(time - cues.beats[index].from, cues.beats[index].dur) / 1000;
}

/** Wide: the app at its true proportions on the left; the phone, with the conversation on it, on the right. */
const APP = { left: 24, top: 100, width: 1408, height: 880 };
const WideScene = ({ time }: { time: number }) => (
  <div className={styles.voiceScene}>
    <div className={styles.voiceApp} style={APP}>
      <img src={frameAt(TAKE, takeTime(time))} alt="" width={APP.width} height={APP.height} style={{ display: "block" }} />
    </div>
    <AiVoicePhone time={time} spoken={SPOKEN} layout="wide" />
    {time >= END.from ? <WideEnd time={time} part={END} note={NOTE} /> : null}
  </div>
);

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
      <AiVoicePhone time={time} spoken={SPOKEN} layout="tall" />
      {time >= END.from ? <TallEnd time={time} part={END} note={NOTE} /> : null}
    </div>
  );
};

const words: CaptionWord[] = cues.narration.filter((word) => word.from < cues.endName).map((word) => ({ text: word.text, from: word.from, to: word.to }));
const entry = (Scene: (props: { time: number }) => React.ReactNode): SceneEntry[] => [
  { name: "NeuVault + ChatGPT and Claude (voice, phone)", Scene, duration: cues.total, voice: { src: cues.src, startsAt: 0 }, captions: [], words },
];
export const AIVOICE_PHONE_FEATURE = entry(WideScene);
export const AIVOICE_PHONE_FEATURE_SHORT = entry(TallScene);
