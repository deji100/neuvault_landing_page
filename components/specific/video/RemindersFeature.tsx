import { Bell, FileText } from "lucide-react";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, ease, FeatureScene, LEAD, lineStart, partAt, sceneLength, spoken, spot, TallEnd, timed, type Part, type Take, type Timed } from "./featureKit";
import PanShot, { FAR_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import styles from "./video.module.css";

/**
 * The "NeuVault Reminders" feature video. The picture is a take filmed from the
 * real desktop app on a sample vault, in beats the length of each spoken phrase,
 * so it plays at normal speed. Two cuts of the same material: the desktop video
 * (every line) and the tall short (the opening, how it works, the five notices,
 * the close).
 */
const TAKE: Take = { dir: "/video-studio/takes/reminders-hd", fps: 30, frames: 1889 };
const NOTE = "Finding dates uses AI, which sends the document online to be processed.";
/** Where each spoken phrase starts in the take, in seconds (film-rig/marks-reminders.json). */
const M = { hook: 8.965, finds: 17.144, sets: 22.149, kinds: 25.033, own: 34.27, view: 43.668, doc: 52.292, actions: 57.593 };
const EARLY = 0.13;
const NOTICES = [["A month before", "Jan 4"], ["Two weeks before", "Jan 20"], ["Two days before", "Feb 1"], ["A day before", "Feb 2"], ["On the day", "Feb 3"]];

/** The five notices, lighting as they are named, over the list. */
function ladder(voice: FeatureVoice, line: number): Part {
  const from = lineStart(voice, line);
  const at = [5, 8, 11, 14, 19].map((word) => spoken(voice, line, word));
  return {
    kind: "custom", from, under: M.finds + 0.4,
    render: (time) => {
      const on = ease((time - from) / 450);
      return (
        <div className={styles.ladder} style={{ opacity: on }}>
          <div className={styles.ladderCard} style={{ transform: `translateY(${(1 - on) * 20}px)` }}>
            <div className={styles.ladderDoc}>
              <span><FileText size={34} /></span>
              <div><strong>Car insurance policy</strong><em>Renews February 3</em></div>
            </div>
            <div className={styles.ladderRow}>
              <i className={styles.ladderLine} />
              <i className={styles.ladderLine} style={{ background: "#ffb340", transform: `scaleX(${Math.max(0, Math.min(1, (time - at[0]) / (at[4] - at[0])))})` }} />
              {NOTICES.map(([label, date], index) => {
                const lit = ease((time - at[index]) / 320);
                return (
                  <div key={label} className={styles.ladderStep} data-due={index === 4 || undefined} style={{ opacity: 0.28 + lit * 0.72 }}>
                    <span style={{ transform: `scale(${0.7 + lit * 0.3})` }}><Bell size={30} /></span>
                    <strong>{label}</strong>
                    <em>{date}</em>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    },
  };
}
/** The parts shared by both cuts: the hook, the dates found, and the five notices. */
function opening(voice: FeatureVoice): Part[] {
  return [
    { kind: "take", from: 0, a: M.hook - LEAD / 1000 - 0.07 },                    // the policy open; the cursor goes to the date found in it
    { kind: "take", from: lineStart(voice, 1), a: M.finds - EARLY },              // the list, and its "AI detected" marks
    { kind: "take", from: spoken(voice, 1, 13) - 120, a: M.sets - EARLY },        // "and sets up a reminder": a countdown
    { kind: "take", from: spoken(voice, 1, 19) - 120, a: M.kinds - EARLY },       // "an expiry, a renewal, a payment due, even an event"
    ladder(voice, 2),
  ];
}
const endPart = (voice: FeatureVoice, line: number): Part => ({ kind: "end", from: lineStart(voice, line), name: spoken(voice, line, 0), free: spoken(voice, line, 1) });

const full = FEATURE_VOICE.reminders;
const FULL = full ? timed([
  ...opening(full),
  { kind: "take", from: lineStart(full, 3), a: M.own - EARLY },                   // your own: a date picked, then the repeat choices
  { kind: "take", from: lineStart(full, 4), a: M.view - EARLY },                  // a reminder opens its document…
  { kind: "take", from: lineStart(full, 4) + 1500, a: M.doc },                    // …and the document itself
  { kind: "take", from: lineStart(full, 5), a: M.actions - EARLY },               // calendar, Planner, done
  endPart(full, 6),
], sceneLength(full)) : [];

// ---- The short: a tall frame travelling over the same pictures ----
const NOTICE_X = [381, 670, 960, 1250, 1539];
function shortKeys(voice: FeatureVoice, parts: Array<Timed<Part>>): CameraKey[] {
  const [hook, finds, sets, kinds, steps, own, view, doc, actions] = parts;
  const at = [5, 8, 11, 14, 19].map((word) => spoken(voice, 2, word));
  return [
    [0, ...spot(520, 420), 1.32],                              // the policy's first page
    [hook.to - 600, ...spot(1150, 420), 1.6],                  // across to its renewal date, and the date NeuVault found
    [hook.to - 1, ...spot(1170, 420), 1.62],
    [finds.from, ...spot(600, 480), 1.5],                      // cut: the reminders and their "AI detected" marks
    [finds.to - 200, ...spot(640, 480), 1.5],
    [sets.to - 200, ...spot(1180, 480), 1.5],                  // along to the countdown
    [kinds.from + 700, ...spot(640, 480), 1.5],                // back along the reminders, one kind after another
    [kinds.to - 1, ...spot(660, 480), 1.5],
    [steps.from, 520, 470, 1.45],                              // cut: the policy and its notices
    ...at.map((time, index): CameraKey => [time + 120, NOTICE_X[index], 500, 1.8]),
    [steps.to - 1, NOTICE_X[4], 500, 1.95],
    [own.from, ...spot(800, 430), 1.34],                       // cut: the document's Reminders window
    [own.from + 2200, ...spot(800, 620), 1.4],                 // down to the date, then the repeat choices
    [own.to - 1, ...spot(790, 640), 1.42],
    [view.from, ...spot(760, 330), 1.5],                       // cut: a reminder, and its View button
    [view.to - 1, ...spot(800, 330), 1.5],
    [doc.from, ...spot(600, 400), 1.3],                        // cut: the document it opens
    [doc.to - 1, ...spot(600, 430), 1.34],
    [actions.from, ...spot(1010, 330), 1.5],                   // cut: calendar, Planner, done
    [actions.to, ...spot(1100, 330), 1.56],
  ];
}
// The short is the whole video, filmed tall.
const SHORT_KEYS = full && FULL.length ? shortKeys(full, FULL) : [];

const WideScene = ({ time }: { time: number }) => <FeatureScene time={time} parts={FULL} take={TAKE} note={NOTE} />;
const TallScene = ({ time }: { time: number }) => {
  const part = partAt(FULL, time);
  return (
    <>
      <PanShot time={time} keys={SHORT_KEYS} minZoom={FAR_ZOOM}><FeatureScene time={time} parts={FULL} take={TAKE} note={NOTE} tall /></PanShot>
      {part.kind === "end" ? <TallEnd time={time} part={part} note={NOTE} /> : null}
    </>
  );
};

export const REMINDERS_FEATURE: SceneEntry[] = full
  ? [{ name: "NeuVault Reminders", Scene: WideScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
export const REMINDERS_FEATURE_SHORT: SceneEntry[] = full
  ? [{ name: "NeuVault Reminders", Scene: TallScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
