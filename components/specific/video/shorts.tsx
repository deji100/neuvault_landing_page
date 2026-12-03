import CloseTall, { CLOSE_TALL_DURATION, CLOSE_TALL_VOICE } from "./CloseTall";
import MapPlannerScene, { MAPPLANNER_DURATION, MAPPLANNER_MARKS as P, MAPPLANNER_VOICE } from "./MapPlannerScene";
import TitleScene, { TITLE_DURATION, TITLE_MARKS as TT, TITLE_VOICE } from "./TitleScene";
import CloseShort, { CLOSE_SHORT_CAPTIONS, CLOSE_SHORT_DURATION, CLOSE_SHORT_VOICE } from "./CloseShort";
import DownloadsScene, { DOWNLOADS_CAPTIONS, DOWNLOADS_DURATION, DOWNLOADS_MARKS as D, DOWNLOADS_VOICE } from "./DownloadsScene";
import PanShot, { FAR_ZOOM, MIN_ZOOM, type CameraKey } from "./PanShot";
import RemindersScene, { REMINDERS_CAPTIONS, REMINDERS_DURATION, REMINDERS_MARKS as R, REMINDERS_VOICE } from "./RemindersScene";
import AiAppsScene, { AIAPPS_DURATION, AIAPPS_MARKS as A, AIAPPS_VOICE } from "./AiAppsScene";
import MeetingScene, { MEETING_DURATION, MEETING_MARKS as M, MEETING_VOICE } from "./MeetingScene";
import OrganizeScene, { ORGANIZE_DURATION, ORGANIZE_MARKS as O, ORGANIZE_VOICE } from "./OrganizeScene";
import { captionWords, type CaptionWord } from "./WordCaption";
import { REMINDERS_FEATURE, REMINDERS_FEATURE_SHORT } from "./RemindersFeature";
import { ORGANIZATION_FEATURE, ORGANIZATION_FEATURE_SHORT } from "./OrganizationFeature";
import { PLANNER_FEATURE, PLANNER_FEATURE_SHORT } from "./PlannerFeature";
import { VAULTMAP_FEATURE, VAULTMAP_FEATURE_SHORT } from "./VaultMapFeature";
import { NOTEVOICE_FEATURE, NOTEVOICE_FEATURE_SHORT } from "./NoteVoiceFeature";
import { BACKUP_FEATURE, BACKUP_FEATURE_SHORT } from "./BackupFeature";
import { AIVOICE_FEATURE, AIVOICE_FEATURE_SHORT } from "./AiVoiceFeature";
import { AIVOICE_PHONE_FEATURE, AIVOICE_PHONE_FEATURE_SHORT } from "./AiVoicePhoneFeature";
import { AITOUR_CUT_FEATURE, AITOUR_CUT_FEATURE_SHORT, AITOUR_FEATURE, AITOUR_FEATURE_SHORT } from "./AiTourFeature";
import { AICHAT_FEATURE, AICHAT_FEATURE_SHORT } from "./AiChatFeature";

/** Short, tall (1080×1920) videos: the hook, one feature, and the close. */
export type Voice = { src: string; startsAt: number; clipFrom?: number } | null;
export type SceneEntry = {
  name: string;
  Scene: (props: { time: number }) => React.ReactNode;
  duration: number;
  voice: Voice;
  captions: Array<{ from: number; to: number; text: string }>;
  /** Word-by-word captions, in place of the caption bar. */
  words?: CaptionWord[];
  /** Which voiceover part the scene speaks, for captions made on request. */
  part?: number;
};

const DownloadsTall = ({ time }: { time: number }) => <DownloadsScene time={time} vertical />;
const RemindersTall = ({ time }: { time: number }) => <RemindersScene time={time} vertical />;

// ---- "reminders-pan": the wide scenes, filmed by a tall frame that travels over them ----

