import { useEffect, useRef } from "react";
import { Bell, FileText } from "lucide-react";
import AppLogo from "@/components/general/AppLogo";
import nativeBuild from "@/public/desktop-tour/reminders/source-manifest.json";
import { reminderFrame } from "@/components/specific/home/reminders/reminderProject";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 4: reminders. The website's Reminders tour (the real desktop screens)
 * paced to the voiceover (vo-4), then the five notices appearing one by one as
 * they are named.
 */
const voice = VOICE[4];
const LEAD = 700;
const TAIL = 1600;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 It 1 finds 2 the 3 dates 4 inside 5 like 6 a 7 renewal 8 or 9 an 10 expiry 11 and 12 sets
// 13 the 14 reminders 15 for 16 you 17 automatically 18 You 19 can 20 also 21 set 22 your 23 own
// 24 reminder 25 on 26 any 27 document 28 You're 29 reminded 30 a 31 month 32 two 33 weeks
// 34 two 35 days 36 and 37 a 38 day 39 before 40 and 41 again 42 on 43 the 44 due 45 date
export const REMINDERS_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const REMINDERS_DURATION = LEAD + (voice?.duration ?? 15200) + TAIL;
export const REMINDERS_CAPTIONS = [
  { from: word(0, 70), to: word(11, 3810) - 80, text: "It finds the dates inside, like a renewal or an expiry," },
  { from: word(11, 3810), to: word(18, 6280) - 80, text: "and sets the reminders for you automatically." },
  { from: word(18, 6280), to: word(28, 9360) - 80, text: "You can also set your own reminder on any document." },
  { from: word(28, 9360), to: word(40, 13600) - 60, text: "You're reminded a month, two weeks, two days and a day before," },
  { from: word(40, 13600), to: REMINDERS_DURATION, text: "and again on the due date." },
];

const OWN = word(18, 6280);    // "You can also": cut to setting a reminder by hand
const LADDER = word(28, 9360); // "You're reminded": cut to the list, and the notices
/** [scene time, tour time]. Two pins a millisecond apart are a cut. */
const PINS: Array<[number, number]> = [
  [0, 300],
  [word(0, 70), 800],              // "It finds the dates": the Reminders list
  [word(5, 1650), 3600],
  [word(7, 2010), 4000],           // "renewal": the lease opens on the date found in it
  [word(11, 3810), 6900],
  [word(17, 5040), 8200],          // "automatically": back on the list
  [OWN - 1, 8400],
  [OWN, 16000],                    // a document in the Vault
  [word(21, 6980), 18000],         // "set": importance
  [word(24, 7680), 21000],         // "reminder": the note
  [word(27, 8580), 24500],         // "document": the date and time
  [LADDER - 1, 26800],             // saved
  [LADDER, 30600],                 // the list again, with the new reminder in it
  [REMINDERS_DURATION, 32400],
];
function tourTimeAt(time: number) {
  for (let i = 1; i < PINS.length; i += 1) {
    const [toScene, toTour] = PINS[i];
    if (time <= toScene) {
      const [fromScene, fromTour] = PINS[i - 1];
      return fromTour + ((time - fromScene) / Math.max(1, toScene - fromScene)) * (toTour - fromTour);
    }
  }
  return PINS[PINS.length - 1][1];
}

/** The notices for the policy from scene 3, which renews on February 3. */
const NOTICES = [
  { at: word(30, 10350), label: "A month before", date: "Jan 4" },
  { at: word(32, 10980), label: "Two weeks before", date: "Jan 20" },
  { at: word(34, 11630), label: "Two days before", date: "Feb 1" },
  { at: word(37, 12570), label: "A day before", date: "Feb 2" },
  { at: word(42, 14220), label: "On the due date", date: "Feb 3", due: true },
];

/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const REMINDERS_MARKS = { lead: LEAD, like: word(5, 1650), renewal: word(7, 2010), sets: word(11, 3810), automatically: word(17, 5040), own: OWN, ladder: LADDER, notices: NOTICES.map((notice) => notice.at) };

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const SCALE = 0.94;
const TALL_APP = 1.02;

