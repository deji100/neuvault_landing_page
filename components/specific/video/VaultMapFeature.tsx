import { useEffect, useRef } from "react";
import { FileText, StickyNote } from "lucide-react";
import { frameCamera } from "@/components/specific/home/vault-map/mapProject";
import nativeBuild from "@/public/desktop-tour/vault-map/source-manifest.json";
import { FEATURE_VOICE, type FeatureVoice } from "./featureCues";
import { captionsFor, ease, LEAD, lineStart, sceneLength, spoken, TallEnd, WideEnd, type Part } from "./featureKit";
import PanShot, { FAR_ZOOM, type CameraKey } from "./PanShot";
import type { SceneEntry } from "./shorts";
import styles from "./video.module.css";

/**
 * The "NeuVault Vault Map" feature video. It opens on a drawn browser crowded
 * with tabs for one trip; then the picture is the desktop app's own Vault Map
 * (the real map component, compiled from ../updv-desktop, on a made-up Japan
 * trip). That map runs on a clock of its own, so each spoken phrase is pinned
 * to the moment of it that it describes, at close to normal speed.
 */
const NOTE = "Asking Nova uses AI, which sends the cards you ask about online to be processed.";
const SCALE = 0.94;
type End = Extract<Part, { kind: "end" }>;
type Plan = { hookTo: number; pins: Array<[number, number]>; end: End; duration: number };
/** A point on the map window (1600×1080), as a point in the scene. */
const spot = (x: number, y: number): [number, number] => [208 + x * SCALE, 26 + y * SCALE];

function plan(voice: FeatureVoice, last: number): Plan {
  const w = (line: number, word = 0) => spoken(voice, line, word);
  const pins: Array<[number, number]> = [
    [lineStart(voice, 1), 96700],            // every card, settling into place
    [lineStart(voice, 2) - 1, 99300],
    [lineStart(voice, 2), 100350],           // cut: a link is drawn
    [w(2, 6) - 1, 102300],
    [w(2, 6), 135300],                       // cut: cards are grouped, and the group named
  ];
  if (last > 3) pins.push(
    [lineStart(voice, 3) - 1, 137400],
    [lineStart(voice, 3), 118600],           // cut: split screen, the video playing and notes being typed beside it
    [w(4, 0) - 1, 124600],
    [w(4, 0), 146400],           // cut: Nova is asked about the map
    [w(4, 6) - 1, 148700],
    [w(4, 6), 150600],                       // it suggests an edit
    [w(4, 10) - 1, 152200],
    [w(4, 10), 153000],                      // nothing changes…
    [w(4, 15), 155800],                      // …until you confirm
    [lineStart(voice, 5) - 1, 156500],
    [lineStart(voice, 5), 164700],           // cut: Share, and the whole map as one file
    [lineStart(voice, 6), 170600],
  );
  else pins.push([lineStart(voice, 3), 137600]);
  const end: End = { kind: "end", from: lineStart(voice, last), name: spoken(voice, last, 0), free: spoken(voice, last, 1) };
  return { hookTo: lineStart(voice, 1), pins, end, duration: sceneLength(voice) };
}
function mapTimeAt(pins: Array<[number, number]>, time: number) {
  if (time <= pins[0][0]) return pins[0][1];
  for (let i = 1; i < pins.length; i += 1) {
    if (time <= pins[i][0]) { const [a, b] = [pins[i - 1], pins[i]]; return a[1] + ((time - a[0]) / Math.max(1, b[0] - a[0])) * (b[1] - a[1]); }
  }
  return pins[pins.length - 1][1];
}

const TABS = ["Kyoto hotels", "Tokyo guide", "Rail pass", "Flights", "Temples", "Packing list"];
/** The hook: one trip, spread over tabs, PDFs and a notes app. */
function Hook({ time, voice }: { time: number; voice: FeatureVoice }) {
  const tabs = ease((time - spoken(voice, 0, 0) + 200) / 500);
  const pdfs = ease((time - spoken(voice, 0, 2)) / 350);
  const notes = ease((time - spoken(voice, 0, 5)) / 350);
  return (
    <div className={styles.mapHook}>
      <div className={styles.browser}>
        <div className={styles.browserTabs}>
          {TABS.map((tab, index) => <span key={tab} style={{ opacity: ease((tabs * TABS.length - index) / 1.2) }}>{tab}</span>)}
        </div>
        <div className={styles.browserBody}><i /><i /><i /><i /><i /></div>
      </div>
      <div className={styles.hookPdfs} style={{ opacity: pdfs, transform: `translateY(${(1 - pdfs) * 18}px)` }}>
        {["Hotel booking.pdf", "Rail tickets.pdf", "Itinerary v3.pdf"].map((name) => <span key={name}><FileText size={30} />{name}</span>)}
      </div>
      <div className={styles.hookNotes} style={{ opacity: notes, transform: `translateY(${(1 - notes) * 18}px) rotate(2deg)` }}>
        <strong><StickyNote size={26} /> Notes</strong>
        <p>Japan ideas</p><p>Things to book</p><p>Kyoto?? ask Sam</p>
      </div>
    </div>
  );
}