/** In a feed the first second decides, so the hook starts this far into its scene: the voice comes in at half a second. */
const HOOK_SKIP = D.lead - 500;
const Z = MIN_ZOOM;
const HOOK_KEYS: CameraKey[] = [
  [0, 1000, 540, Z],                       // the crowded folder
  [D.toSearch, 1000, 540, Z],
  [D.click - 150, 1640, 500, 1.96],        // across to the search field
  [D.results, 1640, 500, 1.96],            // "insurance" is typed
  [D.results + 500, 1076, 540, Z],         // back to the folder: No Results
  [D.clear, 1076, 540, Z],
  [D.reveal + 350, 1200, 600, 2.02],       // in on the scan and its label
  [DOWNLOADS_DURATION, 1215, 600, 2.06],
];
const HookPan = ({ time }: { time: number }) => (
  <PanShot time={time + HOOK_SKIP} keys={HOOK_KEYS}><DownloadsScene time={time + HOOK_SKIP} /></PanShot>
);

// The five notices sit in a row on the wide scene; the frame visits each as it is named.
const NOTICE_X = [381, 670, 960, 1250, 1539];
// The app window sits at 0.94 of its size, 208 px in and 26 px down on the wide scene.
const REMINDERS_KEYS: CameraKey[] = [
  [0, 922, 540, 1.1],                      // the whole Reminders list, from further back
  [R.lead, 922, 540, 1.1],
  [R.like, 770, 400, 1.7],                 // in on two reminders and their "AI detected" marks
  [R.renewal + 250, 965, 540, 1.36],        // the lease, where one date came from
  [R.sets, 965, 540, 1.4],
  [R.automatically, 1140, 400, 1.7],       // back on the list: the countdowns
  [R.own - 1, 1150, 400, 1.72],
  [R.own, 960, 540, 1.42],                 // cut: setting a reminder by hand
  [R.ladder - 1, 960, 560, 1.58],          // easing in as it is filled out
  [R.ladder, 520, 470, 1.45],              // cut: the policy and its first notices
  ...R.notices.map((at, index): CameraKey => [at + 120, NOTICE_X[index], 500, 1.8]),
  [REMINDERS_DURATION, NOTICE_X[4], 500, 1.95],
];
const RemindersPan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={REMINDERS_KEYS} minZoom={FAR_ZOOM}><RemindersScene time={time} /></PanShot>
);

// ---- Organizing: the app window sits at 0.94 of its size, 208 px in and 26 px down ----
const ORGANIZE_KEYS: CameraKey[] = [
  [0, 1030, 500, 1.2],                     // Home and its import area
  [O.add, 1030, 460, 1.45],
  [O.point + 200, 1049, 540, 1.1],         // the auto-import window, whole
  [O.folder, 820, 480, 1.5],               // in on the folders being watched
  [O.ai - 1, 820, 480, 1.5],
  [O.ai, 912, 480, 1.18],                  // cut: the Queue
  [O.summarizes, 800, 330, 1.55],           // the policy: named, summarized, filed
  [O.files - 1, 800, 330, 1.55],
  [O.files, 900, 520, 1.12],              // cut: the Vault
  [O.belongs, 880, 480, 1.2],
  [O.original, 960, 500, 1.42],            // the document's details
  [O.stays - 1, 960, 500, 1.48],
  [O.stays, 800, 520, 1.08],               // cut: the document itself, whole
  [O.stays + 1400, 720, 430, 1.3],        // in on the policy as it scrolls
  [ORGANIZE_DURATION, 720, 470, 1.36],
];
const OrganizePan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={ORGANIZE_KEYS} minZoom={FAR_ZOOM}><OrganizeScene time={time} /></PanShot>
);

// ---- Meetings: the call (128–1248) and the recorder (1292–1792), then the note (110–1810) ----
const MEETING_KEYS: CameraKey[] = [
  [0, 688, 450, 1.2],                      // the call
  [M.device - 200, 688, 450, 1.25],
  [M.device + 450, 1542, 330, 1.86],       // "on your own device": the recorder
  [M.noBot - 150, 1542, 330, 1.86],
  [M.noBot + 450, 968, 640, 1.75],         // the seat a bot would take
  [M.note - 251, 968, 640, 1.8],
  [M.note - 250, 590, 400, 1.14],           // cut: the note
  [M.overview, 548, 300, 1.4],
  [M.keyPoints, 548, 450, 1.4],
  [M.actions, 548, 640, 1.4],
  [M.transcript + 150, 1372, 440, 1.3],    // across to the transcript
  [M.said, 1372, 400, 1.36],
  [M.labels + 300, 1372, 400, 1.33],        // in as the speakers get their names
  [MEETING_DURATION, 1372, 400, 1.34],
];
const MeetingPan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={MEETING_KEYS} minZoom={FAR_ZOOM}><MeetingScene time={time} /></PanShot>
);

