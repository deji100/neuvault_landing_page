import { VOICE } from "./voiceCues";
import { SCRIPT } from "./voiceScript";
import styles from "./video.module.css";

/**
 * Captions the way short videos use them: a few words at a time, large, in the
 * middle of the frame's safe area, with the word being spoken picked out. They
 * are part of the picture (TikTok and Reels do not show caption files) and each
 * word appears exactly when it is said.
 */
export type CaptionWord = { text: string; from: number; to: number };

/** The words of a voiceover part, timed in scene time. `firstWord` and `clipFrom` serve a clip that starts part-way in. */
export function captionWords(part: number, startsAt: number, clipFrom = 0, firstWord = 0): CaptionWord[] {
  const voice = VOICE[part];
  if (!voice) return [];
  return SCRIPT[part].split(" ").slice(firstWord).map((text, index) => {
    const timing = voice.words[firstWord + index];
    return { text, from: startsAt + timing.from - clipFrom, to: startsAt + timing.to - clipFrom };
  });
}

/** Short groups: at most three words or about sixteen letters, and never across a comma or full stop. */
function groups(words: CaptionWord[]) {
  const out: CaptionWord[][] = [];
  let current: CaptionWord[] = [];
  for (const word of words) {
    const length = current.reduce((sum, w) => sum + w.text.length + 1, 0) + word.text.length;
    if (current.length && (current.length >= 3 || length > 16)) { out.push(current); current = []; }
    current.push(word);
    if (/[.,?!]$/.test(word.text)) { out.push(current); current = []; }
  }
  if (current.length) out.push(current);
  return out;
}

export default function WordCaption({ words, time }: { words: CaptionWord[]; time: number }) {
  const all = groups(words);
  const index = all.findLastIndex((group) => time >= group[0].from - 60);
  if (index < 0) return null;
  const group = all[index];
  const last = group[group.length - 1];
  const next = all[index + 1];
  // A group stays until the next one starts, but not through a long pause.
  if (time > Math.min(next ? next[0].from - 60 : Infinity, last.to + 650)) return null;
  const age = time - (group[0].from - 60);
  const pop = Math.min(1, age / 110);
  return (
    <p className={styles.wordCaption} style={{ opacity: pop, transform: `translateX(-50%) scale(${0.9 + pop * 0.1})` }}>
      {group.map((word) => {
        const spoken = time >= word.from - 40;
        const current = spoken && time < word.to + 40;
        return (
          <span key={word.from} data-now={current || undefined} data-said={spoken || undefined}>
            {word.text.replace(/[.,]$/, "")}
          </span>
        );
      })}
    </p>
  );
}
