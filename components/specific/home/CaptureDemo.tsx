"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { MousePointer2, Pause, Play, RotateCcw } from "lucide-react";
import { useDemoFocus } from "@/components/general/demoFocus";
import DemoViewer from "./DemoViewer";
import { useDemoScale } from "./useDemoScale";
import DesktopInterface, { type DemoPage } from "./capture/DesktopInterface";
import styles from "./CaptureDemo.module.css";
import { CAPTURE_TIMELINE as T, TOUR_RATE } from "./capture/captureTimeline";
import docBuild from "@/public/desktop-tour/capture-doc/source-manifest.json";
const DURATION = T.duration;
const WIDTH = 1600;
const HEIGHT = 1080;
const STEPS = [
    { at: 0, page: "vault", title: "Start in your Vault", copy: "See where saved notes and files live, then open Home to import something new." },
    { at: T.homeStart, page: "home", title: "Import on Home", copy: "Watch your Podcasts folder. New recordings arrive automatically, ready for transcription." },
    { at: T.queueStart, page: "queue", title: "Follow the Queue", copy: "Two files arrive. The policy PDF is organized first while the recording is transcribed." },
    { at: T.pdfVault, page: "vault", title: "Find it organized", copy: "The policy is filed under Insurance → Vehicle Insurance Record. Open its details, then the document itself." },
    { at: T.queueReturn, page: "queue", title: "Back to the Queue", copy: "The recording's transcript is ready to open in the editor." },
    { at: T.notesStart, page: "notes", title: "Transcribe and follow audio", copy: "Read the recording’s summary and follow the highlighted sentences as the audio plays." },
    { at: T.vaultStart, page: "vault", title: "Explore your Vault", copy: "See the transcribed interview join Entertainment & Leisure → Podcasts, with its audio and summary kept together." },
] as const;
// Targets are measured from the rendered desktop controls so the cursor lands
// on the real sidebar rows and editor actions, rather than estimated pixels.
const PATH: [
    number,
    string,
    number,
    number
][] = [
    [0, "nav-vault", 85, 400], [1600, "nav-home", 85, 350], [T.homeStart, "nav-home", 85, 350],
    [2200, "auto-open", 550, 700], [T.autoImportOpen, "auto-open", 550, 700], [3000, "auto-ai", 700, 650],
    [3800, "auto-folder", 650, 470], [5000, "auto-done", 1250, 850], [6200, "auto-done", 1250, 850],
    [7200, "nav-queue", 85, 650], [8000, "nav-queue", 85, 650],
    [9800, "", 800, 480],
    [10800, "nav-vault", 85, 400], [T.pdfVault, "nav-vault", 85, 400],
    [T.policyGroupOpen - 400, "policy-group", 740, 300], [T.policyGroupOpen, "policy-group", 740, 300],
    [T.policySubgroupOpen - 400, "policy-subgroup", 400, 300], [T.policySubgroupOpen, "policy-subgroup", 400, 300],
    [T.docDetails - 400, "pdf-file", 400, 300], [T.docDetails, "pdf-file", 400, 300],
    [T.docPreview - 500, "doc-preview", 424, 158], [T.docPreview, "doc-preview", 424, 158],
    [T.docClose - 500, "doc-close", 1521, 39], [T.docClose, "doc-close", 1521, 39],
    [T.queueReturn - 400, "nav-queue", 85, 650], [T.queueReturn, "nav-queue", 85, 650],
    [T.notesStart - 500, "queue-open-editor", 1100, 280], [T.notesStart, "queue-open-editor", 1100, 280],
    [T.notesStart + 2000, "", 800, 480],
    [T.summaryReady + 500, "audio-follow", 530, 70], [T.audioPlayback, "audio-play", 1400, 1010],
    [T.noteSaved - 1000, "note-save", 1400, 180],
    [T.noteSaved, "note-save", 1400, 180],
    [T.entertainmentOpen - 1000, "group-1", 740, 300], [T.entertainmentOpen, "group-1", 740, 300],
    [T.podcastsOpen - 1000, "podcasts-folder", 400, 300], [T.podcastsOpen, "podcasts-folder", 400, 300],
    [T.documentOpen - 1000, "transcript-file", 400, 300], [T.documentOpen, "transcript-file", 400, 300], [DURATION, "", 1200, 700],
];
const ease = (value: number) => value * value * (3 - 2 * value);
/** Tour milliseconds since the preview opened → how far down the document is (0 top, 1 bottom). */
function previewScroll(elapsed: number) {
    if (elapsed < 900) return 0;
    if (elapsed < 2200) return ease((elapsed - 900) / 1300);
    if (elapsed < 2500) return 1;
    if (elapsed < 3600) return 1 - ease((elapsed - 2500) / 1100);
    return 0;
}
type Point = {
    x: number;
    y: number;
};
function cursorAt(time: number, targets: Record<string, Point>) {
    let index = PATH.findIndex(p => p[0] > time);
    if (index < 0)
        index = PATH.length - 1;
    const a = PATH[Math.max(0, index - 1)], b = PATH[index];
    const start = targets[a[1]] ?? { x: a[2], y: a[3] }, end = targets[b[1]] ?? { x: b[2], y: b[3] };
    const moveAt = Math.max(a[0], b[0] - 450);
    const p = b[0] === moveAt ? 1 : Math.max(0, Math.min(1, (time - moveAt) / (b[0] - moveAt)));
    const eased = p * p * (3 - 2 * p);
    return { x: start.x + (end.x - start.x) * eased, y: start.y + (end.y - start.y) * eased };
}
/**
 * `stageTime` hands the tour's clock to the caller (the dev-only video studio):
 * the desktop is drawn at that tour time with no heading, chapters or playback
 * bar, and nothing plays by itself. The home page passes nothing and is unchanged.
 */
