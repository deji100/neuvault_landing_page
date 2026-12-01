import DownloadsScene, { DOWNLOADS_MARKS as D } from "./DownloadsScene";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, FeatureScene, LEAD, lineStart, partAt, sceneLength, spoken, spot, TallEnd, timed, type Part, type Take, type Timed } from "./featureKit";
import PanShot, { FAR_ZOOM, MIN_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import { VOICE } from "./voiceCues";

/**
 * The "NeuVault Organization" feature video. It opens on the crowded Downloads
 * folder (drawn; the same scene as the intro video), then the picture is a take
 * filmed from the real desktop app on a sample vault of 382 files.
 */
const TAKE: Take = { dir: "/video-studio/takes/organization-hd", fps: 30, frames: 2266 };
const NOTE = "Organizing with AI and asking Nova send the item online to be processed.";
/**
 * Where each spoken phrase starts in the take, in seconds (film-rig/marks-organization.json).
 * The take was filmed in beats the length of each phrase, so it plays at normal speed.
 */
const M = { groups: 0.922, add: 6.35, folder: 10.906, name: 20.047, place: 24.09, scan: 36.817, find: 47.338, inbox: 56.6, original: 71.364 };
/** A picture comes on a beat before its phrase; the take is entered that much early too. */
const EARLY = 0.13;

/**
 * The Downloads scene was timed to the intro video's first line, which begins
 * with the same ten words. Each of those words here is matched to the same word
 * there, so the search is typed and comes back empty on the same syllables.
 */
function downloadsTime(voice: FeatureVoice, time: number) {
  const old = VOICE[1];
  const pins = voice.lines[0].slice(0, 10).map((word, index): [number, number] => [LEAD + word.from, D.lead + (old?.words[index]?.from ?? word.from)]);
  if (time <= pins[0][0]) return pins[0][1] - (pins[0][0] - time);
  for (let i = 1; i < pins.length; i += 1) {
    if (time <= pins[i][0]) { const [a, b] = [pins[i - 1], pins[i]]; return a[1] + ((time - a[0]) / Math.max(1, b[0] - a[0])) * (b[1] - a[1]); }
  }
  const last = pins[pins.length - 1];
  return last[1] + (time - last[0]);
}

/** The parts shared by both cuts: the hook, adding files, and what AI gives each one. */
function opening(voice: FeatureVoice): Part[] {
  return [
    { kind: "custom", from: 0, render: (time) => <DownloadsScene time={downloadsTime(voice, time)} /> },
    { kind: "take", from: lineStart(voice, 1), a: M.groups - EARLY },             // "organizes your files": every group, with its counts
    { kind: "take", from: spoken(voice, 1, 6) - 120, a: M.add - EARLY },          // "Add a file or a link": Home
    { kind: "take", from: spoken(voice, 1, 12) - 120, a: M.folder - EARLY },      // "or point it at a folder": auto-import
    { kind: "take", from: lineStart(voice, 2), a: M.name - EARLY },               // a clear name and a short summary
    { kind: "take", from: spoken(voice, 2, 10) - 120, a: M.place - EARLY },       // "and the right folder": where it was filed
  ];
}
const endPart = (voice: FeatureVoice, line: number): Part => ({ kind: "end", from: lineStart(voice, line), name: spoken(voice, line, 0), free: spoken(voice, line, 1) });

const full = FEATURE_VOICE.organization;
const FULL = full ? timed([
  ...opening(full),
  { kind: "take", from: lineStart(full, 3), a: M.scan - EARLY },                  // a scan, filed the same way
  { kind: "take", from: lineStart(full, 4), a: M.find - EARLY },                  // asked for in plain words: Nova finds it, and it opens
  // Nova's answer takes a moment, so the document it opens is given a second of the next line.
  { kind: "take", from: lineStart(full, 5) + 1100, a: M.inbox + 0.5 },           // the Inbox
  { kind: "take", from: lineStart(full, 6), a: M.original - EARLY },              // the original, as it was
  endPart(full, 7),
], sceneLength(full)) : [];

// ---- The short: a tall frame travelling over the same pictures ----
const Z = MIN_ZOOM;
function hookKeys(): CameraKey[] {
  return [
    [0, 1000, 540, Z], [D.toSearch, 1000, 540, Z],
    [D.click - 150, 1640, 500, 1.96], [D.results, 1640, 500, 1.96],
    [D.results + 500, 1076, 540, Z], [D.clear + 4000, 1076, 540, Z],
  ];
}
function appKeys(parts: Array<Timed<Part>>): CameraKey[] {
  const [, groups, add, folder, name, place, scan, find, inbox, original] = parts;
  return [
    [groups.from, ...spot(620, 470), 1.34],                 // across the groups
    [groups.to - 1, ...spot(1220, 470), 1.34],
    [add.from, ...spot(880, 560), 1.45],                    // cut: Home, on the import button
    [add.to - 1, ...spot(900, 600), 1.5],
    [folder.from, ...spot(760, 400), 1.34],                 // cut: the auto-import window
    [folder.to - 1, ...spot(700, 380), 1.45],
    [name.from, ...spot(700, 240), 1.45],                   // cut: the document's name and summary
    [name.to - 300, ...spot(780, 260), 1.5],
    [place.from + 700, ...spot(1010, 440), 1.5],            // along to the folder it was filed in
    [place.to - 1, ...spot(1020, 440), 1.54],
    [scan.from, ...spot(600, 380), 1.3],                    // cut: the scanned passport
    [scan.to - 1, ...spot(600, 440), 1.34],
    [find.from, ...spot(900, 780), 1.3],                    // cut: the question, in Nova's box
    [find.from + 1300, ...spot(945, 470), 1.1],            // up to its answer and the file it found
    [find.to - 400, ...spot(945, 500), 1.14],
    [find.to + 400, ...spot(800, 330), 1.3],                // the document it opens
    [inbox.from - 1, ...spot(800, 330), 1.3],
    [inbox.from, ...spot(640, 260), 1.4],                   // cut: the Inbox, and what waits in it
    [inbox.to - 1, ...spot(1180, 200), 1.4],                // along to "Organize all with AI"
    [original.from, ...spot(600, 380), 1.3],                // cut: the original
    [original.to, ...spot(600, 450), 1.36],
  ];
}
const HOOK_KEYS = hookKeys();
// The short is the whole video, filmed tall.
const APP_KEYS = FULL.length ? appKeys(FULL) : [];

const WideScene = ({ time }: { time: number }) => <FeatureScene time={time} parts={FULL} take={TAKE} note={NOTE} />;
const TallScene = ({ time }: { time: number }) => {
  const part = partAt(FULL, time);
  if (part.kind === "custom" && full) {
    const then = downloadsTime(full, time);
    return <PanShot time={then} keys={HOOK_KEYS}><DownloadsScene time={then} /></PanShot>;
  }
  return (
    <>
      <PanShot time={time} keys={APP_KEYS} minZoom={FAR_ZOOM}><FeatureScene time={time} parts={FULL} take={TAKE} note={NOTE} tall /></PanShot>
      {part.kind === "end" ? <TallEnd time={time} part={part} note={NOTE} /> : null}
    </>
  );
};

export const ORGANIZATION_FEATURE: SceneEntry[] = full
  ? [{ name: "NeuVault Organization", Scene: WideScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
export const ORGANIZATION_FEATURE_SHORT: SceneEntry[] = full
  ? [{ name: "NeuVault Organization", Scene: TallScene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
