/* eslint-disable @next/next/no-img-element */
import { AiVoicePhone } from "./AiVoicePhone";
import type { Exchange, Spoken } from "./AiVoicePanel";
import cues from "./aiTourCues.json";
import cutCues from "./aiTourCutCues.json";
import { frameAt, TallEnd, WideEnd, type Part, type Take } from "./featureKit";
import type { SceneEntry } from "./shorts";
import type { CaptionWord } from "./WordCaption";
import styles from "./video.module.css";

/**
 * "NeuVault + ChatGPT and Claude", by voice, the full tour: 24 exchanges that use nearly every
 * tool an AI app has in NeuVault (FEATURE_VIDEO_SCRIPTS.md 7c). The real desktop app, filmed while
 * the rig made each call as its request ended, sits beside a phone showing the AI app's voice
 * screen with the conversation on it. The voices are recorded lines, not either product's.
 */
const NOTE = "Simulated voice screen. ChatGPT and Claude are named for compatibility only; NeuVault is not affiliated with OpenAI or Anthropic.";
/** The tall closing card has room for one short line under the address. */
const NOTE_TALL = "Simulated voice screen. Not affiliated with OpenAI or Anthropic.";
const POLICY = { name: "Car insurance policy 2026-27.pdf", where: "PDF · Insurance · Vehicle Insurance Record" };

/** What is said, as it appears in the chat, and what NeuVault did. */
export const TOUR: Exchange[] = [
  { you: "Find my car insurance policy.", ai: "Found it. It's in Insurance, and it renews on February third.", did: "Found in your vault", file: POLICY },
  { you: "What does it cover?", ai: "Accidental damage, fire and theft, with a courtesy car for up to twenty-one days.", did: "Read the document" },
  { you: "Open it in NeuVault.", ai: "It's open.", did: "Opened in NeuVault" },
  { you: "Send me the file.", ai: "Here it is.", did: "File sent", file: { name: POLICY.name, where: "PDF · the original file" } },
  { you: "How many insurance documents do I have?", ai: "Four. Car, home, travel and health.", did: "Counted in your vault" },
  { you: "Save that cover summary as a PDF.", ai: "Saved. NeuVault filed it under Insurance.", did: "Saved as a PDF · Insurance" },
  { you: "Save the link I just pasted.", ai: "Saved. NeuVault is organizing it.", did: "Link saved", link: { title: "Tire - Wikipedia", url: "en.wikipedia.org/wiki/Tire" } },
  { you: "Make a spreadsheet of my running costs, and save it.", ai: "Done. It's in your vault.", did: "Spreadsheet saved" },
  { you: "Convert my service history note to Word.", ai: "Converted. The Word file is next to the note.", did: "Converted to Word" },
  { you: "Remind me a month before the policy renews.", ai: "Done. You'll be reminded on January third.", did: "Reminder set · Jan 3" },
  { you: "What reminders do I have coming up?", ai: "Three. The registration on the fifteenth, the service on the twentieth, and the insurance in January.", did: "3 reminders" },
  { you: "Mark the registration one done.", ai: "Marked done.", did: "Reminder marked done" },
  { you: "Add a task for Friday to compare quotes, and attach the policy.", ai: "Added for Friday, with the policy attached.", did: "Task added · 1 file attached" },
  { you: "What car tasks are on my planner this week?", ai: "Two. Book the service on Wednesday, and compare quotes on Friday.", did: "2 car tasks this week" },
  { you: "Move compare quotes to Monday, and make it high priority.", ai: "Moved to Monday, high priority.", did: "Moved to Monday · High priority" },
  { you: "Move book the service to Done.", ai: "Moved to Done.", did: "Moved to Done" },
  { you: "Open my car map, and add the policy to it.", ai: "Added. Your car map is open in NeuVault.", did: "Added to My car · map opened" },
  { you: "Add a note with questions for the garage, and connect it to the service history.", ai: "Added, with five questions, and connected.", did: "Note added · 1 line drawn" },
  { you: "Add what the garage found last time to that note.", ai: "Done. I've added the four findings from September.", did: "Note updated" },
  { you: "Group the insurance cards, and tidy them up.", ai: "Grouped and tidied.", did: "Cards grouped · map tidied" },
  { you: "Put the registration next to the policy.", ai: "Moved.", did: "Card moved" },
  { you: "Save the garage note to my vault.", ai: "Saved.", did: "Note saved to your vault" },
  { you: "Rename the map to My car 2027.", ai: "Renamed.", did: "Map renamed" },
  { you: "Open the car video next to my service history note, in split screen.", ai: "Opened, side by side.", did: "Split screen opened" },
];

type TourCues = { src: string; total: number; take: string; frames: number; marks: number[]; endName: number; endFree: number; narration: CaptionWord[]; beats: Array<{ from: number; you: number[]; ai: number[]; dur: number; n?: number }> };

