import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 2: what NeuVault is. The name, then the line, phrase by phrase as it is
 * spoken (vo-2). Behind it a scatter of files slides into labeled groups on
 * "that organizes itself".
 */
const voice = VOICE[2];
const LEAD = 500;
const TAIL = 1400;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 NeuVault  1 is  2 a  3 smarter  4 Finder  5 for  6 macOS  7 and  8 File
//  9 Explorer 10 for 11 Windows 12 that 13 organizes 14 itself
export const TITLE_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const TITLE_DURATION = LEAD + (voice?.duration ?? 6300) + TAIL;
export const TITLE_CAPTIONS: Array<{ from: number; to: number; text: string }> = [];
const T = { name: word(0, 50), mac: word(2, 760), windows: word(7, 2740), organizes: word(12, 4800) };
/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const TITLE_MARKS = { ...T, lead: LEAD };

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 420) => ease((time - at) / span);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const GROUPS = ["Insurance", "Finance", "Travel", "Work", "Home", "Health"];
const PER_GROUP = 6;
const COLORS = ["#64d2ff", "#30d158", "#ffd60a", "#bf5af2", "#ff9f0a", "#ff6482"];

/** The same scatter every time: a small seeded generator, not Math.random. */
function scatter(count: number) {
  let seed = 20261201;
  const next = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  return Array.from({ length: count }, () => ({ x: 60 + next() * 1750, y: 40 + next() * 960, r: (next() - 0.5) * 50 }));
}
const LOOSE = scatter(GROUPS.length * PER_GROUP);

export default function TitleScene({ time }: { time: number }) {
  const tidy = ease((time - T.organizes) / 1100);
  return (
    <div className={styles.title}>
      <div className={styles.titleFiles} style={{ opacity: mix(0.5, 0.95, tidy) }}>
        {GROUPS.map((group, g) => {
          const left = 150 + g * 280;
          return (
            <div key={group}>
              <span className={styles.groupLabel} style={{ left, top: 742, opacity: rise(time, T.organizes + 500 + g * 70, 380), color: COLORS[g] }}>{group}</span>
              {Array.from({ length: PER_GROUP }, (_, i) => {
                const loose = LOOSE[g * PER_GROUP + i];
                // Each file leaves a little after the one before it, so the tidy-up reads as a sweep.
                const k = ease((time - T.organizes - (g * PER_GROUP + i) * 18) / 900);
                const x = mix(loose.x, left + (i % 3) * 74, k);
                const y = mix(loose.y, 792 + Math.floor(i / 3) * 96, k);
                return (
                  <span key={i} className={styles.chip} style={{ transform: `translate(${x}px, ${y}px) rotate(${mix(loose.r, 0, k)}deg)`, borderColor: k > 0.6 ? COLORS[g] : undefined }}>
                    <i /><i /><i />
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className={styles.titleText} style={{ transform: `translateY(${mix(0, -96, tidy)}px)` }}>
        <div className={styles.brand} style={{ opacity: rise(time, T.name), transform: `translateY(${(1 - rise(time, T.name)) * 18}px)` }}>
          <AppLogo size={92} />
          <span>NeuVault</span>
        </div>
        <p className={styles.line} style={{ opacity: rise(time, T.mac), transform: `translateY(${(1 - rise(time, T.mac)) * 16}px)` }}>A smarter Finder for macOS</p>
        <p className={styles.line} style={{ opacity: rise(time, T.windows), transform: `translateY(${(1 - rise(time, T.windows)) * 16}px)` }}>and File Explorer for Windows</p>
        <p className={`${styles.line} ${styles.lineAccent}`} style={{ opacity: rise(time, T.organizes), transform: `translateY(${(1 - rise(time, T.organizes)) * 16}px)` }}>that organizes itself.</p>
      </div>
    </div>
  );
}
