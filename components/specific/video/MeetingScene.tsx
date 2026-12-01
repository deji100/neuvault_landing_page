import { Check, MicOff, Video, X } from "lucide-react";
import AppLogo from "@/components/general/AppLogo";
import { VOICE } from "./voiceCues";
import styles from "./video.module.css";

/**
 * Scene 5: meetings, paced to the voiceover (vo-5). First a call with NeuVault
 * recording on the same device and no bot among the participants; then the note
 * it becomes, section by section as each is named; then the transcript's
 * "Speaker 1 / Speaker 2" turning into names once they have been said aloud.
 * The meeting and the people in it are made up.
 */
const voice = VOICE[5];
const LEAD = 600;
const TAIL = 1500;
const word = (n: number, fallback: number) => LEAD + (voice?.words[n]?.from ?? fallback);
//  0 Record 1 a 2 meeting 3 on 4 your 5 own 6 device 7 No 8 bot 9 joins 10 the 11 call 12 You 13 get
// 14 a 15 structured 16 note 17 with 18 an 19 overview 20 key 21 points 22 action 23 items 24 and
// 25 the 26 full 27 transcript 28 And 29 when 30 people 31 say 32 their 33 names 34 NeuVault
// 35 labels 36 each 37 speaker 38 by 39 name
export const MEETING_VOICE = voice ? { src: voice.src, startsAt: LEAD } : null;
export const MEETING_DURATION = LEAD + (voice?.duration ?? 14000) + TAIL;
export const MEETING_CAPTIONS = [
  { from: word(0, 90), to: word(7, 2290) - 80, text: "Record a meeting on your own device." },
  { from: word(7, 2290), to: word(12, 4010) - 80, text: "No bot joins the call." },
  { from: word(12, 4010), to: word(22, 7080) - 60, text: "You get a structured note, with an overview, key points," },
  { from: word(22, 7080), to: word(28, 9840) - 80, text: "action items, and the full transcript." },
  { from: word(28, 9840), to: MEETING_DURATION, text: "When people say their names, NeuVault labels each speaker by name." },
];
const T = {
  noBot: word(7, 2290),
  note: word(12, 4010),
  overview: word(18, 5360),
  keyPoints: word(20, 6270),
  actions: word(22, 7080),
  transcript: word(25, 8280),
  names: word(28, 9840),
  said: word(31, 10560),     // "say their names": the introductions light up
  labels: word(35, 12050),   // "labels": Speaker 1 and 2 become Maya and Daniel
};

/** The scene's moments and its voice lead-in, for a camera that follows them. */
export const MEETING_MARKS = { ...T, lead: LEAD, device: word(3, 950) };

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const rise = (time: number, at: number, span = 380) => ease((time - at) / span);

const PEOPLE = [
  { name: "Maya", initial: "M", color: "#5e5ce6" },
  { name: "Daniel", initial: "D", color: "#30b0c7" },
  { name: "You", initial: "Y", color: "#ff9f0a" },
];
const LINES = [
  { speaker: 0, generic: "Speaker 1", at: "00:04", before: "Hi both, ", said: "I'm Maya", after: " from the design studio. Thanks for making the time." },
  { speaker: 1, generic: "Speaker 2", at: "00:11", before: "Good to meet you. ", said: "Daniel here", after: ", I'll be running the build on site." },
  { speaker: 0, generic: "Speaker 1", at: "00:19", before: "Great. Let's start with the timeline, then the budget.", said: "", after: "" },
  { speaker: 1, generic: "Speaker 2", at: "00:27", before: "Cabinets are the long lead. If we order by Friday we hold the March start.", said: "", after: "" },
];

function Section({ title, on, dim, children }: { title: string; on: number; dim: number; children: React.ReactNode }) {
  return (
    <section className={styles.noteSection} style={{ opacity: (0.16 + on * 0.84) * (1 - dim * 0.72), transform: `translateY(${(1 - on) * 14}px)`, borderColor: on > 0.5 && on < 1 ? "#2f7cf6" : undefined }}>
      <h4>{title}</h4>
      {children}
    </section>
  );
}