function Scene({ time, voice, shape, tall = false }: { time: number; voice: FeatureVoice; shape: Plan; tall?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const mapTime = mapTimeAt(shape.pins, time);
  const latest = useRef(mapTime);
  latest.current = mapTime;
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "nv-map-time", time: mapTime, reduced: false, active: true }, location.origin);
  }, [mapTime]);
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== location.origin || event.data?.type !== "nv-map-ready") return;
      frame.current?.contentWindow?.postMessage({ type: "nv-map-time", time: latest.current, reduced: false, active: true }, location.origin);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  const camera = frameCamera(mapTime, false);
  // The desktop cut fills the frame's width; the short keeps the framed window its camera was set for.
  const scale = tall ? SCALE : 1.2;
  return (
    <div className={styles.appScene} data-full={!tall || undefined}>
      <div className={styles.appWindow} style={{ width: 1600 * scale, height: 1080 * scale }}>
        <div style={{ width: 1600, height: 1080, transform: `scale(${scale})`, transformOrigin: "0 0", overflow: "hidden" }}>
          <iframe
            ref={frame}
            title="NeuVault desktop Vault Map"
            tabIndex={-1}
            allow="autoplay; fullscreen; picture-in-picture"
            src={`/desktop-tour/vault-map/index.html?v=${nativeBuild.version}`}
            style={{ width: 1600, height: 1080, border: 0, display: "block", pointerEvents: "none", transformOrigin: "0 0", transform: `translate(${camera.x}px,${camera.y}px) scale(${camera.zoom})` }}
          />
        </div>
      </div>
      {time < shape.hookTo ? <Hook time={time} voice={voice} /> : null}
      {time >= shape.end.from && !tall ? <WideEnd time={time} part={shape.end} note={NOTE} /> : null}
    </div>
  );
}

const full = FEATURE_VOICE.vaultmap;
const FULL = full ? plan(full, 6) : null;

function shortKeys(voice: FeatureVoice, shape: Plan): CameraKey[] {
  const link = lineStart(voice, 2);
  const group = spoken(voice, 2, 6);
  return [
    [0, 700, 430, 1.2],                                        // the tabs
    [spoken(voice, 0, 2), 760, 560, 1.2],                      // the PDFs
    [spoken(voice, 0, 5) + 300, 1330, 560, 1.3],               // the notes app
    [shape.hookTo - 600, 960, 600, 1.12],                      // all of it
    [shape.hookTo - 1, 960, 600, 1.12],
    [shape.hookTo, ...spot(420, 470), 1.3],                    // cut: the map, left to right
    [link - 1, ...spot(1150, 470), 1.3],
    [link, ...spot(560, 470), 1.5],                            // cut: the link being drawn
    [group - 1, ...spot(600, 470), 1.56],
    [group, ...spot(520, 330), 1.34],                          // cut: the group and its name
    [lineStart(voice, 3) - 1, ...spot(540, 330), 1.4],
    [lineStart(voice, 3), ...spot(420, 560), 1.3],             // cut: the video…
    [spoken(voice, 3, 6), ...spot(440, 560), 1.3],
    [spoken(voice, 3, 8) + 300, ...spot(1190, 470), 1.3],      // …and the note beside it
    [lineStart(voice, 4) - 1, ...spot(1200, 470), 1.3],
    [lineStart(voice, 4), ...spot(1230, 420), 1.3],            // cut: Nova, asked about the map
    [spoken(voice, 4, 10), ...spot(1240, 520), 1.34],          // its proposal
    [lineStart(voice, 5) - 1, ...spot(1240, 600), 1.38],       // and the confirm
    [lineStart(voice, 5), ...spot(1180, 300), 1.3],            // cut: Share
    [spoken(voice, 5, 5), ...spot(800, 520), 1.3],             // the export window
    [shape.end.from, ...spot(800, 540), 1.36],
  ];
}
// The short is the whole video, filmed tall.
const SHORT_KEYS = full && FULL ? shortKeys(full, FULL) : [];

const WideScene = ({ time }: { time: number }) => (full && FULL ? <Scene time={time} voice={full} shape={FULL} /> : null);
const TallScene = ({ time }: { time: number }) => (full && FULL ? (
  <>
    <PanShot time={time} keys={SHORT_KEYS} minZoom={FAR_ZOOM}><Scene time={time} voice={full} shape={FULL} tall /></PanShot>
    {time >= FULL.end.from ? <TallEnd time={time} part={FULL.end} note={NOTE} /> : null}
  </>
) : null);

export const VAULTMAP_FEATURE: SceneEntry[] = full && FULL
  ? [{ name: "NeuVault Vault Map", Scene: WideScene, duration: FULL.duration, voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
export const VAULTMAP_FEATURE_SHORT: SceneEntry[] = full && FULL
  ? [{ name: "NeuVault Vault Map", Scene: TallScene, duration: FULL.duration, voice: { src: full.src, startsAt: LEAD }, captions: [], words: captionsFor(full) }]
  : [];