// ---- ChatGPT and Claude: what you ask (112–882), what appears in NeuVault (958–1808) ----
const AIAPPS_KEYS: CameraKey[] = [
  [0, 497, 330, 1.3],                      // your AI app
  [A.claude, 497, 300, 1.36],
  [A.text, 497, 330, 1.36],                // voice, then text
  [A.asks[0], 520, 420, 1.36],             // the first three requests
  [A.asks[2] + 150, 520, 460, 1.36],
  [A.asks[2] + 900, 1383, 440, 1.24],      // across to NeuVault, where they have landed
  [A.asks[3] + A.reply, 1383, 480, 1.24],
  [A.asks[3] + A.reply + 900, 1383, 600, 1.27],   // in on the new Vault Map
  [AIAPPS_DURATION, 1383, 610, 1.29],
];
const AiAppsPan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={AIAPPS_KEYS} minZoom={FAR_ZOOM}><AiAppsScene time={time} /></PanShot>
);

// ---- The title: the name and the line, then along the files as they fall into groups ----
const TITLE_KEYS: CameraKey[] = [
  // The line is as wide as the frame can hold, so the frame stays on it and eases in.
  [0, 960, 540, 1.08],
  [TT.organizes, 960, 540, 1.1],
  [TITLE_DURATION, 960, 550, 1.14],
];
const TitlePan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={TITLE_KEYS} minZoom={FAR_ZOOM}><TitleScene time={time} /></PanShot>
);

// ---- Vault Map and Planner ----
const MAPPLANNER_KEYS: CameraKey[] = [
  [0, 740, 500, 1.14],                     // the PDF and the itinerary
  [P.on, 740, 500, 1.16],                  // the first link is drawn between them
  [P.map + 250, 1218, 500, 1.3],           // the second, to the checklist
  [P.planner - 1, 1218, 500, 1.3],
  [P.planner, 1095, 430, 1.1],             // cut: a Planner task
  [P.yourPlanner, 1095, 430, 1.12],
  [P.share - 1, 1095, 430, 1.12],
  [P.share, 1470, 320, 1.3],               // cut: the map's Share button
  [P.whole, 960, 500, 1.22],               // the export window
  [P.inside, 960, 520, 1.3],
  [MAPPLANNER_DURATION, 960, 540, 1.12],   // the whole map
];
const MapPlannerPan = ({ time }: { time: number }) => (
  <PanShot time={time} keys={MAPPLANNER_KEYS} minZoom={FAR_ZOOM}><MapPlannerScene time={time} /></PanShot>
);

/** Every pan short opens on the same hook and ends on the same close. */
const hookEntry = (): SceneEntry => ({
  name: "Hook", Scene: HookPan, duration: DOWNLOADS_DURATION - HOOK_SKIP, captions: [],
  voice: DOWNLOADS_VOICE && { ...DOWNLOADS_VOICE, startsAt: DOWNLOADS_VOICE.startsAt - HOOK_SKIP },
  words: captionWords(1, D.lead - HOOK_SKIP),
});
// The close says its own words on screen, so it needs no captions.
const closeEntry = (): SceneEntry => ({ name: "Close", Scene: CloseShort, duration: CLOSE_SHORT_DURATION, voice: CLOSE_SHORT_VOICE, captions: CLOSE_SHORT_CAPTIONS });

