import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  FolderCheck,
  HardDrive,
  ListChecks,
  MessageCircle,
  Mic,
  Minus,
  Network,
  X,
  type LucideIcon,
} from "lucide-react";

import styles from "./Comparison.module.css";

type Mark = "yes" | "no" | "some";

/** Kinds of tool, not brands: the named, sourced comparisons live on /compare. */
const tools = [
  { key: "finder", name: "Finder / File Explorer", short: "Finder / Explorer", note: "on your computer" },
  { key: "notes", name: "Notes apps", short: "Notes apps", note: "notebooks and wikis" },
  { key: "cloud", name: "Cloud drives", short: "Cloud drives", note: "online file storage" },
] as const;

/*
 * Every NeuVault cell is checked against the app:
 *  - naming and filing, and the dates: AI organizing on save (credits; without them files wait in Inbox),
 *    reminders a month, two weeks, two days and a day before;
 *  - one canvas: Vault Map (Mac and Windows);
 *  - meetings: recorded on the device, diarized transcription with speaker labels (gpt-4o-transcribe-diarize), summary + key points;
 *  - tasks with files: Planner attachments;
 *  - on your device: the vault folder; NeuVault has no file storage in the cloud;
 *  - ChatGPT and Claude: the connector, while NeuVault is open and signed in.
 * "some" means some apps in that group do it.
 */
const rows: { label: string; detail: string; icon: LucideIcon; tone: string; marks: Record<(typeof tools)[number]["key"], Mark> }[] = [
  {
    label: "Names and files what you save",
    detail: "A clear name and the right folder, without you sorting it.",
    icon: FolderCheck,
    tone: "#0a84ff",
    marks: { finder: "no", notes: "no", cloud: "no" },
  },
  {
    label: "Finds the dates inside and reminds you",
    detail: "Renewals, expiry dates and deadlines, a month ahead and again closer to the day.",
    icon: CalendarClock,
    tone: "#ff9f0a",
    marks: { finder: "no", notes: "no", cloud: "no" },
  },
  {
    label: "Files, notes, webpages and YouTube on one canvas",
    detail: "Everything about one project side by side on a Vault Map.",
    icon: Network,
    tone: "#bf5af2",
    marks: { finder: "no", notes: "some", cloud: "no" },
  },
  {
    label: "Records meetings, with a transcript and speaker labels",
    detail: "No bot joins the call. Get a summary, key points and who said what.",
    icon: Mic,
    tone: "#ff6b3d",
    marks: { finder: "no", notes: "some", cloud: "no" },
  },
  {
    label: "Tasks with their files attached",
    detail: "Open the task and the document is right there.",
    icon: ListChecks,
    tone: "#30d158",
    marks: { finder: "no", notes: "some", cloud: "no" },
  },
  {
    label: "Your files stay on your device",
    detail: "Not copied to someone else's servers to be stored.",
    icon: HardDrive,
    tone: "#64d2ff",
    marks: { finder: "yes", notes: "some", cloud: "no" },
  },
  {
    label: "Works with ChatGPT and Claude",
    detail: "Ask by voice or text to find, save, plan and remind.",
    icon: MessageCircle,
    tone: "#ff375f",
    marks: { finder: "no", notes: "some", cloud: "some" },
  },
];

const MARK_LABEL: Record<Mark, string> = { yes: "Yes", no: "No", some: "Some apps" };

function Cell({ mark, tool }: { mark: Mark; tool: string }) {
  return (
    <span className={styles.mark} data-mark={mark}>
      <span className={styles.markIcon} aria-hidden="true">
        {mark === "yes" ? <Check size={14} strokeWidth={3} /> : mark === "no" ? <X size={13} strokeWidth={3} /> : <Minus size={14} strokeWidth={3} />}
      </span>
      <span className={styles.markText}>
        <span className={styles.phoneTool}>{tool}</span>
        <span className={styles.phoneSep}>: </span>
        {MARK_LABEL[mark]}
      </span>
    </span>
  );
}

export default function Comparison() {
  return (
    <div className={styles.block} id="compare-table" aria-labelledby="compare-table-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.head}>
        <p className={styles.eyebrow}>Compared with what you use now</p>
        <h2 id="compare-table-title">
          Your tools keep files. <span>NeuVault looks after them.</span>
        </h2>
        <p className={styles.lede}>
          Finder, notes apps and cloud drives store what you save. NeuVault also names it, files it, finds the dates
          inside and keeps it on your device.
        </p>
      </div>

      <div className={styles.table} role="table" aria-label="NeuVault compared with Finder or File Explorer, notes apps and cloud drives">
        <div className={styles.headRow} role="row">
          <span className={styles.corner} role="columnheader">
            <span className="sr-only">Feature</span>
          </span>
          {tools.map((tool) => (
            <span key={tool.key} className={styles.toolHead} role="columnheader">
              <strong>{tool.name}</strong>
              <small>{tool.note}</small>
            </span>
          ))}
          <span className={`${styles.toolHead} ${styles.nvHead}`} role="columnheader">
            <strong>NeuVault</strong>
            <small>does all seven</small>
          </span>
        </div>

        {rows.map(({ label, detail, icon: Icon, tone, marks }) => (
          <div key={label} className={styles.row} role="row" style={{ "--tone": tone } as React.CSSProperties}>
            <span className={styles.feature} role="rowheader">
              <span className={styles.featureIcon} aria-hidden="true"><Icon size={18} strokeWidth={2.2} /></span>
              <span>
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
            </span>
            {tools.map((tool) => (
              <span key={tool.key} className={styles.cell} role="cell">
                <Cell mark={marks[tool.key]} tool={tool.short} />
              </span>
            ))}
            <span className={`${styles.cell} ${styles.nvCell}`} role="cell">
              <Cell mark="yes" tool="NeuVault" />
            </span>
          </div>
        ))}
      </div>

      <div className={styles.foot}>
        <p>
          &ldquo;Some apps&rdquo; means some tools in that group do it. Naming, filing, finding dates and transcribing use
          NeuVault AI credits; without credits, new files wait in your Inbox. Vault Map is on Mac and Windows. ChatGPT and Claude reach
          your vault while NeuVault is open on your computer.
        </p>
        <Link href="/compare" className={styles.more}>
          See detailed comparisons <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
