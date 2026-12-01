import { NotebookPen, PhoneOff } from "lucide-react";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, ease, FeatureScene, LEAD, lineStart, partAt, sceneLength, spoken, spot, TallEnd, timed, type Part, type Take, type Timed } from "./featureKit";
import PanShot, { FAR_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import styles from "./video.module.css";

/**
 * The "NeuVault Note & Voice" feature video. It opens on a drawn call that has
 * just ended beside an empty notepad; then the picture is a take filmed from
 * the real desktop app, in beats the length of each spoken phrase. The meeting
 * in it is made up: two recorded lines, and a note in the shape the app writes.
 */
const TAKE: Take = { dir: "/video-studio/takes/notevoice-hd", fps: 30, frames: 1252 };
const NOTE = "Transcribing a recording uses AI, which sends the audio online to be processed.";
/** Where each spoken phrase starts in the take, in seconds (film-rig/marks-notevoice.json). */
const M = { record: 0.7, note: 14.751, names: 21.433, play: 25.939, edit: 35.653 };
const EARLY = 0.13;

/** The hook: the call is over, and the notepad is empty. */
function Hook({ time, voice }: { time: number; voice: FeatureVoice }) {
  const ended = ease((time - spoken(voice, 0, 2) + 200) / 350);
  const who = ease((time - spoken(voice, 0, 3)) / 400);
  return (
    <div className={styles.callHook}>
      <div className={styles.callOver}>
        <div className={styles.callFaces}>
          {["M", "D", "A"].map((initial, index) => <span key={initial} style={{ opacity: 1 - ended * 0.6, background: ["#5e5ce6", "#30b0c7", "#ff9f0a"][index] }}>{initial}</span>)}
        </div>
        <strong style={{ opacity: ended }}><PhoneOff size={36} /> Call ended</strong>
      </div>
      <div className={styles.emptyPad} style={{ opacity: 0.35 + who * 0.65, transform: `translateY(${(1 - who) * 16}px) rotate(1.5deg)` }}>
        <h5><NotebookPen size={34} /> Meeting notes</h5>
        <i /><i /><i /><i />
        <em>Nothing written down.</em>
      </div>
    </div>
  );
}

const full = FEATURE_VOICE.notevoice;
const FULL = full ? timed([
  { kind: "custom", from: 0, render: (time) => <Hook time={time} voice={full} /> },
  { kind: "take", from: lineStart(full, 1), a: M.record - EARLY },           // the Record button, and meeting detection
  { kind: "take", from: lineStart(full, 2), a: M.note - EARLY },             // the note: each section as it is named
  { kind: "take", from: lineStart(full, 3), a: M.names - EARLY },            // the names said, and the speakers labeled
  { kind: "take", from: lineStart(full, 4), a: M.play - EARLY },             // playing; the transcript follows
  { kind: "take", from: lineStart(full, 5), a: M.edit - EARLY },             // edited, and saved
  { kind: "end", from: lineStart(full, 6), name: spoken(full, 6, 0), free: spoken(full, 6, 1) },
] as Part[], sceneLength(full)) : [];

// ---- The short: the whole video, filmed tall ----
function shortKeys(voice: FeatureVoice, parts: Array<Timed<Part>>): CameraKey[] {
  const [hook, record, note, names, play, edit] = parts;
  return [
    [0, 700, 500, 1.5],                                         // the call
    [spoken(voice, 0, 3), 760, 500, 1.5],
    [hook.to - 500, 1290, 520, 1.6],                            // across to the empty notepad
    [hook.to - 1, 1300, 520, 1.62],
    [record.from, ...spot(1180, 260), 1.5],                     // cut: Note & Voice, and its Record button
    [record.from + 1200, ...spot(1290, 200), 1.75],
    [record.from + 3600, ...spot(1300, 200), 1.78],
    [record.to - 300, ...spot(620, 200), 1.75],                 // along to meeting detection
    [record.to - 1, ...spot(620, 200), 1.75],
    [note.from, ...spot(520, 420), 1.86],                       // cut: the note, every section in view
    [note.to - 1, ...spot(520, 500), 1.9],
    [names.from, ...spot(500, 480), 2.1],                       // in on the speakers and what they said
    [names.to - 1, ...spot(490, 500), 2.16],
    [play.from, ...spot(1020, 700), 1.6],                       // cut: Play
    [play.from + 1300, ...spot(500, 480), 2.05],                // across to the line being followed
    [play.to - 1, ...spot(500, 490), 2.1],
    [edit.from, ...spot(560, 330), 1.9],                        // cut: the editor, as it is typed
    [edit.from + 2000, ...spot(570, 330), 1.9],
    [edit.to, ...spot(1290, 190), 1.75],                        // to Save note
  ];
}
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

const entry = (Scene: (props: { time: number }) => React.ReactNode): SceneEntry[] => (full
  ? [{ name: "NeuVault Note & Voice", Scene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : []);
export const NOTEVOICE_FEATURE = entry(WideScene);
export const NOTEVOICE_FEATURE_SHORT = entry(TallScene);
