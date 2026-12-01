import {
  ChevronLeft, ChevronRight, Clock, Cloud, Download, FileText, FolderClosed, HardDrive, Home,
  LayoutGrid, List, Columns3, GalleryThumbnails, MonitorDown, MoreHorizontal, Search, Share, Tag, Trash2, Users, AppWindow, XCircle,
} from "lucide-react";
import { DOWNLOAD_FILES, TARGET_INDEX, middleTruncate, type DownloadFile } from "./downloadsFiles";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 1: the problem. A crowded Downloads folder, a search for "insurance"
 * that finds nothing, and the file that was there all along under a name that
 * says nothing. Everything is drawn from `time` alone, so any moment can be
 * shown or recorded on its own.
 */
/**
 * Timing follows the voiceover (vo-1), word by word. Times below are scene time:
 * the voice starts LEAD ms in, so the folder is seen before the first word.
 */
const voice = VOICE[1];
const LEAD = 1400;
const TAIL = 1500;
/** When the nth spoken word starts, in scene time. Falls back to a fixed pace without a recording. */
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
const wordEnd = (n: number, fallback: number) => LEAD + (voice?.words[n]?.to ?? fallback);
//  0 You  1 saved  2 the  3 file  4 Months  5 later  6 you  7 can't  8 find  9 it
// 10 And 11 the 12 renewal 13 date 14 inside 15 it 16 passed 17 last 18 week
export const DOWNLOADS_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const DOWNLOADS_DURATION = LEAD + (voice?.duration ?? 6500) + TAIL;
const QUERY = "insurance";
const T = {
  toSearch: word(0, 60),               // "You saved the file": the cursor heads for Search
  click: wordEnd(3, 1100) - 100,       // the field takes focus as the sentence ends
  typeFrom: wordEnd(3, 1100) + 80,     // typed through the pause and "Months later"
  typeTo: word(6, 2450) - 60,
  results: word(7, 2710),              // "can't": the folder empties
  clear: wordEnd(9, 3900) - 60,        // after "find it": search cleared, folder returns
  reveal: word(12, 4080),              // "renewal": the scan is singled out
};
/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const DOWNLOADS_MARKS = { ...T, lead: LEAD };
export const DOWNLOADS_CAPTIONS = [
  { from: word(0, 60), to: word(4, 1650) - 80, text: "You saved the file." },
  { from: word(4, 1650), to: word(10, 3910) - 40, text: "Months later, you can't find it." },
  { from: word(10, 3910), to: DOWNLOADS_DURATION, text: "And the renewal date inside it passed last week." },
];

/** Where things are on the stage: the wide video, and the tall one for phones. */
type Layout = { columns: number; gridLeft: number; gridTop: number; filesTop: number; cellW: number; cellH: number; target: number; start: Point; drift: Point; field: Point; cursor: number };
type Point = { x: number; y: number };
const WIDE: Layout = { columns: 13, gridLeft: 232, gridTop: 112, filesTop: 92, cellW: 129.5, cellH: 150, target: TARGET_INDEX, start: { x: 1010, y: 640 }, drift: { x: 1060, y: 600 }, field: { x: 1668, y: 68 }, cursor: 1 };
// The tall layout has no sidebar, six columns, and everything 1.36 times larger.
const TALL_ZOOM = 1.36;
const TALL: Layout = { columns: 6, gridLeft: 11.6, gridTop: 236 + 20 * TALL_ZOOM, filesTop: 236, cellW: 129.5 * TALL_ZOOM, cellH: 150 * TALL_ZOOM, target: 19, start: { x: 560, y: 1150 }, drift: { x: 620, y: 1040 }, field: { x: 330, y: 176 }, cursor: 1.6 };
/** The same files, with the scan moved to where the tall layout points. */
const TALL_FILES = DOWNLOAD_FILES.map((file, index) => (index === TALL.target ? DOWNLOAD_FILES[TARGET_INDEX] : index === TARGET_INDEX ? DOWNLOAD_FILES[TALL.target] : file));

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const between = (time: number, from: number, to: number) => ease((time - from) / (to - from));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function cursorAt(time: number, L: Layout) {
  const target = {
    x: L.gridLeft + (L.target % L.columns) * L.cellW + L.cellW / 2 + 44 * L.cursor,
    y: L.gridTop + Math.floor(L.target / L.columns) * L.cellH + 118 * L.cursor,
  };
  const { start, drift, field } = L;
  if (time < T.toSearch) { const k = between(time, 0, T.toSearch); return { x: mix(start.x, drift.x, k), y: mix(start.y, drift.y, k) }; }
  if (time < T.clear) { const k = between(time, T.toSearch, T.click - 100); return { x: mix(drift.x, field.x, k), y: mix(drift.y, field.y, k) }; }
  const k = between(time, T.clear, T.reveal + 350);
  return { x: mix(field.x, target.x, k), y: mix(field.y, target.y, k) };
}

function Icon({ file }: { file: DownloadFile }) {
  if (file.kind === "folder") return <span className={styles.folder}><i /></span>;
  if (file.kind === "image") return <span className={styles.thumb} style={{ "--hue": file.hue ?? 210 } as React.CSSProperties} />;
  if (file.kind === "phone") return <span className={styles.phone}><i /><i /><i /></span>;
  if (file.kind === "video") return <span className={styles.videoThumb}><b /></span>;
  return (
    <span className={styles.page} data-kind={file.kind}>
      {file.kind === "doc" ? <><i /><i /><i /><i /><i /><i /></> : null}
      {file.kind === "generic" ? <em>?</em> : null}
      {file.kind === "disk" ? <em className={styles.arrow}>↓</em> : null}
      {file.kind === "zip" ? <u /> : null}
    </span>
  );
}

