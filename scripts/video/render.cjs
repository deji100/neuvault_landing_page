/* eslint-disable @typescript-eslint/no-require-imports */
// Renders the intro video from the dev-only /video page.
//
//   NODE_PATH=<folder with playwright-core>/node_modules node scripts/video/render.cjs [out.mp4]
//
// Needs the dev server on :3000, Google Chrome and ffmpeg. The page is stepped one
// frame at a time (it is never played), so every frame is drawn at exactly its
// own moment however slow the machine is. The voice clips are then laid in at the
// times the page reports, and the two are joined.
//
//   FPS=30  FROM=0  TO=<ms>  FRAMES=<dir>   optional
//   SHORT=reminders   a tall 1080×1920 short instead of the wide video (WIDE=1 for a 1920×1080 entry)
//   MUSIC=<file>      a music bed, mixed under the voice and lowered while it speaks
//   SCALE=2  CRF=15    draw the page at double size and scale down: sharper text
//   CAPTIONS=words    the wide video with the shorts' word-by-word captions in place of the caption bar
const { chromium } = require("playwright-core");
const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const short = process.env.SHORT || "";
const captioned = process.env.CAPTIONS === "words" && !short;
const out = path.resolve(process.argv[2] || path.join(root, "../intro-video", short ? `neuvault-short-${short}.mp4` : captioned ? "neuvault-intro-captions.mp4" : "neuvault-intro.mp4"));
const fps = Number(process.env.FPS || 30);
const frames = path.resolve(process.env.FRAMES || path.join(path.dirname(out), short ? `frames-${short}` : captioned ? "frames-captions" : "frames"));
const base = process.env.BASE_URL || "http://localhost:3000";

(async () => {
  fs.rmSync(frames, { recursive: true, force: true });
  fs.mkdirSync(frames, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: short && process.env.WIDE !== "1" ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: Number(process.env.SCALE || 1) });
  const problems = [];
  page.on("pageerror", (error) => problems.push(error.message));
  await page.goto(`${base}/video?${short ? `short=${short}&` : ""}${captioned ? "captions=words&" : ""}scene=all&clean=1&t=0`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => typeof window.__nvSeek === "function");
  const timeline = await page.evaluate(() => window.__nvTimeline);
  const from = Number(process.env.FROM || 0);
  const to = Math.min(timeline.total, Number(process.env.TO || timeline.total));
  const count = Math.ceil(((to - from) / 1000) * fps);
  const started = Date.now();
  let scene = -1;
  for (let n = 0; n < count; n += 1) {
    const time = from + (n * 1000) / fps;
    const now = timeline.scenes.findLastIndex((s) => time >= s.offset);
    await page.evaluate((ms) => new Promise((done) => {
      window.__nvSeek(ms);
      requestAnimationFrame(() => requestAnimationFrame(done));
    }), time);
    // The app screens live in frames of their own: give them a moment to draw,
    // and longer when a scene has only just come on stage.
    await page.waitForTimeout(now !== scene ? 1200 : 70);
    // Filmed takes are shown a frame at a time: wait until this one has loaded.
    await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
    scene = now;
    await page.screenshot({ path: path.join(frames, `f${String(n).padStart(5, "0")}.jpg`), type: "jpeg", quality: 96 });
    if (n % 150 === 0) console.log(`frame ${n}/${count}  scene ${now + 1}  ${Math.round((Date.now() - started) / 1000)}s`);
  }
  await browser.close();
  if (problems.length) console.log("page errors:", problems.slice(0, 5));

  // The voice: each clip delayed to its place, mixed, and levelled for the web.
  const voiced = timeline.scenes.filter((s) => s.voice && s.offset + s.voice.startsAt >= from && s.offset < to);
  const inputs = voiced.flatMap((s) => ["-i", path.join(root, "public", s.voice.src)]);
  // A clip may start part-way into its recording (`clipFrom`).
  const delays = voiced.map((s, i) => `[${i + 1}:a]atrim=start=${(s.voice.clipFrom || 0) / 1000},asetpts=PTS-STARTPTS,adelay=${Math.round(s.offset + s.voice.startsAt - from)}:all=1[a${i}]`);
  const seconds = (to - from) / 1000;
  const music = process.env.MUSIC ? path.resolve(process.env.MUSIC) : "";
  if (music) inputs.push("-stream_loop", "-1", "-i", music);
  const voiceMix = `${voiced.map((_, i) => `[a${i}]`).join("")}amix=inputs=${voiced.length}:normalize=0,apad,atrim=0:${seconds},loudnorm=I=-16:TP=-1.5:LRA=11`;
  const filter = [
    ...delays,
    ...(music
      ? [
          `${voiceMix},asplit=2[voice][key]`,
          `[${voiced.length + 1}:a]atrim=0:${seconds},volume=${process.env.MUSIC_GAIN || "4dB"},afade=t=in:d=1.5,afade=t=out:st=${Math.max(0, seconds - 3)}:d=3[bed]`,
          "[bed][key]sidechaincompress=threshold=0.015:ratio=5:attack=25:release=450:makeup=1[ducked]",
          "[voice][ducked]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false[aout]",
        ]
      : [`${voiceMix}[aout]`]),
    `[0:v]${Number(process.env.SCALE || 1) > 1 ? `scale=iw/${process.env.SCALE}:ih/${process.env.SCALE}:flags=lanczos,` : ""}fade=t=in:st=0:d=0.35,fade=t=out:st=${Math.max(0, seconds - 0.6)}:d=0.6,format=yuv420p[vout]`,
  ].join(";");
  const result = spawnSync("ffmpeg", [
    "-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(frames, "f%05d.jpg"), ...inputs,
    "-filter_complex", filter, "-map", "[vout]", "-map", "[aout]",
    "-c:v", "libx264", "-preset", "slow", "-crf", process.env.CRF || "17", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
    "-movflags", "+faststart", "-t", String(seconds), out,
  ], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status || 1);
  console.log(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate", "-of", "default=nw=1", out]).toString());
  console.log("wrote", out);
})();
