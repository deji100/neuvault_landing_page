import { KeyRound, Laptop, Lock, Smartphone } from "lucide-react";
import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * The close of the full-length tall video: the whole of vo-8. Where your files
 * live and who holds the backup, then the name, the price of trying it and the
 * four platforms. Laid out for a tall frame; the spoken lines are on screen, so
 * there are no captions.
 */
const voice = VOICE[8];
const LEAD = 500;
const TAIL = 2600;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
export const CLOSE_TALL_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const CLOSE_TALL_DURATION = LEAD + (voice?.duration ?? 9500) + TAIL;
const T = {
  files: word(0, 90), backups: word(6, 2240), key: word(10, 3500), name: word(13, 5000), free: word(14, 5980),
  platforms: [word(18, 6910), word(19, 7260), word(20, 7900), word(22, 8680)],
};
const PLATFORMS = ["Mac", "Windows", "iPhone", "Android"];

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 400) => ease((time - at) / span);
const up = (k: number, by = 20) => `translateY(${(1 - k) * by}px)`;

export default function CloseTall({ time }: { time: number }) {
  const toName = ease((time - T.name + 300) / 500);
  const files = rise(time, T.files);
  const backups = rise(time, T.backups);
  const key = rise(time, T.key, 360);
  const name = rise(time, T.name);
  const free = rise(time, T.free);
  const end = rise(time, T.platforms[3] + 450, 500);
  return (
    <div className={styles.tallClose}>
      {toName < 1 ? (
        <div className={styles.tallPromise} style={{ opacity: 1 - toName }}>
          <div className={styles.tallDevices} style={{ opacity: files, transform: up(files) }}>
            <Laptop size={300} strokeWidth={1} />
            <Smartphone size={190} strokeWidth={1.1} />
            <span><Lock size={64} /></span>
          </div>
          <p style={{ opacity: files, transform: up(files) }}>Your files stay<br />on your devices,</p>
          <div className={styles.tallBackup} style={{ opacity: backups, transform: up(backups) }}>
            <Lock size={64} />
            <strong>Encrypted backup</strong>
            <em style={{ opacity: 0.35 + key * 0.65, borderColor: key > 0.5 ? "#ffb340" : undefined, color: key > 0.5 ? "#ffb340" : undefined }}><KeyRound size={36} /> Your Recovery Key</em>
          </div>
          <p className={styles.tallSoft} style={{ opacity: backups, transform: up(backups) }}>with encrypted backups<br />that only you control.</p>
        </div>
      ) : null}
      {toName > 0 ? (
        <div className={styles.tallBrandWrap} style={{ opacity: toName }}>
          <div className={styles.tallBrand} style={{ opacity: name, transform: up(name) }}>
            <AppLogo size={190} />
            <strong>NeuVault</strong>
          </div>
          <p className={styles.tallFree} style={{ opacity: free, transform: up(free) }}>Free to start</p>
          <div className={styles.tallPlatforms}>
            {PLATFORMS.map((platform, index) => {
              const on = rise(time, T.platforms[index], 300);
              return <span key={platform} style={{ opacity: 0.22 + on * 0.78, transform: `scale(${0.94 + on * 0.06})`, borderColor: on > 0.5 ? "#64d2ff" : undefined }}>{platform}</span>;
            })}
          </div>
          <p className={styles.tallUrl} style={{ opacity: end }}>neuvault.app</p>
          <p className={styles.tallNote} style={{ opacity: end * 0.9 }}>AI features send the item you&apos;re working on online to be processed.</p>
        </div>
      ) : null}
    </div>
  );
}