export default function CaptureDemo({ stageTime }: { stageTime?: number } = {}) {
    const staged = stageTime !== undefined;
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const timeRef = useRef(0);
    const targetsRef = useRef<Record<string, Point>>({});
    const [ownTime, setTime] = useState(0);
    const time = stageTime ?? ownTime;
    const [audioSeekVersion, setAudioSeekVersion] = useState(0);
    const [playing, setPlaying] = useState(true);
    const focused = useDemoFocus("capture", viewportRef);
    const visible = focused || staged;
    const [reducedMotion, setReducedMotion] = useState(false);
    const scale = useDemoScale(viewportRef);
    const step = STEPS.reduce((current, chapter, index) => time >= chapter.at ? index : current, 0);
    const page = STEPS[step].page;
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => { setReducedMotion(media.matches); if (media.matches) {
            setPlaying(false);
            timeRef.current = T.noteComplete + 1000;
            setTime(T.noteComplete + 1000);
        } };
        update();
        media.addEventListener("change", update);
        return () => { media.removeEventListener("change", update); };
    }, []);
    const onAudioInteract = useCallback(() => setPlaying(false), []);
    const audioPhase = time >= T.documentOpen ? "document" : time >= T.podcastsOpen ? "podcasts" : time >= T.entertainmentOpen ? "entertainment" : time < T.audioImported ? "idle" : time < T.transcriptReady ? "transcribing" : time < T.summaryReady ? "summary" : "ready";
    const autoImportOpen = time >= T.autoImportOpen && time < T.audioImported;
    // The PDF scene: which folder the Vault shows, and whether the real details panel or preview is open.
    const pdfScene = time >= T.queueReturn || time < T.pdfVault ? "none" : time >= T.docClose ? "closed" : time >= T.docPreview ? "preview" : time >= T.docDetails ? "details" : time >= T.policySubgroupOpen ? "policy-subgroup" : time >= T.policyGroupOpen ? "policy-group" : "vault";
    const docPhase = pdfScene === "details" || pdfScene === "preview" ? pdfScene : "closed";
    // In the preview the tour scrolls the document to the bottom and back before closing it.
    const docScroll = pdfScene === "preview" ? previewScroll(time - T.docPreview) : 0;
    const docFrame = useRef<HTMLIFrameElement>(null);
    const docPhaseRef = useRef(docPhase);
    docPhaseRef.current = docPhase;
    const docScrollRef = useRef(docScroll);
    docScrollRef.current = docScroll;
    const [docWanted, setDocWanted] = useState(false);
    useEffect(() => { if (visible) setDocWanted(true); }, [visible]);
    useEffect(() => { docFrame.current?.contentWindow?.postMessage({ type: "nv-capture-doc", phase: docPhase, scroll: docScroll }, location.origin); }, [docPhase, docScroll]);
    useEffect(() => {
        const receive = (event: MessageEvent) => {
            if (event.source !== docFrame.current?.contentWindow || event.origin !== location.origin) return;
            if (event.data?.type === "nv-capture-doc-ready") docFrame.current?.contentWindow?.postMessage({ type: "nv-capture-doc", phase: docPhaseRef.current, scroll: docScrollRef.current }, location.origin);
            // Scrolling the document pauses the tour, so the preview stays open while it is read.
            if (event.data?.type === "nv-capture-doc-interact") setPlaying(false);
            if (event.data?.type !== "nv-capture-doc-targets" || !Array.isArray(event.data.targets)) return;
            // The panel reports where its real buttons are, so the cursor lands on them.
            for (const target of event.data.targets as { label: string; x: number; y: number }[]) {
                if (target.label === "Preview document") targetsRef.current["doc-preview"] = { x: target.x, y: target.y };
                if (target.label === "Close document preview") targetsRef.current["doc-close"] = { x: target.x, y: target.y };
            }
        };
        window.addEventListener("message", receive);
        return () => window.removeEventListener("message", receive);
    }, []);
    useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const rect = canvas.getBoundingClientRect();
        const actualScale = rect.width / WIDTH;
        if (!actualScale)
            return;
        canvas.querySelectorAll<HTMLElement>("[data-cursor]").forEach(el => {
            const box = el.getBoundingClientRect();
            targetsRef.current[el.dataset.cursor!] = { x: (box.left - rect.left + Math.min(box.width / 2, 120 * actualScale)) / actualScale, y: (box.top - rect.top + Math.min(box.height / 2, 120 * actualScale)) / actualScale };
        });
    }, [page, scale, autoImportOpen, audioPhase, pdfScene]);
    useEffect(() => {
        if (!playing || !visible || staged)
            return;
        let frame: number;
        let previous = 0;
        const tick = (now: number) => {
            if (document.hidden)
                previous = 0;
            else {
                if (previous) {
                    timeRef.current = Math.min(DURATION, timeRef.current + Math.min(now - previous, 80) * TOUR_RATE);
                    setTime(timeRef.current);
                }
                previous = now;
            }
            if (timeRef.current >= DURATION) {
                setPlaying(false);
                return;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [playing, visible, staged]);
    function seek(value: number, resume = false, preserveAudio = false) { if (!preserveAudio) setAudioSeekVersion(version => version + 1); timeRef.current = value; setTime(value); setPlaying(resume); }
    function navigate(next: DemoPage) { const chapter = next === "vault" && time >= T.notesStart ? STEPS[STEPS.length - 1] : STEPS.find(s => s.page === next)!; seek(chapter.at); }
    const cursor = cursorAt(time, targetsRef.current);
    const clicking = [T.homeStart, T.autoImportOpen, 3000, 6200, T.queueStart, T.pdfVault, T.policyGroupOpen, T.policySubgroupOpen, T.docDetails, T.docPreview, T.docClose, T.queueReturn, T.notesStart, T.audioPlayback, T.noteSaved, T.entertainmentOpen, T.podcastsOpen, T.documentOpen].some(at => Math.abs(time - at) < 190);
    const desktop = (
      <div className={styles.viewport} ref={viewportRef} style={{ height: HEIGHT * scale }}>
        <div className={`nv-capture-desktop ${styles.canvas}`} ref={canvasRef} style={{ transform: `scale(${scale})`, "--demo-scale": scale } as CSSProperties}>
          <DesktopInterface page={page} time={time} reduced={reducedMotion} onNavigate={navigate} audioActive={playing && visible && !staged} audioVisible={visible} onAudioInteract={onAudioInteract} seekTour={seek} audioSeekVersion={audioSeekVersion}/>
          {docWanted && <iframe ref={docFrame} className={styles.docFrame} data-open={docPhase !== "closed"} src={`/desktop-tour/capture-doc/index.html?v=${docBuild.version}`} title="NeuVault document details and preview" tabIndex={-1} aria-hidden={docPhase === "closed"}/>}
          {!reducedMotion && <div className={styles.cursor} aria-hidden="true" style={{ left: cursor.x, top: cursor.y }}><MousePointer2 size={30} fill="white" stroke="#101113" strokeWidth={1.5}/>{clicking && <span />}</div>}
        </div>
      </div>
    );
    if (staged) return desktop;
    return <section className={styles.section} id="capture" ref={sectionRef} aria-labelledby="capture-title">
    <div className={styles.heading}><p className={styles.eyebrow}><span>01</span> CAPTURE &amp; ORGANIZE</p><h2 id="capture-title">Your notes and files.<br /><span>Organized for you.</span></h2><p>Save notes, files and links. Let AI summarize and sort them, or turn recordings into searchable transcripts.</p></div>
    <DemoViewer label="Note & Voice"><div className={styles.demoTop}><span><i className={styles.liveDot}/>Inside NeuVault Desktop</span><span className={styles.demoLabel}>Product tour</span></div>
      {desktop}
      <div className={styles.playback}><button type="button" onClick={() => time >= DURATION ? seek(0, true) : setPlaying(!playing)} aria-label={playing ? "Pause capture tour" : time >= DURATION ? "Restart capture tour" : "Play capture tour"}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button><input type="range" aria-label="Capture tour progress" min={0} max={DURATION} step={100} value={time} onChange={e => seek(Number(e.target.value))}/><span>{Math.floor(time / 1000 / TOUR_RATE).toString().padStart(2, "0")} / {Math.round(DURATION / 1000 / TOUR_RATE)}s</span><button type="button" onClick={() => seek(0, true)} aria-label="Replay capture tour"><RotateCcw size={16}/></button></div>
    </DemoViewer>
  </section>;
}
