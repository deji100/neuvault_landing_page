// Prepares one feature video's voice: timings for the whole recording (the
// desktop video) and for the lines the short keeps, cut into their own file.
//
//   node scripts/video/make-feature.mjs reminders ../reminder.mp3 ../intro-video/audio/reminder.json
//
// The words come from the script below, the timings from whisper-cpp
// (`whisper-cli -ml 1 -sow -oj`), matched word for word in order.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SCRIPTS = {
  reminders: {
    lines: [
      "The renewal date was in the document the whole time. You just never saw it.",
      "When you organize a document with AI, NeuVault finds the dates that matter and sets up a reminder automatically: an expiry, a renewal, a payment due, even an event.",
      "Then it reminds you a month before, two weeks before, two days before, the day before, and on the day.",
      "You can set your own reminder on any document too, once, or every week, month or year.",
      "Every reminder opens the document it came from.",
      "Add it to your calendar, turn it into a task in your Planner, or mark it done.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 6],
  },
  organization: {
    lines: [
      "You saved the file. Months later, you can't find it.",
      "NeuVault organizes your files for you. Add a file or a link, or point it at a folder.",
      "AI gives each one a clear name, a short summary, and the right folder.",
      "Scan paper with your phone, and it's filed the same way.",
      "Later, find it by its name, its summary, or its tags.",
      "Anything you save without AI waits in your Inbox, until you're ready.",
      "And your original file stays exactly as it was.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 7],
  },
  planner: {
    lines: [
      "You wrote the task down. The file it needs is somewhere else.",
      "In NeuVault's Planner, every task keeps its notes and files attached.",
      "Type it in one line, like \"compare insurance quotes Friday at ten\", and it lands on the right day.",
      "Dates found in your documents are waiting too. Plan one, and its document comes with it.",
      "See your plan as an agenda, a week, a month, or a board, and drag a task when things change.",
      "Or ask Nova to make several changes at once. You review them, and confirm with one click.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 6],
  },
  backup: {
    lines: [
      "New laptop, or a new phone. Where did everything go?",
      "NeuVault keeps your files on your own devices, so your backup belongs to you too.",
      "Each backup is encrypted on your device, then saved wherever you choose: Google Drive, iCloud, or any folder.",
      "Only your Recovery Key can open it. NeuVault never sees what's inside, and keeps no copy of the key.",
      "On a new device, restoring takes two things: the backup file, and your Recovery Key.",
      "So keep the key somewhere safe, and away from your backups.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 6],
  },
  notevoice: {
    lines: [
      "The meeting ended. Who wrote down what was decided?",
      "Record a meeting or a voice note in NeuVault, on your own device. No bot joins the call.",
      "You get a structured note: an overview, key points, action items, and the full transcript.",
      "When people say their names, each speaker is labeled by name.",
      "Play the recording, and the transcript follows along as you listen.",
      "Then edit the note like any other, and keep it with the rest of your files.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 6],
  },
  // "web\u00a0pages" is one token: the recording says it as one word.
  vaultmap: {
    lines: [
      "Six tabs, three PDFs and a notes app. All for one trip.",
      "A Vault Map puts everything about one project on a single canvas: notes, PDFs, photos, videos and web\u00a0pages.",
      "Link the pieces that belong together, and group them by topic.",
      "Open two cards side by side, and take notes while you watch or read.",
      "Ask Nova about the whole map. It suggests an edit, and nothing changes until you confirm.",
      "When it's ready, share the whole map as one file, with its notes and files inside.",
      "NeuVault. Free to start.",
    ],
    short: [0, 1, 2, 6],
  },
};
const [name, audioArg, jsonArg] = process.argv.slice(2);
const script = SCRIPTS[name];
if (!script) throw new Error(`no script for ${name}`);
const audio = resolve(audioArg), outDir = join(root, "public/video-studio");
mkdirSync(outDir, { recursive: true });
const heard = JSON.parse(readFileSync(resolve(jsonArg), "utf8")).transcription.map((s) => ({ w: s.text.trim(), from: s.offsets.from, to: s.offsets.to })).filter((s) => s.w);
// The speech tool sometimes hears the name as two words; they are one here.
for (let i = heard.length - 2; i >= 0; i -= 1) {
  if (/^new$/i.test(heard[i].w) && /^vault/i.test(heard[i + 1].w)) heard.splice(i, 2, { w: "NeuVault", from: heard[i].from, to: heard[i + 1].to });
}
const texts = script.lines.map((line) => line.split(" "));
if (texts.flat().length !== heard.length) throw new Error(`script has ${texts.flat().length} words, recording has ${heard.length}: ${heard.map((h) => h.w).join(" ")}`);
const duration = Math.round(1000 * Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio]).toString()));

let n = 0;
const lines = texts.map((words) => words.map((text) => { const h = heard[n]; n += 1; return { text, from: h.from, to: h.to }; }));
copyFileSync(audio, join(outDir, `${name}.mp3`));
const full = { src: `/video-studio/${name}.mp3`, duration, lines };

// The short: its lines cut out at the silences around them and laid end to end.
const PAD = 130, GAP = 260;
const pieces = script.short.map((index) => {
  const from = Math.max(0, lines[index][0].from - PAD);
  const next = lines[index + 1]?.[0].from ?? duration;
  return { index, from, to: Math.min(next - 60, lines[index].at(-1).to + 320, duration) };
});
let at = 0;
const shortLines = pieces.map((piece) => { const shift = at - piece.from; at += piece.to - piece.from + GAP; return lines[piece.index].map((w) => ({ text: w.text, from: w.from + shift, to: w.to + shift })); });
const filter = pieces.map((p, i) => `[0:a]atrim=${p.from / 1000}:${p.to / 1000},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${(p.to - p.from) / 1000 - 0.04}:d=0.04,apad=pad_dur=${GAP / 1000}[p${i}]`).join(";") + `;${pieces.map((_, i) => `[p${i}]`).join("")}concat=n=${pieces.length}:v=0:a=1[out]`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", audio, "-filter_complex", filter, "-map", "[out]", "-b:a", "192k", join(outDir, `${name}-short.mp3`)]);
const short = { src: `/video-studio/${name}-short.mp3`, duration: at - GAP + 200, lines: shortLines };

const file = join(root, "components/specific/video/featureCues.ts");
const marker = "export const FEATURE_VOICE: Record<string, FeatureVoice> = ";
const all = existsSync(file) ? JSON.parse(readFileSync(file, "utf8").split(marker)[1].replace(/;\s*$/, "")) : {};
all[name] = full; all[`${name}-short`] = short;
writeFileSync(file, `// Generated by scripts/video/make-feature.mjs. Do not edit: re-run it after re-recording.
export type FeatureWord = { text: string; from: number; to: number };
/** One recording: its words grouped by script line, timed in milliseconds from its start. */
export type FeatureVoice = { src: string; duration: number; lines: FeatureWord[][] };
${marker}${JSON.stringify(all)};
`);
console.log(name, duration, "ms;", "short", short.duration, "ms");
