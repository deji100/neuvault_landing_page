import { useEffect, useRef } from "react";
import PlannerDemo from "@/components/specific/home/PlannerDemo";
import { frameCamera } from "@/components/specific/home/vault-map/mapProject";
import nativeBuild from "@/public/desktop-tour/vault-map/source-manifest.json";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 6: Vault Map and Planner, paced to the voiceover (vo-6). Three pieces of
 * the website's tours (the real desktop screens): linking cards on the map,
 * a Planner task with a note and a PDF attached, and sharing the map.
 */
const voice = VOICE[6];
const LEAD = 500;
const TAIL = 1800;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 Link 1 related 2 files 3 on 4 a 5 Vault 6 Map 7 and 8 turn 9 them 10 into 11 tasks 12 in
// 13 your 14 Planner 15 You 16 can 17 also 18 share 19 the 20 whole 21 map 22 with 23 its
// 24 files 25 and 26 notes 27 inside
export const MAPPLANNER_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const MAPPLANNER_DURATION = LEAD + (voice?.duration ?? 8400) + TAIL;
const PLANNER_FROM = word(7, 2150);
const SHARE_FROM = word(15, 4320);
/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const MAPPLANNER_MARKS = { lead: LEAD, on: word(3, 1210), map: word(6, 1810), planner: PLANNER_FROM, tasks: word(11, 3010), yourPlanner: word(14, 3770), share: SHARE_FROM, shareWord: word(18, 5140), whole: word(20, 5690), files: word(24, 6830), inside: word(27, 7810) };
export const MAPPLANNER_CAPTIONS = [
  { from: word(0, 70), to: PLANNER_FROM - 80, text: "Link related files on a Vault Map," },
  { from: PLANNER_FROM, to: SHARE_FROM - 80, text: "and turn them into tasks in your Planner." },
  { from: SHARE_FROM, to: MAPPLANNER_DURATION, text: "You can also share the whole map, with its files and notes inside." },
];

type Pins = Array<[number, number]>;
/** [scene time, Vault Map tour time]. */
const MAP_PINS: Pins = [
  [0, 99200],                       // the cards are arranged in a row
  [word(0, 70), 100200],
  [word(3, 1210), 102100],          // "on a Vault Map": the first link is drawn
  [word(6, 1810), 106100],          // "Map": the second
  [SHARE_FROM - 1, 107600],
  [SHARE_FROM, 163000],             // cut: back on the map for sharing
  [word(18, 5140), 163500],         // "share": the Share button
  [word(20, 5690), 166200],         // "whole map": the export window
  [word(24, 6830), 169600],         // "files": what goes into the package
  [word(27, 7810), 173100],         // "inside": confirmed
  [MAPPLANNER_DURATION, 175400],
];
/** [scene time, Planner tour time]. */
const PLANNER_PINS: Pins = [
  [0, 4800],
  [PLANNER_FROM, 4800],             // the new task, about to attach a note
  [word(11, 3010), 7300],           // "tasks": the PDF is attached too
  [word(14, 3770), 8700],           // "Planner": saved, and on the agenda
  [SHARE_FROM, 8950],
  [MAPPLANNER_DURATION, 8950],
];
function at(pins: Pins, time: number) {
  for (let i = 1; i < pins.length; i += 1) {
    const [toScene, toTour] = pins[i];
    if (time <= toScene) {
      const [fromScene, fromTour] = pins[i - 1];
      return fromTour + ((time - fromScene) / Math.max(1, toScene - fromScene)) * (toTour - fromTour);
    }
  }
  return pins[pins.length - 1][1];
}

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const SCALE = 0.94;

export default function MapPlannerScene({ time }: { time: number }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const mapTime = at(MAP_PINS, time);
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

  // The Planner fades in over the map for its sentence, then out again.
  const planner = Math.min(ease((time - PLANNER_FROM + 120) / 240), 1 - ease((time - SHARE_FROM + 120) / 240));
  const camera = frameCamera(mapTime, false);
  return (
    <div className={styles.appScene}>
      <div className={styles.appWindow} style={{ position: "relative", width: 1600 * SCALE, height: 1080 * SCALE }}>
        <div style={{ width: 1600, height: 1080, transform: `scale(${SCALE})`, transformOrigin: "0 0", overflow: "hidden" }}>
          <iframe
            ref={frame}
            title="NeuVault desktop Vault Map"
            tabIndex={-1}
            allow="autoplay; fullscreen; picture-in-picture"
            src={`/desktop-tour/vault-map/index.html?v=${nativeBuild.version}`}
            style={{ width: 1600, height: 1080, border: 0, display: "block", pointerEvents: "none", transformOrigin: "0 0", transform: `translate(${camera.x}px,${camera.y}px) scale(${camera.zoom})`, transition: "transform 350ms cubic-bezier(.2,.7,.2,1)" }}
          />
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: planner, visibility: planner > 0 ? "visible" : "hidden", background: "#0b0b0f" }}>
          <PlannerDemo stageTime={at(PLANNER_PINS, time)} />
        </div>
      </div>
    </div>
  );
}
