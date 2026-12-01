import CaptureDemo from "@/components/specific/home/CaptureDemo";
import { CAPTURE_TIMELINE as D } from "@/components/specific/home/capture/captureTimeline";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 3: organizing. The website's capture tour (the real desktop screens),
 * played at the pace of the voiceover (vo-3): each spoken phrase is pinned to
 * the moment of the tour it describes, and the tour runs faster or slower
 * between those pins.
 */
const voice = VOICE[3];
const LEAD = 900;
const TAIL = 2500;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 Add 1 a 2 file 3 or 4 point 5 it 6 at 7 a 8 folder 9 AI 10 names 11 it 12 summarizes 13 it
// 14 and 15 files 16 it 17 where 18 it 19 belongs 20 Your 21 original 22 stays 23 untouched
export const ORGANIZE_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const ORGANIZE_DURATION = LEAD + (voice?.duration ?? 8600) + TAIL;
export const ORGANIZE_CAPTIONS = [
  { from: word(0, 120), to: word(9, 2500) - 80, text: "Add a file, or point it at a folder." },
  { from: word(9, 2500), to: word(20, 6500) - 80, text: "AI names it, summarizes it, and files it where it belongs." },
  { from: word(20, 6500), to: ORGANIZE_DURATION, text: "Your original stays untouched." },
];

/** [scene time, tour time]: the tour is at this moment when the scene is at that one. */
const PINS: Array<[number, number]> = [
  [0, 1500],                                   // the cursor is on its way to Home
  [word(0, 120), D.homeStart],                 // "Add a file": Home
  [word(3, 670), D.autoImportOpen],            // "or point it": the auto-import window opens
  [word(8, 1690), 3800],                       // "folder": the folder is chosen
  [word(9, 2500) - 250, 7200],                 // through Done and across to the Queue
  [word(9, 2500), D.queueStart],               // "AI": both files are in the Queue
  [word(12, 3550), D.pdfDone],                 // "summarizes": the policy is organized
  [word(14, 5000), D.pdfVault],                // "and files it": the Vault
  [word(17, 5540), D.policyGroupOpen],         // "where": Insurance opens
  [word(19, 5930), D.policySubgroupOpen],      // "belongs": Vehicle Insurance Record
  [word(20, 6500), D.docDetails],              // "Your original": the document's details
  [word(22, 7320), D.docPreview],              // "stays untouched": the document itself opens
  // From here the tour runs at its own speed: the preview scrolls to the end and back.
  [ORGANIZE_DURATION, D.docPreview + (ORGANIZE_DURATION - word(22, 7320))],
];

/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const ORGANIZE_MARKS = { lead: LEAD, add: word(0, 120), point: word(3, 670), folder: word(8, 1690), ai: word(9, 2500), summarizes: word(12, 3550), files: word(14, 5000), where: word(17, 5540), belongs: word(19, 5930), original: word(20, 6500), stays: word(22, 7320) };

export function tourTimeAt(time: number) {
  for (let i = 1; i < PINS.length; i += 1) {
    const [toScene, toTour] = PINS[i];
    if (time <= toScene) {
      const [fromScene, fromTour] = PINS[i - 1];
      return fromTour + ((time - fromScene) / Math.max(1, toScene - fromScene)) * (toTour - fromTour);
    }
  }
  return PINS[PINS.length - 1][1];
}

const WINDOW_SCALE = 0.94;

export default function OrganizeScene({ time }: { time: number }) {
  return (
    <div className={styles.appScene}>
      <div className={styles.appWindow} style={{ width: 1600 * WINDOW_SCALE, height: 1080 * WINDOW_SCALE }}>
        <CaptureDemo stageTime={tourTimeAt(time)} />
      </div>
    </div>
  );
}
