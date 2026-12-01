import styles from "./video.module.css";

/**
 * A tall frame held over the wide scene, like a phone filming a monitor up close.
 * It shows a 1080×1920 window onto the 1920×1080 scene, enlarged, and travels to
 * wherever the action is. `keys` are [scene time, centre x, centre y, zoom] in
 * the wide scene's own pixels; the frame eases from one to the next and sways a
 * little, as a hand does.
 */
export type CameraKey = [time: number, x: number, y: number, zoom: number];
const WIDE_W = 1920;
const WIDE_H = 1080;
const TALL_W = 1080;
const TALL_H = 1920;
/** The least zoom at which the wide scene still fills the tall frame, with room to sway. */
export const MIN_ZOOM = 1.86;
/**
 * A dark scene can be filmed from further back: the frame's own background is
 * the scene's edge color, so the space above and below reads as more of it.
 */
export const FAR_ZOOM = 1.08;

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function cameraAt(keys: CameraKey[], time: number, minZoom = MIN_ZOOM) {
  let index = keys.findIndex((key) => key[0] > time);
  if (index < 0) index = keys.length;
  const a = keys[Math.max(0, index - 1)];
  const b = keys[Math.min(keys.length - 1, index)];
  const k = a === b ? 0 : ease((time - a[0]) / Math.max(1, b[0] - a[0]));
  const zoom = Math.max(minZoom, mix(a[3], b[3], k));
  // The hand: a slow drift of a few pixels and a fraction of a degree.
  const x = mix(a[1], b[1], k) + Math.sin(time / 1150) * 5 + Math.sin(time / 430 + 1) * 1.5;
  const y = mix(a[2], b[2], k) + Math.sin(time / 1500 + 2) * 4 + Math.sin(time / 520) * 1.5;
  const halfW = TALL_W / 2 / zoom + 6;
  const halfH = TALL_H / 2 / zoom + 6;
  return {
    zoom,
    // Never past an edge; and when the scene is shorter than the frame, centred on it.
    x: halfW * 2 >= WIDE_W ? WIDE_W / 2 : Math.max(halfW, Math.min(WIDE_W - halfW, x)),
    y: halfH * 2 >= WIDE_H ? WIDE_H / 2 : Math.max(halfH, Math.min(WIDE_H - halfH, y)),
    tilt: Math.sin(time / 1900 + 0.6) * 0.22,
  };
}

export default function PanShot({ time, keys, minZoom, children }: { time: number; keys: CameraKey[]; minZoom?: number; children: React.ReactNode }) {
  const camera = cameraAt(keys, time, minZoom);
  return (
    <div className={styles.panShot}>
      <div
        className={styles.panWide}
        style={{ transform: `translate(${TALL_W / 2}px, ${TALL_H / 2}px) rotate(${camera.tilt}deg) scale(${camera.zoom}) translate(${-camera.x}px, ${-camera.y}px)` }}
      >
        {children}
      </div>
      <i className={styles.panVignette} />
    </div>
  );
}
