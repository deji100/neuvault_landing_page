import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * The close of a short (tall) video: the last sentence of vo-8, "NeuVault. Free
 * to start on Mac, Windows, iPhone and Android.", taken from the recording at
 * the word it starts on.
 */
const voice = VOICE[8];
const FIRST = 13; // "NeuVault"
const CLIP_FROM = Math.max(0, (voice?.words[FIRST]?.from ?? 5000) - 160);
const LEAD = 350;
const TAIL = 2400;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback) - CLIP_FROM;
export const CLOSE_SHORT_VOICE = voice ? { src: voice.src, startsAt: LEAD, clipFrom: CLIP_FROM } : null;
export const CLOSE_SHORT_DURATION = LEAD + ((voice?.duration ?? 9500) - CLIP_FROM) + TAIL;
export const CLOSE_SHORT_CAPTIONS: Array<{ from: number; to: number; text: string }> = [];
const T = { name: word(13, 5000), free: word(14, 5980), platforms: [word(18, 6910), word(19, 7260), word(20, 7900), word(22, 8680)] };
const PLATFORMS = ["Mac", "Windows", "iPhone", "Android"];

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 380) => ease((time - at) / span);

export default function CloseShort({ time }: { time: number }) {
  const name = rise(time, T.name);
  const free = rise(time, T.free);
  const end = rise(time, T.platforms[3] + 450, 500);
  return (
    <div className={styles.tallClose}>
      <div className={styles.tallBrand} style={{ opacity: name, transform: `translateY(${(1 - name) * 22}px)` }}>
        <AppLogo size={190} />
        <strong>NeuVault</strong>
      </div>
      <p className={styles.tallFree} style={{ opacity: free, transform: `translateY(${(1 - free) * 18}px)` }}>Free to start</p>
      <div className={styles.tallPlatforms}>
        {PLATFORMS.map((platform, index) => {
          const on = rise(time, T.platforms[index], 300);
          return <span key={platform} style={{ opacity: 0.22 + on * 0.78, transform: `scale(${0.94 + on * 0.06})`, borderColor: on > 0.5 ? "#64d2ff" : undefined }}>{platform}</span>;
        })}
      </div>
      <p className={styles.tallUrl} style={{ opacity: end }}>neuvault.app</p>
      <p className={styles.tallNote} style={{ opacity: end * 0.9 }}>AI features send the item you&apos;re working on online to be processed.</p>
    </div>
  );
}