/** Tall: the part of the app each exchange happens in: centre x, centre y (app pixels) and scale. Keyed by exchange number. */
const WHOLE: [number, number, number] = [800, 500, 0.675];
const FOCUS: Record<number, [number, number, number]> = {
  1: [570, 330, 1], 2: [570, 330, 1], 3: [800, 500, 0.92], 4: [800, 500, 0.92], 5: [760, 400, 0.9],                // find, read, open, file, count
  6: [570, 330, 1], 7: [600, 350, 1], 8: [840, 430, 0.8], 9: [600, 330, 1],                                        // the four saves
  10: [900, 430, 0.8], 11: [900, 430, 0.8], 12: [900, 430, 0.8],                                                   // reminders
  13: [700, 430, 0.95], 14: [700, 430, 0.95], 15: [760, 430, 0.9], 16: [800, 440, 0.82],                           // planner
  17: [800, 520, 0.9], 18: [800, 480, 0.95], 19: [800, 500, 0.95], 20: [800, 500, 0.9], 21: [800, 520, 0.9], 22: [800, 500, 0.95], 23: [800, 500, 0.72],   // the map
};
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const APP = { left: 24, top: 100, width: 1408, height: 880 };

/** One video from a cue file: every exchange (the full tour) or a chosen few (the short cut). */
function build(cues: TourCues, name: string) {
  const take: Take = { dir: `/video-studio/takes/${cues.take}`, fps: 30, frames: cues.frames };
  const spoken: Spoken[] = cues.beats.map((beat) => ({ you: beat.you as [number, number], ai: beat.ai as [number, number] }));
  const numbers = cues.beats.map((beat, i) => beat.n ?? i + 1);
  const exchanges = numbers.map((n) => TOUR[n - 1]);
  const end: Extract<Part, { kind: "end" }> = { kind: "end", from: cues.endName - 140, name: cues.endName, free: cues.endFree };
  /** The take plays at normal speed inside each exchange, and holds between them. */
  const takeTime = (time: number) => {
    const index = cues.beats.findLastIndex((beat) => time >= beat.from);
    return index < 0 ? cues.marks[0] : cues.marks[index] + Math.min(time - cues.beats[index].from, cues.beats[index].dur) / 1000;
  };
  const focusAt = (time: number) => {
    const index = Math.max(0, cues.beats.findLastIndex((beat) => time >= beat.from));
    const to = FOCUS[numbers[index]] ?? WHOLE, from = index === 0 ? to : FOCUS[numbers[index - 1]] ?? WHOLE;
    const k = ease((time - cues.beats[index].from) / 500);
    return [0, 1, 2].map((n) => from[n] + (to[n] - from[n]) * k);
  };
  const Wide = ({ time }: { time: number }) => (
    <div className={styles.voiceScene}>
      <div className={styles.voiceApp} style={APP}>
        <img src={frameAt(take, takeTime(time))} alt="" width={APP.width} height={APP.height} style={{ display: "block" }} />
      </div>
      <AiVoicePhone time={time} spoken={spoken} exchanges={exchanges} layout="wide" />
      {time >= end.from ? <WideEnd time={time} part={end} note={NOTE} /> : null}
    </div>
  );
  const Tall = ({ time }: { time: number }) => {
    const [cx, cy, s] = focusAt(time);
    return (
      <div className={styles.aiTall}>
        <div className={styles.aiTallApp}>
          <img src={frameAt(take, takeTime(time))} alt="" style={{ position: "absolute", width: 1600 * s, height: 1000 * s, left: 540 - cx * s, top: 455 - cy * s, maxWidth: "none" }} />
        </div>
        <AiVoicePhone time={time} spoken={spoken} exchanges={exchanges} layout="tall" />
        {time >= end.from ? <TallEnd time={time} part={end} note={NOTE_TALL} /> : null}
      </div>
    );
  };
  /** Captions for the narrator only: the conversation is on the phone as it is spoken. */
  const words: CaptionWord[] = cues.narration.filter((word) => word.from < cues.endName).map((word) => ({ text: word.text, from: word.from, to: word.to }));
  const entry = (Scene: (props: { time: number }) => React.ReactNode): SceneEntry[] => [{ name, Scene, duration: cues.total, voice: { src: cues.src, startsAt: 0 }, captions: [], words }];
  return { wide: entry(Wide), tall: entry(Tall) };
}

const full = build(cues as TourCues, "NeuVault + ChatGPT and Claude (voice, full tour)");
const cut = build(cutCues as TourCues, "NeuVault + ChatGPT and Claude (voice, one-minute cut)");
export const AITOUR_FEATURE = full.wide;
export const AITOUR_FEATURE_SHORT = full.tall;
export const AITOUR_CUT_FEATURE = cut.wide;
export const AITOUR_CUT_FEATURE_SHORT = cut.tall;
