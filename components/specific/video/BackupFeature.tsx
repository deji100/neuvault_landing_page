import { Laptop, Smartphone } from "lucide-react";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, ease, FeatureScene, LEAD, lineStart, partAt, sceneLength, spoken, spot, TallEnd, timed, type Part, type Take, type Timed } from "./featureKit";
import PanShot, { FAR_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import styles from "./video.module.css";

/**
 * The "NeuVault Backup & Restore" feature video. It opens on a drawn new laptop
 * and new phone with nothing on them; then the picture is two takes filmed from
 * the real desktop app, joined into one: device A makes a Recovery Key and an
 * encrypted backup of the sample vault, and device B, empty, is asked for the
 * key before it will restore that backup.
 */
const TAKE: Take = { dir: "/video-studio/takes/backup-hd", fps: 30, frames: 1207 };
const NOTE = "Backups are made and encrypted on your device. NeuVault's servers are not involved.";
/** Where each spoken phrase starts in the joined take, in seconds (film-rig/marks-backup.json; device B starts at 32.433). */
const M = { yours: 0.767, places: 6.808, key: 10.331, safe: 17.762, encrypted: 26.409, restore: 32.433 + 0.927 };
const EARLY = 0.13;

/** The hook: a new laptop and a new phone, and nothing on either. */
function Hook({ time, voice }: { time: number; voice: FeatureVoice }) {
  const phone = ease((time - spoken(voice, 0, 2)) / 400);
  const where = ease((time - spoken(voice, 0, 6)) / 400);
  return (
    <div className={styles.newHook}>
      <div className={styles.newDevice}><Laptop size={330} strokeWidth={0.8} /><em>New laptop</em></div>
      <div className={styles.newDevice} style={{ opacity: phone, transform: `translateY(${(1 - phone) * 18}px)` }}><Smartphone size={210} strokeWidth={0.9} /><em>New phone</em></div>
      <p style={{ opacity: where }}>0 files</p>
    </div>
  );
}

const full = FEATURE_VOICE.backup;
const FULL = full ? timed([
  { kind: "custom", from: 0, render: (time) => <Hook time={time} voice={full} /> },
  { kind: "take", from: lineStart(full, 1), a: M.yours - EARLY },              // Settings, then the Backup screen
  { kind: "take", from: lineStart(full, 2), a: M.encrypted - EARLY },          // a backup being made, step by step
  { kind: "take", from: spoken(full, 2, 12) - 120, a: M.places - EARLY },      // Google Drive, iCloud, or any folder
  { kind: "take", from: lineStart(full, 3), a: M.key - EARLY },                // the Recovery Key is generated
  { kind: "take", from: lineStart(full, 4), a: M.restore - EARLY },            // a new device: the backup, then the key
  { kind: "take", from: lineStart(full, 5), a: M.safe - EARLY },               // save it somewhere secure
  { kind: "end", from: lineStart(full, 6), name: spoken(full, 6, 0), free: spoken(full, 6, 1) },
] as Part[], sceneLength(full)) : [];

// ---- The short: the whole video, filmed tall ----
function shortKeys(voice: FeatureVoice, parts: Array<Timed<Part>>): CameraKey[] {
  const [hook, yours, encrypted, places, key, restore, safe] = parts;
  return [
    [0, 720, 480, 1.3],                                         // the new laptop
    [spoken(voice, 0, 2) + 400, 1240, 520, 1.3],                // the new phone
    [hook.to - 1, 960, 560, 1.12],                              // and nothing on either
    [yours.from, ...spot(900, 430), 1.2],                       // cut: Settings
    [yours.from + 2700, ...spot(920, 440), 1.34],               // to Backup
    [yours.to - 1, ...spot(908, 480), 1.4],                     // its screen opens
    [encrypted.from, ...spot(912, 500), 1.5],                   // cut: the backup being made
    [encrypted.to - 1, ...spot(912, 520), 1.54],
    [places.from, ...spot(908, 400), 1.5],                      // cut: where it can go
    [places.to - 1, ...spot(908, 380), 1.5],
    [key.from, ...spot(908, 560), 1.42],                        // cut: setting up the key
    [key.from + 2600, ...spot(906, 500), 1.72],                 // in on the key itself
    [key.to - 1, ...spot(906, 500), 1.76],
    [restore.from, ...spot(908, 560), 1.42],                    // cut: another device, Restore backup
    [restore.from + 2400, ...spot(906, 495), 1.72],             // "Recovery Key required"
    [restore.to - 1, ...spot(906, 500), 1.76],
    [safe.from, ...spot(906, 500), 1.72],                       // cut: save it somewhere secure
    [safe.to, ...spot(960, 520), 1.76],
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
  ? [{ name: "NeuVault Backup & Restore", Scene, duration: sceneLength(full), voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : []);
export const BACKUP_FEATURE = entry(WideScene);
export const BACKUP_FEATURE_SHORT = entry(TallScene);
