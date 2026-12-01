import { KeyRound, Laptop, Lock, Smartphone } from "lucide-react";
import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 8: the close, paced to the voiceover (vo-8). Where your files live and
 * who holds the backup, then the name, the price of trying it, and the four
 * platforms as they are named. The spoken lines are on screen, so there are no
 * captions.
 */
const voice = VOICE[8];
const LEAD = 500;
const TAIL = 2600;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 Your 1 files 2 stay 3 on 4 your 5 devices 6 with 7 encrypted 8 backups 9 that 10 only
// 11 you 12 control 13 NeuVault 14 Free 15 to 16 start 17 on 18 Mac 19 Windows 20 iPhone
// 21 and 22 Android
export const CLOSE_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const CLOSE_DURATION = LEAD + (voice?.duration ?? 9500) + TAIL;
export const CLOSE_CAPTIONS: Array<{ from: number; to: number; text: string }> = [];
const T = {
  files: word(0, 90),
  backups: word(6, 2240),
  key: word(10, 3500),
  name: word(13, 5000),
  free: word(14, 5980),
  platforms: [word(18, 6910), word(19, 7260), word(20, 7900), word(22, 8680)],
};
const PLATFORMS = ["Mac", "Windows", "iPhone", "Android"];

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 420) => ease((time - at) / span);
const up = (k: number, by = 18) => `translateY(${(1 - k) * by}px)`;

export default function CloseScene({ time }: { time: number }) {
  const toName = ease((time - T.name + 300) / 500);
  const files = rise(time, T.files);
  const backups = rise(time, T.backups);
  const key = rise(time, T.key, 360);
  const name = rise(time, T.name);
  const free = rise(time, T.free);
  const end = rise(time, T.platforms[3] + 500, 500);

  return (
    <div className={styles.close}>
      {toName < 1 ? (
        <div className={styles.closePromise} style={{ opacity: 1 - toName, transform: `scale(${1 - toName * 0.04})` }}>
          <div className={styles.closeArt}>
            <div className={styles.device} style={{ opacity: files, transform: up(files) }}>
              <Laptop size={150} strokeWidth={1.1} />
              <Smartphone size={96} strokeWidth={1.2} />
              <span><Lock size={34} /></span>
            </div>
            <i className={styles.closeDash} style={{ opacity: backups, transform: `scaleX(${backups})` }} />
            <div className={styles.backup} style={{ opacity: backups, transform: up(backups) }}>
              <Lock size={54} />
              <strong>Encrypted backup</strong>
              <em style={{ opacity: 0.35 + key * 0.65, borderColor: key > 0.5 ? "#ffb340" : undefined, color: key > 0.5 ? "#ffb340" : undefined }}><KeyRound size={26} /> Your Recovery Key</em>
            </div>
          </div>
          <p style={{ opacity: files, transform: up(files) }}>Your files stay on your devices,</p>
          <p className={styles.closeSoft} style={{ opacity: backups, transform: up(backups) }}>with encrypted backups that only you control.</p>
        </div>
      ) : null}

      {toName > 0 ? (
        <div className={styles.closeBrand} style={{ opacity: toName }}>
          <div className={styles.brand} style={{ opacity: name, transform: up(name), marginBottom: 34 }}>
            <AppLogo size={116} />
            <span style={{ fontSize: 100 }}>NeuVault</span>
          </div>
          <p className={styles.closeFree} style={{ opacity: free, transform: up(free) }}>Free to start</p>
          <div className={styles.platforms}>
            {PLATFORMS.map((platform, index) => {
              const on = rise(time, T.platforms[index], 300);
              return <span key={platform} style={{ opacity: 0.22 + on * 0.78, transform: `scale(${0.94 + on * 0.06})`, borderColor: on > 0.5 ? "#64d2ff" : undefined }}>{platform}</span>;
            })}
          </div>
          <p className={styles.closeUrl} style={{ opacity: end, transform: up(end, 12) }}>neuvault.app</p>
          <p className={styles.closeNote} style={{ opacity: end * 0.9 }}>AI features send the item you&apos;re working on online to be processed.</p>
        </div>
      ) : null}
    </div>
  );
}