export const SHORTS: Record<string, SceneEntry[]> = {
  reminders: [
    { name: "Hook", Scene: DownloadsTall, duration: DOWNLOADS_DURATION, voice: DOWNLOADS_VOICE, captions: DOWNLOADS_CAPTIONS },
    { name: "Reminders", Scene: RemindersTall, duration: REMINDERS_DURATION, voice: REMINDERS_VOICE, captions: REMINDERS_CAPTIONS },
    { name: "Close", Scene: CloseShort, duration: CLOSE_SHORT_DURATION, voice: CLOSE_SHORT_VOICE, captions: CLOSE_SHORT_CAPTIONS },
  ],
  "reminders-pan": [
    hookEntry(),
    { name: "Reminders", Scene: RemindersPan, duration: REMINDERS_DURATION, voice: REMINDERS_VOICE, captions: [], words: captionWords(4, R.lead) },
    closeEntry(),
  ],
  // Feature videos, filmed from the real desktop app: the desktop cut and the short.
  "feature-reminders": REMINDERS_FEATURE,
  "feature-reminders-short": REMINDERS_FEATURE_SHORT,
  "feature-organization": ORGANIZATION_FEATURE,
  "feature-organization-short": ORGANIZATION_FEATURE_SHORT,
  "feature-planner": PLANNER_FEATURE,
  "feature-planner-short": PLANNER_FEATURE_SHORT,
  "feature-vaultmap": VAULTMAP_FEATURE,
  "feature-vaultmap-short": VAULTMAP_FEATURE_SHORT,
  "feature-notevoice": NOTEVOICE_FEATURE,
  "feature-notevoice-short": NOTEVOICE_FEATURE_SHORT,
  "feature-backup": BACKUP_FEATURE,
  "feature-backup-short": BACKUP_FEATURE_SHORT,
  "feature-aivoice": AIVOICE_FEATURE,
  "feature-aivoice-short": AIVOICE_FEATURE_SHORT,
  "feature-aivoice-phone": AIVOICE_PHONE_FEATURE,
  "feature-aivoice-phone-short": AIVOICE_PHONE_FEATURE_SHORT,
  "feature-aitour": AITOUR_FEATURE,
  "feature-aitour-short": AITOUR_FEATURE_SHORT,
  "feature-aitour-cut": AITOUR_CUT_FEATURE,
  "feature-aitour-cut-short": AITOUR_CUT_FEATURE_SHORT,
  "feature-aichat": AICHAT_FEATURE,
  "feature-aichat-short": AICHAT_FEATURE_SHORT,
  // The whole intro video, tall: every scene, at its full length.
  "full-pan": [
    hookEntry(),
    { name: "Title", Scene: TitlePan, duration: TITLE_DURATION, voice: TITLE_VOICE, captions: [] },
    { name: "Organizing", Scene: OrganizePan, duration: ORGANIZE_DURATION, voice: ORGANIZE_VOICE, captions: [], words: captionWords(3, O.lead) },
    { name: "Reminders", Scene: RemindersPan, duration: REMINDERS_DURATION, voice: REMINDERS_VOICE, captions: [], words: captionWords(4, R.lead) },
    { name: "Meetings", Scene: MeetingPan, duration: MEETING_DURATION, voice: MEETING_VOICE, captions: [], words: captionWords(5, M.lead) },
    { name: "Vault Map and Planner", Scene: MapPlannerPan, duration: MAPPLANNER_DURATION, voice: MAPPLANNER_VOICE, captions: [], words: captionWords(6, P.lead) },
    { name: "ChatGPT and Claude", Scene: AiAppsPan, duration: AIAPPS_DURATION, voice: AIAPPS_VOICE, captions: [], words: captionWords(7, A.lead) },
    { name: "Close", Scene: CloseTall, duration: CLOSE_TALL_DURATION, voice: CLOSE_TALL_VOICE, captions: [] },
  ],
  "organizing-pan": [
    hookEntry(),
    { name: "Organizing", Scene: OrganizePan, duration: ORGANIZE_DURATION, voice: ORGANIZE_VOICE, captions: [], words: captionWords(3, O.lead) },
    closeEntry(),
  ],
  "meetings-pan": [
    hookEntry(),
    { name: "Meetings", Scene: MeetingPan, duration: MEETING_DURATION, voice: MEETING_VOICE, captions: [], words: captionWords(5, M.lead) },
    closeEntry(),
  ],
  "ai-apps-pan": [
    hookEntry(),
    { name: "ChatGPT and Claude", Scene: AiAppsPan, duration: AIAPPS_DURATION, voice: AIAPPS_VOICE, captions: [], words: captionWords(7, A.lead) },
    closeEntry(),
  ],
};

/** Entries above that are wide (1920×1080); every other one is tall. */
export const WIDE_SHORTS = new Set(["feature-reminders", "feature-organization", "feature-planner", "feature-vaultmap", "feature-notevoice", "feature-backup", "feature-aivoice", "feature-aivoice-phone", "feature-aitour", "feature-aitour-cut", "feature-aichat"]);
