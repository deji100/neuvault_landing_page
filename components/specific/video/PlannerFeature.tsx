import { Check, FileQuestion, Folder, Mail, Monitor } from "lucide-react";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, ease, FeatureScene, LEAD, lineStart, partAt, sceneLength, spoken, spot, TallEnd, timed, type Part, type Take, type Timed } from "./featureKit";
import PanShot, { FAR_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import styles from "./video.module.css";

/**
 * The "NeuVault Planner" feature video. It opens on a drawn to-do list whose
 * task has lost its file, then the picture is a take filmed from the real
 * desktop app, in beats the length of each spoken phrase.
 */
const TAKE: Take = { dir: "/video-studio/takes/planner-hd", fps: 30, frames: 1414 };
const NOTE = "Asking Nova uses AI, which sends your plan online to be processed.";
/** Where each spoken phrase starts in the take, in seconds (film-rig/marks-planner.json). */
const M = { attached: 0.781, oneLine: 7.091, waiting: 13.372, views: 23.82, nova: 39.257 };
const EARLY = 0.13;

/** The hook: a task on a list, and nowhere to find the file it needs. */
function Hook({ time, voice }: { time: number; voice: FeatureVoice }) {
  const needs = ease((time - spoken(voice, 0, 5)) / 400);
  const places = [9, 10, 11].map((word, index) => ease((time - spoken(voice, 0, word) + 250 - index * 40) / 320));
  const PLACES = [[Folder, "Downloads"], [Mail, "Email"], [Monitor, "Desktop"]] as const;
  return (
    <div className={styles.plannerHook}>
      <div className={styles.todoPaper}>
        <h5>To do</h5>
        <p data-on={needs > 0.5 || undefined}><i />Renew the car insurance</p>
        <p><i />Pay the studio invoice</p>
        <p><i><Check size={22} /></i><s>Book the dentist</s></p>
        <p><i />Call the landlord</p>
      </div>
      <div className={styles.todoLost} style={{ opacity: needs }}>
        <span><FileQuestion size={74} strokeWidth={1.3} /></span>
        <strong>Where is the policy?</strong>
        <div>
          {PLACES.map(([Icon, label], index) => (
            <em key={label} style={{ opacity: places[index], transform: `translateY(${(1 - places[index]) * 12}px)` }}><Icon size={26} />{label}?</em>
          ))}
        </div>
      </div>
    </div>
  );
}

function opening(voice: FeatureVoice): Part[] {
  return [
    { kind: "custom", from: 0, render: (time) => <Hook time={time} voice={voice} /> },
    { kind: "take", from: lineStart(voice, 1), a: M.attached - EARLY },      // a task, with its note and its files
    { kind: "take", from: lineStart(voice, 2), a: M.oneLine - EARLY },       // typed in one line; it lands on Friday
  ];
}
const endPart = (voice: FeatureVoice, line: number): Part => ({ kind: "end", from: lineStart(voice, line), name: spoken(voice, line, 0), free: spoken(voice, line, 1) });

const full = FEATURE_VOICE.planner;
const FULL = full ? timed([
  ...opening(full),
  { kind: "take", from: lineStart(full, 3), a: M.waiting - EARLY },          // Plan from reminders; one is planned, ticket attached
  { kind: "take", from: lineStart(full, 4), a: M.views - EARLY },            // Agenda, Week, Month, Board; a card dragged
  { kind: "take", from: lineStart(full, 5), a: M.nova - EARLY },             // Nova: three changes, confirmed together
  endPart(full, 6),
], sceneLength(full)) : [];

// ---- The short: a tall frame travelling over the same pictures ----
function shortKeys(voice: FeatureVoice, parts: Array<Timed<Part>>): CameraKey[] {
  const [hook, attached, oneLine, waiting, views, nova] = parts;
  return [
    [0, 640, 520, 1.3],                                         // the list
    [spoken(voice, 0, 5), 660, 520, 1.34],
    [hook.to - 500, 1290, 540, 1.34],                           // across to the missing file
    [hook.to - 1, 1300, 540, 1.36],
    [attached.from, ...spot(760, 440), 1.24],                   // cut: the Planner; a task is opened
    [attached.from + 1500, ...spot(640, 470), 1.44],            // its title and note
    [attached.from + 2900, ...spot(1040, 400), 1.5],            // its files
    [attached.to - 1, ...spot(1050, 400), 1.52],
    [oneLine.from, ...spot(1290, 330), 1.5],                    // cut: the one-line box, as it is typed
    [oneLine.from + 4100, ...spot(1290, 330), 1.5],
    [oneLine.from + 5000, ...spot(715, 520), 1.5],              // to the day it landed on
    [oneLine.to - 1, ...spot(715, 540), 1.56],
    [waiting.from, ...spot(1270, 200), 1.5],                    // cut: Plan from reminders, and its list
    [waiting.from + 2700, ...spot(1270, 220), 1.5],
    [waiting.to - 300, ...spot(1010, 330), 1.5],                // to the reminder now on the plan, ticket attached
    [waiting.to - 1, ...spot(1010, 330), 1.5],
    [views.from, ...spot(560, 300), 1.3],                       // cut: the four views, one after another
    [views.from + 3900, ...spot(560, 300), 1.3],
    [views.to, ...spot(600, 280), 1.5],                         // in on the card being dragged
    [nova.from - 1, ...spot(600, 280), 1.5],
    [nova.from, ...spot(1310, 520), 1.42],                      // cut: Nova's changes, and the confirm
    [nova.to, ...spot(1320, 600), 1.5],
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

export const PLANNER_FEATURE: SceneEntry[] = full
  ? [{ name: "NeuVault Planner", Scene: WideScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
export const PLANNER_FEATURE_SHORT: SceneEntry[] = full
  ? [{ name: "NeuVault Planner", Scene: TallScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
