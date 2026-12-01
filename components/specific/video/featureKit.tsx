/* eslint-disable @next/next/no-img-element */
import AppLogo from "@/components/general/AppLogo";
import type { FeatureVoice } from "./featureCues";
import type { CaptionWord } from "./WordCaption";
import styles from "./video.module.css";

/**
 * Shared pieces of a feature video whose picture is a take filmed from the real
 * desktop app: each stretch of the voiceover is given a stretch of the take,
 * played at whatever speed fits it.
 */
export const LEAD = 500;
export const TAIL = 2600;
// A take is shown at 1624×1015, centered, 26 px down the 1920×1080 scene.
export const WIN = { left: 148, top: 26, width: 1624, height: 1015, scale: 1.015 };
/** The desktop cut shows the app full screen: the full width of the frame, anchored at the top (the bottom tenth runs off). */
export const FULL = { left: 0, top: 0, width: 1920, height: 1200, scale: 1.2 };
/** A point in the app's own window (1600×1000), as a point in the scene. */
export const spot = (x: number, y: number): [number, number] => [WIN.left + x * WIN.scale, WIN.top + y * WIN.scale];

export type Take = { dir: string; fps: number; frames: number };
export type Part =
  /** A stretch of the take from `a` seconds. Without `b` it plays at normal speed, which is how a take filmed to the voice is shown. */
  | { kind: "take"; from: number; a: number; b?: number }
  | { kind: "custom"; from: number; render: (time: number) => React.ReactNode; under?: number }
  | { kind: "end"; from: number; name: number; free: number };
export type Timed<P> = P & { to: number };

export const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
/** When the nth word of a line is spoken, in scene time. */
export const spoken = (voice: FeatureVoice, line: number, word = 0) => LEAD + voice.lines[line][word].from;
/** The moment a line's picture should come on: a beat before its first word. */
export const lineStart = (voice: FeatureVoice, line: number) => (line === 0 ? 0 : spoken(voice, line) - 140);
export const sceneLength = (voice: FeatureVoice) => LEAD + voice.duration + TAIL;
/** Gives every part its end: the start of the next one. */
export const timed = (parts: Part[], duration: number): Array<Timed<Part>> => parts.map((part, index) => ({ ...part, to: parts[index + 1]?.from ?? duration }));
export const partAt = (parts: Array<Timed<Part>>, time: number) => parts.findLast((p) => time >= p.from) ?? parts[0];

export function frameAt(take: Take, seconds: number) {
  const n = Math.max(1, Math.min(take.frames, Math.round(seconds * take.fps) + 1));
  return `${take.dir}/f${String(n).padStart(5, "0")}.jpg`;
}

/** Captions for every line but the last, which is on screen as the end card. */
export const captionsFor = (voice: FeatureVoice): CaptionWord[] => voice.lines.slice(0, -1).flat().map((w) => ({ text: w.text, from: LEAD + w.from, to: LEAD + w.to }));

export function FeatureScene({ time, parts, take, note, tall = false }: { time: number; parts: Array<Timed<Part>>; take: Take; note: string; tall?: boolean }) {
  const part = partAt(parts, time);
  const win = tall ? WIN : FULL;
  if (part.kind === "custom" && part.under === undefined) return <>{part.render(time)}</>;
  const lastTake = parts.findLast((p): p is Timed<Extract<Part, { kind: "take" }>> => p.kind === "take" && p.from <= time);
  const played = (p: Timed<Extract<Part, { kind: "take" }>>, at: number) => (p.b === undefined ? p.a + (Math.min(at, p.to) - p.from) / 1000 : p.a + (p.b - p.a) * Math.max(0, Math.min(1, (at - p.from) / Math.max(1, p.to - p.from))));
  const shown = part.kind === "take" ? played(part, time) : part.kind === "custom" ? part.under! : lastTake ? played(lastTake, lastTake.to) : 0;
  return (
    <div className={styles.appScene} data-full={!tall || undefined}>
      <div className={styles.appWindow} style={{ width: win.width, height: win.height }}>
        <img src={frameAt(take, shown)} alt="" width={win.width} height={win.height} style={{ display: "block" }} />
      </div>
      {part.kind === "custom" ? part.render(time) : null}
      {part.kind === "end" && !tall ? <WideEnd time={time} part={part} note={note} /> : null}
    </div>
  );
}

/** The end card of a desktop feature video. */
export function WideEnd({ time, part, note }: { time: number; part: Extract<Part, { kind: "end" }>; note: string }) {
  const closing = ease((time - part.from) / 450);
  return (
    <div className={styles.featureEnd} style={{ opacity: closing }}>
          <div className={styles.brand} style={{ opacity: ease((time - part.name) / 380), marginBottom: 30 }}>
            <AppLogo size={116} />
            <span style={{ fontSize: 100 }}>NeuVault</span>
          </div>
          <p className={styles.closeFree} style={{ opacity: ease((time - part.free) / 380) }}>Free to start</p>
          <p className={styles.featureEndSub} style={{ opacity: ease((time - part.free - 700) / 450) }}>Mac · Windows · iPhone · Android</p>
          <p className={styles.closeUrl} style={{ opacity: ease((time - part.free - 700) / 450), marginTop: 34 }}>neuvault.app</p>
          <p className={styles.closeNote} style={{ opacity: ease((time - part.free - 900) / 450) * 0.9 }}>{note}</p>
        </div>
  );
}

/** The end card of a tall short. */
export function TallEnd({ time, part, note }: { time: number; part: Extract<Part, { kind: "end" }>; note: string }) {
  const tail = ease((time - part.free - 700) / 450);
  return (
    <div className={styles.tallClose} style={{ opacity: ease((time - part.from) / 400) }}>
      <div className={styles.tallBrand} style={{ opacity: ease((time - part.name) / 380) }}>
        <AppLogo size={190} />
        <strong>NeuVault</strong>
      </div>
      <p className={styles.tallFree} style={{ opacity: ease((time - part.free) / 380) }}>Free to start</p>
      <div className={styles.tallPlatforms} style={{ opacity: tail }}>
        {["Mac", "Windows", "iPhone", "Android"].map((platform) => <span key={platform}>{platform}</span>)}
      </div>
      <p className={styles.tallUrl} style={{ opacity: tail }}>neuvault.app</p>
      <p className={styles.tallNote} style={{ opacity: tail * 0.9 }}>{note}</p>
    </div>
  );
}
