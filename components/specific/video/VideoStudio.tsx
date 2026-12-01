"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import DownloadsScene, { DOWNLOADS_CAPTIONS, DOWNLOADS_DURATION, DOWNLOADS_VOICE } from "./DownloadsScene";
import TitleScene, { TITLE_CAPTIONS, TITLE_DURATION, TITLE_VOICE } from "./TitleScene";
import OrganizeScene, { ORGANIZE_CAPTIONS, ORGANIZE_DURATION, ORGANIZE_VOICE } from "./OrganizeScene";
import RemindersScene, { REMINDERS_CAPTIONS, REMINDERS_DURATION, REMINDERS_VOICE } from "./RemindersScene";
import MeetingScene, { MEETING_CAPTIONS, MEETING_DURATION, MEETING_VOICE } from "./MeetingScene";
import MapPlannerScene, { MAPPLANNER_CAPTIONS, MAPPLANNER_DURATION, MAPPLANNER_VOICE } from "./MapPlannerScene";
import AiAppsScene, { AIAPPS_CAPTIONS, AIAPPS_DURATION, AIAPPS_VOICE } from "./AiAppsScene";
import CloseScene, { CLOSE_CAPTIONS, CLOSE_DURATION, CLOSE_VOICE } from "./CloseScene";
import { SHORTS, WIDE_SHORTS, type SceneEntry } from "./shorts";
import WordCaption, { captionWords } from "./WordCaption";
import styles from "./video.module.css";

/**
 * A 1920×1080 stage, scaled to the window, that plays the intro video's scenes.
 *
 *   /video               scene 1 with playback controls
 *   /video?scene=2       another scene
 *   /video?scene=all     every scene, one after another
 *   /video?short=reminders       a short, tall (1080×1920) video for phones
 *   /video?short=reminders-pan   the same story, filmed as a tall frame moving over the wide scenes
 *   /video?clean=1       no controls: what gets recorded
 *   /video?captions=0    without the on-screen caption
 *   /video?captions=words   the wide video with the shorts' word-by-word captions, where the caption bar sits
 *   /video?t=4200        frozen at 4.2 s, for checking a single frame
 */
const SCENES: SceneEntry[] = [
  { name: "Downloads", part: 1, Scene: DownloadsScene, duration: DOWNLOADS_DURATION, voice: DOWNLOADS_VOICE, captions: DOWNLOADS_CAPTIONS },
  { name: "Title", part: 2, Scene: TitleScene, duration: TITLE_DURATION, voice: TITLE_VOICE, captions: TITLE_CAPTIONS },
  { name: "Organizing", part: 3, Scene: OrganizeScene, duration: ORGANIZE_DURATION, voice: ORGANIZE_VOICE, captions: ORGANIZE_CAPTIONS },
  { name: "Reminders", part: 4, Scene: RemindersScene, duration: REMINDERS_DURATION, voice: REMINDERS_VOICE, captions: REMINDERS_CAPTIONS },
  { name: "Meetings", part: 5, Scene: MeetingScene, duration: MEETING_DURATION, voice: MEETING_VOICE, captions: MEETING_CAPTIONS },
  { name: "Vault Map and Planner", part: 6, Scene: MapPlannerScene, duration: MAPPLANNER_DURATION, voice: MAPPLANNER_VOICE, captions: MAPPLANNER_CAPTIONS },
  { name: "ChatGPT and Claude", part: 7, Scene: AiAppsScene, duration: AIAPPS_DURATION, voice: AIAPPS_VOICE, captions: AIAPPS_CAPTIONS },
  { name: "Close", part: 8, Scene: CloseScene, duration: CLOSE_DURATION, voice: CLOSE_VOICE, captions: CLOSE_CAPTIONS },
];
const ALL = -1;

const stamp = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;