const SIDEBAR: Array<{ title?: string; rows: Array<{ label: string; icon: React.ReactNode; active?: boolean; dot?: string }> }> = [
  { rows: [{ label: "Recents", icon: <Clock size={19} /> }, { label: "Shared", icon: <Users size={19} /> }] },
  { title: "Favorites", rows: [
    { label: "Applications", icon: <AppWindow size={19} /> }, { label: "Desktop", icon: <MonitorDown size={19} /> },
    { label: "Documents", icon: <FileText size={19} /> }, { label: "Downloads", icon: <Download size={19} />, active: true },
  ] },
  { title: "Locations", rows: [
    { label: "Cloud Drive", icon: <Cloud size={19} /> }, { label: "Home", icon: <Home size={19} /> },
    { label: "Macintosh HD", icon: <HardDrive size={19} /> }, { label: "Trash", icon: <Trash2 size={19} /> },
  ] },
  { title: "Tags", rows: [
    { label: "Red", icon: null, dot: "#ff453a" }, { label: "Orange", icon: null, dot: "#ff9f0a" }, { label: "Yellow", icon: null, dot: "#ffd60a" },
    { label: "Green", icon: null, dot: "#30d158" }, { label: "Blue", icon: null, dot: "#0a84ff" }, { label: "Purple", icon: null, dot: "#bf5af2" },
  ] },
];

export default function DownloadsScene({ time, vertical = false }: { time: number; vertical?: boolean }) {
  const L = vertical ? TALL : WIDE;
  const files = vertical ? TALL_FILES : DOWNLOAD_FILES;
  const letters = Math.min(QUERY.length, Math.floor(((time - T.typeFrom) / (T.typeTo - T.typeFrom)) * QUERY.length) + 1);
  const typed = time < T.typeFrom || time >= T.clear ? "" : QUERY.slice(0, letters);
  const focused = time >= T.click && time < T.clear;
  const searching = time >= T.results && time < T.clear;
  const reveal = between(time, T.reveal, T.reveal + 500);
  const cursor = cursorAt(time, L);
  const pressed = Math.abs(time - T.click) < 110;
  const caretOn = focused && Math.floor(time / 500) % 2 === 0;

  return (
    <div className={styles.finder} data-vertical={vertical || undefined}>
      <aside className={styles.sidebar}>
        {SIDEBAR.map((group, g) => (
          <div key={g} className={styles.sideGroup}>
            {group.title ? <p>{group.title}</p> : null}
            {group.rows.map((row) => (
              <div key={row.label} className={styles.sideRow} data-active={row.active || undefined}>
                {row.dot ? <span className={styles.tagDot} style={{ background: row.dot }} /> : row.icon}
                <span>{row.label}</span>
              </div>
            ))}
          </div>
        ))}
      </aside>

      <header className={styles.toolbar}>
        <div className={styles.navPill}><ChevronLeft size={24} /><ChevronRight size={24} className={styles.dim} /></div>
        <strong>{searching ? "Searching “Downloads”" : "Downloads"}</strong>
        <div className={styles.toolSpacer} />
        <div className={styles.viewPill}><LayoutGrid size={20} className={styles.viewOn} /><List size={20} /><Columns3 size={20} /><GalleryThumbnails size={20} /></div>
        <div className={styles.toolIcons}><Share size={20} /><Tag size={20} /><MoreHorizontal size={20} /></div>
        <div className={styles.search} data-focused={focused || undefined}>
          <Search size={18} />
          {typed ? <span className={styles.query}>{typed}</span> : focused ? null : <span className={styles.placeholder}>Search</span>}
          {focused ? <span className={styles.caret} style={{ opacity: caretOn ? 1 : 0 }} /> : null}
          {typed ? <XCircle size={17} className={styles.clear} /> : null}
        </div>
      </header>

      <main className={styles.files}>
        {searching ? (
          <div className={styles.empty}>
            <FolderClosed size={84} strokeWidth={1.1} />
            <strong>No Results</strong>
            <span>Nothing in “Downloads” matches “{QUERY}”.</span>
          </div>
        ) : (
          <div className={styles.grid} style={{ "--dim": reveal } as React.CSSProperties}>
            {files.map((file, index) => {
              const isTarget = index === L.target;
              return (
                <div key={file.name} className={styles.file} data-target={isTarget || undefined} style={isTarget ? ({ "--reveal": reveal } as React.CSSProperties) : undefined}>
                  <div className={styles.iconBox}><Icon file={file} /></div>
                  <span className={styles.name}>{middleTruncate(file.name)}</span>
                  {file.sub ? <span className={styles.sub}>{file.sub}</span> : null}
                </div>
              );
            })}
          </div>
        )}
        {reveal > 0 ? (
          <div className={styles.note} style={{ opacity: reveal, left: L.gridLeft - (vertical ? 0 : 232) + (L.target % L.columns) * L.cellW + L.cellW + 4, top: L.gridTop - L.filesTop - 20 + Math.floor(L.target / L.columns) * L.cellH + 22 * L.cursor, transform: `translateY(${(1 - reveal) * 10}px)` }}>
            <strong>Car insurance policy</strong>
            <span>Renewal date: last week</span>
          </div>
        ) : null}
      </main>

      <svg className={styles.cursor} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${(pressed ? 0.88 : 1) * L.cursor})` }} width="30" height="38" viewBox="0 0 30 38" aria-hidden="true">
        <path d="M3 2v27l7.2-6.6 4.9 12 5-2.1-4.9-11.8H25z" fill="#000" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