export default function MeetingScene({ time }: { time: number }) {
  const toNote = ease((time - T.note + 250) / 500);
  const noBot = rise(time, T.noBot, 450);
  const seconds = 3 + Math.floor(time / 1000);
  const speaking = Math.floor(time / 1700) % 2;
  const dim = rise(time, T.names, 500);
  const said = rise(time, T.said, 400);
  const named = rise(time, T.labels, 360);

  return (
    <div className={styles.appScene} style={{ paddingTop: 0 }}>
      {toNote < 1 ? (
        <div className={styles.callStage} style={{ opacity: 1 - toNote, transform: `scale(${1 - toNote * 0.04})` }}>
          <div className={styles.callWindow}>
            <header><Video size={24} /><span>Kitchen renovation kickoff</span><em>3 in the call</em></header>
            <div className={styles.callGrid}>
              {PEOPLE.map((person, index) => (
                <div key={person.name} className={styles.callTile} data-speaking={index === speaking || undefined}>
                  <span style={{ background: person.color }}>{person.initial}</span>
                  <strong>{person.name}</strong>
                </div>
              ))}
              <div className={styles.callTile} data-bot style={{ opacity: 1 - noBot * 0.55 }}>
                <span><MicOff size={40} /></span>
                <strong>Notetaker bot</strong>
                <i style={{ opacity: noBot, transform: `scale(${0.7 + noBot * 0.3})` }}><X size={150} strokeWidth={2.5} /></i>
                <b style={{ opacity: noBot }}>Not needed</b>
              </div>
            </div>
          </div>
          <aside className={styles.recorder}>
            <div className={styles.recorderTop}><AppLogo size={54} /><div><strong>NeuVault</strong><em>Recording on this device</em></div></div>
            <div className={styles.recorderTime}><i />{`00:${String(seconds).padStart(2, "0")}`}</div>
            <div className={styles.wave}>
              {Array.from({ length: 34 }, (_, i) => (
                <span key={i} style={{ height: 10 + Math.abs(Math.sin(time / 190 + i * 0.9) * Math.cos(time / 310 + i * 0.37)) * 62 }} />
              ))}
            </div>
            <p>Meeting audio and your microphone. Nothing joins the call.</p>
          </aside>
        </div>
      ) : null}

      {toNote > 0 ? (
        <div className={styles.noteStage} style={{ opacity: toNote, transform: `translateY(${(1 - toNote) * 24}px)` }}>
          <header className={styles.noteHead}>
            <div><strong>Kitchen renovation kickoff</strong><em>Meeting · 32 min · recorded on this device</em></div>
            <span>Note &amp; Voice</span>
          </header>
          <div className={styles.noteGrid}>
            <div className={styles.noteLeft}>
              <Section title="Overview" on={rise(time, T.overview)} dim={dim}>
                <p>Maya and Daniel agreed the plan for the kitchen renovation: a March start, a four-week build, and a cabinet order this week to protect the schedule.</p>
              </Section>
              <Section title="Key points" on={rise(time, T.keyPoints)} dim={dim}>
                <ul><li>Build starts March 9 and runs four weeks.</li><li>Cabinets have a five-week lead time.</li><li>Budget holds if the layout stays as drawn.</li></ul>
              </Section>
              <Section title="Action items" on={rise(time, T.actions)} dim={dim}>
                <ul className={styles.todo}>
                  <li><i><Check size={18} /></i>Order the cabinets by Friday <em>Daniel</em></li>
                  <li><i /> Send the final layout drawing <em>Maya</em></li>
                  <li><i /> Confirm the electrician&apos;s dates <em>Daniel</em></li>
                </ul>
              </Section>
            </div>
            <section className={styles.transcript} style={{ opacity: 0.16 + rise(time, T.transcript) * 0.84, borderColor: dim > 0.5 ? "#2f7cf6" : undefined }}>
              <h4>Transcript</h4>
              {LINES.map((line, index) => (
                <div key={index} className={styles.turn}>
                  <header>
                    <span className={styles.who} style={{ background: named > 0.5 ? PEOPLE[line.speaker].color : "#3a3d46" }}>
                      {named > 0.5 ? PEOPLE[line.speaker].name : line.generic}
                    </span>
                    <time>{line.at}</time>
                  </header>
                  <p>{line.before}{line.said ? <mark style={{ backgroundColor: `rgba(255,179,64,${said * 0.34})`, color: said > 0.5 ? "#ffd596" : undefined }}>{line.said}</mark> : null}{line.after}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}