export default function VideoStudio() {
  const clock = useRef(0);
  const audio = useRef<HTMLAudioElement>(null);
  const [silent, setSilent] = useState(false);
  // `time` is the position in what is being played: one scene, or all of them.
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scale, setScale] = useState(0.5);
  const [options, setOptions] = useState({ clean: false, captions: true, words: false, ready: false });
  const [picked, setPicked] = useState(0);
  const [short, setShort] = useState<string | null>(null);
  // What is being made: the wide intro video, or one of the tall shorts.
  const scenes = short ? SHORTS[short] : SCENES;
  const tallStage = !!short && !WIDE_SHORTS.has(short);
  const STAGE_W = tallStage ? 1080 : 1920;
  const STAGE_H = tallStage ? 1920 : 1080;
  /** When each scene starts if they are played one after another. */
  const OFFSETS = useMemo(() => scenes.map((_, index) => scenes.slice(0, index).reduce((sum, scene) => sum + scene.duration, 0)), [scenes]);
  const TOTAL = OFFSETS[scenes.length - 1] + scenes[scenes.length - 1].duration;
  const all = picked === ALL;
  const span = all ? TOTAL : scenes[picked].duration;
  // In "all scenes" the scene on stage is whichever one the position falls in.
  const sceneIndex = all ? Math.max(0, OFFSETS.findLastIndex((offset) => time >= offset)) : picked;
  const sceneTime = all ? time - OFFSETS[sceneIndex] : time;
  const { voice, captions, part } = scenes[sceneIndex];
  // The wide video with word captions: the shorts' style, in the caption bar's place,
  // on the scenes that had a caption bar (the title and the close say their own words).
  const banded = options.words && !short;
  const words = banded && part && voice && captions.length ? captionWords(part, voice.startsAt) : scenes[sceneIndex].words;
  // The scene after this one is drawn out of sight while this one plays, so its
  // app screens have loaded by the time it is needed.
  const staged = all && sceneIndex + 1 < scenes.length ? [sceneIndex, sceneIndex + 1] : [sceneIndex];

  const seek = useCallback((value: number, resume = false) => {
    clock.current = Math.max(0, Math.min(span, value));
    setTime(clock.current);
    setPlaying(resume);
  }, [span]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const clean = params.get("clean") === "1";
    const frozen = Number(params.get("t"));
    setOptions({ clean, captions: params.get("captions") !== "0", words: params.get("captions") === "words", ready: true });
    const wantedShort = params.get("short");
    const chosen = wantedShort && SHORTS[wantedShort]?.length ? wantedShort : null;
    const tall = chosen && !WIDE_SHORTS.has(chosen) ? chosen : null;
    setShort(chosen);
    const count = chosen ? SHORTS[chosen].length : SCENES.length;
    const wanted = Number(params.get("scene")) - 1;
    // A short is watched whole unless one of its scenes is asked for.
    if (params.get("scene") === "all" || (chosen && !params.has("scene"))) setPicked(ALL);
    else if (Number.isInteger(wanted) && wanted >= 0 && wanted < count) setPicked(wanted);
    if (params.has("t") && Number.isFinite(frozen)) { clock.current = Math.max(0, frozen); setTime(clock.current); }
    // A browser will not play sound until the page has been clicked, so playback
    // waits at the first frame for the play button. The clean version is recorded
    // without sound and starts by itself.
    else if (clean) setPlaying(true);
    const fit = () => {
      const reserve = clean ? 0 : 64;
      setScale(Math.min(innerWidth / (tall ? 1080 : 1920), (innerHeight - reserve) / (tall ? 1920 : 1080)));
    };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  // The voice follows the scene clock: it starts at its mark and is put back in
  // step whenever the two drift apart (a seek, a pause, a slow frame).
  useEffect(() => {
    const element = audio.current;
    if (!element || !voice) return;
    // A clip can start part-way into its recording (`clipFrom`).
    const at = (sceneTime - voice.startsAt + (voice.clipFrom ?? 0)) / 1000;
    const inVoice = sceneTime >= voice.startsAt && at < (element.duration || Infinity);
    if (!playing || !inVoice) { if (!element.paused) element.pause(); return; }
    if (Math.abs(element.currentTime - at) > 0.18) element.currentTime = at;
    if (element.paused) element.play().then(() => setSilent(false)).catch(() => setSilent(true));
  }, [sceneTime, playing, voice]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (previous) {
        clock.current = Math.min(span, clock.current + Math.min(now - previous, 80));
        setTime(clock.current);
      }
      previous = now;
      if (clock.current >= span) { setPlaying(false); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, span]);

  // For scripts/video/render.cjs: it steps the page one frame at a time and reads
  // where each voice clip belongs.
  useEffect(() => {
    const host = window as unknown as { __nvSeek?: (ms: number) => void; __nvTimeline?: unknown };
    host.__nvSeek = (ms) => seek(ms);
    host.__nvTimeline = {
      total: TOTAL,
      width: STAGE_W,
      height: STAGE_H,
      scenes: scenes.map((scene, index) => ({ name: scene.name, offset: OFFSETS[index], duration: scene.duration, voice: scene.voice })),
    };
    return () => { delete host.__nvSeek; delete host.__nvTimeline; };
  }, [seek, scenes, OFFSETS, TOTAL, STAGE_W, STAGE_H]);

  const pick = (next: number) => {
    setPicked(next);
    clock.current = 0;
    setTime(0);
    setPlaying(true);
    history.replaceState(null, "", `?${short ? `short=${short}&` : ""}${options.words ? "captions=words&" : ""}scene=${next === ALL ? "all" : next + 1}`);
  };
  const caption = options.captions && !banded ? captions.find((c) => sceneTime >= c.from && sceneTime < c.to) : undefined;

  return (
    <div className={styles.studio} data-clean={options.clean || undefined} style={{ visibility: options.ready ? "visible" : "hidden" }}>
      {/* Keep the dev-server badge out of recordings. */}
      {options.clean ? <style>{"nextjs-portal{display:none!important}"}</style> : null}
      <div className={styles.stageBox} style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
        <div className={styles.stage} data-vertical={tallStage ? true : undefined} style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
          <div className={styles.picture}>
          {staged.map((index) => {
              const { Scene, name } = scenes[index];
              const onStage = index === sceneIndex;
              return (
                <div key={name} className={styles.layer} style={{ visibility: onStage ? "visible" : "hidden" }} aria-hidden={!onStage}>
                  <Scene time={onStage ? sceneTime : 0} />
                </div>
              );
            })}
          </div>
          {caption ? <p key={caption.text} className={styles.caption}>{caption.text}</p> : null}
          {words && options.captions ? <WordCaption words={words} time={sceneTime} wide={banded || (!!short && !tallStage)} /> : null}
        </div>
      </div>
      {voice ? <audio key={voice.src} ref={audio} src={voice.src} preload="auto" /> : null}
      {options.clean ? null : (
        <div className={styles.controls}>
          <select className={styles.scenePick} aria-label="Scene" value={picked} onChange={(e) => pick(Number(e.target.value))}>
            <option value={ALL}>All scenes</option>
            {scenes.map((scene, index) => <option key={scene.name} value={index}>Scene {index + 1} · {scene.name}</option>)}
          </select>
          <button type="button" onClick={() => (time >= span ? seek(0, true) : setPlaying(!playing))} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <input type="range" aria-label="Progress" min={0} max={span} step={50} value={time} onChange={(e) => seek(Number(e.target.value))} />
          <span className={styles.clock}>
            {all ? `${stamp(time)} / ${stamp(span)} · scene ${sceneIndex + 1}` : `${(time / 1000).toFixed(1)} / ${(span / 1000).toFixed(1)}s`}
          </span>
          <button type="button" onClick={() => seek(0, true)} aria-label="Replay"><RotateCcw size={16} /></button>
          {silent ? <span className={styles.sceneName}>Press play for sound</span> : null}
        </div>
      )}
    </div>
  );
}