export default function RemindersScene({ time, vertical = false }: { time: number; vertical?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const tour = tourTimeAt(time);
  const latest = useRef(tour);
  latest.current = tour;
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "nv-reminder-time", time: tour, reduced: false, active: true }, location.origin);
  }, [tour]);
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== location.origin || event.data?.type !== "nv-reminder-ready") return;
      frame.current?.contentWindow?.postMessage({ type: "nv-reminder-time", time: latest.current, reduced: false, active: true }, location.origin);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  const camera = reminderFrame(tour, false);
  const ladder = ease((time - LADDER) / 500);
  const app = (
    <iframe
      ref={frame}
      title="NeuVault desktop Reminders"
      tabIndex={-1}
      src={`/desktop-tour/reminders/index.html?v=${nativeBuild.version}`}
      style={{ width: 1600, height: 1080, border: 0, display: "block", pointerEvents: "none", transformOrigin: "0 0", transform: `translate(${camera.x}px,${camera.y}px) scale(${camera.zoom})`, transition: "transform 300ms cubic-bezier(.2,.7,.2,1)" }}
    />
  );
  // The tall version for phones: the app is cropped to its main column (the
  // sidebar is left out) so its text stays readable, and the notices stack.
  if (vertical) {
    return (
      <div className={styles.shortScene}>
        <header className={styles.shortHead}><AppLogo size={76} /><strong>NeuVault</strong><span>Reminders</span></header>
        <div className={styles.shortApp}>
          <div style={{ width: 1600, height: 1080, transform: `translate(${-225 * TALL_APP}px,0) scale(${TALL_APP})`, transformOrigin: "0 0" }}>{app}</div>
        </div>
        {ladder > 0 ? (
          <div className={styles.tallLadder} style={{ opacity: ladder }}>
            <div className={styles.tallLadderCard} style={{ transform: `translateY(${(1 - ladder) * 24}px)` }}>
              <div className={styles.ladderDoc}>
                <span><FileText size={40} /></span>
                <div><strong>Car insurance policy</strong><em>Renews February 3</em></div>
              </div>
              <div className={styles.tallSteps}>
                <i className={styles.tallLine} />
                <i className={styles.tallLine} style={{ background: "#ffb340", transform: `scaleY(${Math.max(0, Math.min(1, (time - NOTICES[0].at) / (NOTICES[4].at - NOTICES[0].at)))})` }} />
                {NOTICES.map((notice) => {
                  const on = ease((time - notice.at) / 320);
                  return (
                    <div key={notice.label} className={styles.tallStep} data-due={notice.due || undefined} style={{ opacity: 0.28 + on * 0.72 }}>
                      <span style={{ transform: `scale(${0.7 + on * 0.3})` }}><Bell size={40} /></span>
                      <strong>{notice.label}</strong>
                      <em>{notice.date}</em>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className={styles.appScene}>
      <div className={styles.appWindow} style={{ width: 1600 * SCALE, height: 1080 * SCALE }}>
        <div style={{ width: 1600, height: 1080, transform: `scale(${SCALE})`, transformOrigin: "0 0", overflow: "hidden" }}>
          {app}
        </div>
      </div>

      {ladder > 0 ? (
        <div className={styles.ladder} style={{ opacity: ladder }}>
          <div className={styles.ladderCard} style={{ transform: `translateY(${(1 - ladder) * 20}px)` }}>
            <div className={styles.ladderDoc}>
              <span><FileText size={34} /></span>
              <div><strong>Car insurance policy</strong><em>Renews February 3</em></div>
            </div>
            <div className={styles.ladderRow}>
              <i className={styles.ladderLine} />
              <i className={styles.ladderLine} style={{ background: "#ffb340", transform: `scaleX(${Math.max(0, Math.min(1, (time - NOTICES[0].at) / (NOTICES[4].at - NOTICES[0].at)))})` }} />
              {NOTICES.map((notice) => {
                const on = ease((time - notice.at) / 320);
                return (
                  <div key={notice.label} className={styles.ladderStep} data-due={notice.due || undefined} style={{ opacity: 0.28 + on * 0.72 }}>
                    <span style={{ transform: `scale(${0.7 + on * 0.3})` }}><Bell size={30} /></span>
                    <strong>{notice.label}</strong>
                    <em>{notice.date}</em>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
