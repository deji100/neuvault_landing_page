export type YouTubeVideo = {
  /** The id from the watch URL: youtube.com/watch?v=<id>. Empty until the video is published. */
  id: string;
  title: string;
  /** One sentence under the title. */
  summary: string;
  /** ISO 8601, for the VideoObject structured data. */
  uploadDate: string;
  /** Shown on the thumbnail, e.g. "2:14". */
  duration?: string;
  /** Scale for thumbnails with black side bars baked in (a recording narrower than 16:9). */
  thumbZoom?: number;
  /** A 9:16 Short: tall card, tall player. */
  vertical?: boolean;
};

/**
 * The feature videos, in page order: the home page carousel and /videos both show these.
 * Titles match the ones on YouTube. Entries without an `id` show as placeholders in
 * development and are left out of production builds.
 */
export const youtubeVideos: YouTubeVideo[] = [
  {
    // The full tour by voice: 24 requests, from finding a file to a split screen on a Vault Map.
    id: "367egfKjapM",
    title: "Stop clicking. Talk to a smarter Finder & File Explorer with ChatGPT or Claude",
    summary: "Just talk to ChatGPT or Claude: find a file, save a link, set a reminder, plan a task and build on a Vault Map, and watch NeuVault do each one.",
    uploadDate: "2026-12-03T11:51:54-08:00",
    duration: "3:23",
  },
  {
    id: "iuNZ5rGjYvw",
    title: "Fix messy files & missed deadlines in a smarter Finder & File Explorer",
    summary: "NeuVault in under two minutes: files named and filed for you, reminders from the dates inside them, and your notes, tasks and meetings in the same place.",
    uploadDate: "2026-12-02T06:17:26-08:00",
    duration: "1:39",
  },
  {
    id: "AAUvAH6AlRo",
    title: "Stop missing deadlines hidden inside your PDFs",
    summary: "NeuVault reads the expiry, renewal and payment dates inside your documents and reminds you before they pass.",
    uploadDate: "2026-12-02T09:44:36-08:00",
    duration: "0:40",
  },
  {
    id: "P7r_RgjH5oE",
    title: "A task & event planner that actually keeps your files attached",
    summary: "Plan tasks and events by agenda, week or board, each one with the files it needs attached.",
    uploadDate: "2026-12-02T09:41:12-08:00",
    duration: "0:35",
  },
  {
    id: "_r7QQmXf6j4",
    title: "Stop letting AI bots join your calls just to take notes",
    summary: "Record a meeting on your own device and get an overview, action items and the full transcript. No bot joins the call.",
    uploadDate: "2026-12-02T09:37:01-08:00",
    duration: "0:31",
  },
  {
    // YouTube title ends "videos and webpages, youtube link"; tidied here.
    id: "dyi3jaXQOms",
    title: "Keep everything for one project in one place: notes, PDFs, photos, videos, webpages and YouTube links",
    summary: "Vault Map puts a project's notes, files and links on one canvas on Mac and Windows, so you see all of it together.",
    uploadDate: "2026-12-02T12:22:58-08:00",
    duration: "0:36",
  },
  {
    id: "MxJNm5h2Gls",
    title: "How to organize your files automatically: documents, webpages, YouTube links, audio and notes",
    summary: "Add anything. NeuVault names it, summarizes it and files it in the right group for you.",
    uploadDate: "2026-12-02T09:52:25-08:00",
    duration: "0:33",
  },
  {
    id: "DeWQHZFZkf8",
    title: "Encrypted backups that even NeuVault can't open",
    summary: "Back up your whole vault as one encrypted file, locked with a key only you hold, and keep it in any folder.",
    uploadDate: "2026-12-02T09:26:21-08:00",
    duration: "0:38",
  },
];

/** The vertical Shorts, shown in their own section on /videos. Titles match the ones on YouTube. */
export const youtubeShorts: YouTubeVideo[] = [
  {
    // The ChatGPT and Claude voice tour in tall format (replaces ntqX_OJDheI, removed 2026-12-09).
    id: "WTgRmM7BYMY",
    title: "Connect ChatGPT & Claude to your files, reminders, and canvas maps in NeuVault",
    summary: "Ask by voice or by text and watch NeuVault do it.",
    uploadDate: "2026-12-09T07:51:33+00:00",
    vertical: true,
  },
  {
    id: "PGIi3iMUZ7Q",
    title: "A smarter Finder for macOS and File Explorer for Windows that organizes itself",
    summary: "NeuVault in under two minutes, start to finish.",
    uploadDate: "2026-12-02T10:25:07-08:00",
    duration: "1:38",
    vertical: true,
  },
  {
    id: "8nsuUAQiPbk",
    title: "Record and summarize meetings without a bot joining the call",
    summary: "An overview, action items and the full transcript, recorded on your own device.",
    uploadDate: "2026-12-02T11:29:23-08:00",
    duration: "0:31",
    vertical: true,
  },
  {
    // The text-and-music story reel (no voice).
    id: "pbGm0yZ6YWk",
    title: "Your Mac Finder and Windows File Explorer forget what's inside your files",
    summary: "The story in 46 seconds: what Finder and File Explorer miss, and how NeuVault fixes it.",
    uploadDate: "2026-12-09T19:08:37-08:00",
    duration: "0:46",
    vertical: true,
  },
  {
    id: "UyHw3bDOLls",
    title: "Keep everything for one project in one place: notes, PDFs, photos, videos and webpages",
    summary: "A project's notes, files and links on one canvas.",
    uploadDate: "2026-12-02T11:33:44-08:00",
    duration: "0:36",
    vertical: true,
  },
  {
    id: "I66ZEWssS-8",
    title: "How to organize your files automatically: documents, webpages, YouTube links, audio and notes",
    summary: "Add anything. NeuVault names it, summarizes it and files it.",
    uploadDate: "2026-12-02T12:28:09-08:00",
    duration: "0:33",
    vertical: true,
  },
  {
    id: "lhy_YyqV1JI",
    title: "A task & event planner that actually keeps your files attached",
    summary: "Tasks and events, each with the files it needs.",
    uploadDate: "2026-12-02T12:56:55-08:00",
    duration: "0:35",
    vertical: true,
  },
  {
    id: "_hYAClyg1PE",
    title: "Stop missing deadlines hidden inside your PDFs",
    summary: "NeuVault finds the dates in your documents and reminds you in time.",
    uploadDate: "2026-12-02T15:00:32-08:00",
    duration: "0:40",
    vertical: true,
  },
  {
    id: "I7-jB0NXD_Y",
    title: "Encrypted backups that even NeuVault can't open",
    summary: "One encrypted file, locked with a key only you hold.",
    uploadDate: "2026-12-02T15:05:36-08:00",
    duration: "0:38",
    vertical: true,
  },
];

/**
 * Shorts uploaded as private and released one at a time. /videos lists each one as soon as
 * YouTube serves it publicly (checked every 15 minutes), with its title, date and length from
 * YouTube. Once one is public, it can move into youtubeShorts above with a written summary.
 */
export const scheduledShorts: { id: string; summary?: string }[] = [
  { id: "Ux2xrmWntzI" },
  { id: "2rn0IZgpw7A" },
  { id: "YYgPMzRJ0VQ" },
  { id: "nwssiUdlChM" },
  { id: "mu-rflQOihA" },
  { id: "3-fwY7RJzSI" },
];

/**
 * The video section on the home page, the /videos page, their search-engine video data and
 * the "Watch the tour" links. Back on 2026-12-03 with the new feature videos; false hides all of it.
 */
export const SHOW_VIDEOS = true;

/** What the page actually shows: nothing while hidden; placeholders only outside production. */
export const visibleYouTubeVideos = !SHOW_VIDEOS
  ? []
  : process.env.NODE_ENV === "production" ? youtubeVideos.filter((video) => video.id) : youtubeVideos;
export const visibleYouTubeShorts = !SHOW_VIDEOS ? [] : youtubeShorts.filter((video) => video.id);

/** Where a video opens on YouTube. */
export const youtubeWatchUrl = (video: YouTubeVideo) =>
  video.vertical ? `https://www.youtube.com/shorts/${video.id}` : `https://www.youtube.com/watch?v=${video.id}`;

/** VideoObject structured data for one video; uploadDate is required for it to be valid. */
export const videoJsonLd = (video: YouTubeVideo) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: video.title,
  description: video.summary,
  embedUrl: `https://www.youtube.com/embed/${video.id}`,
  contentUrl: youtubeWatchUrl(video),
  uploadDate: video.uploadDate,
  thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
});

/** Each wide video's tall twin, for phones. */
const SHORT_OF: Record<string, string> = {
  iuNZ5rGjYvw: "PGIi3iMUZ7Q",
  "367egfKjapM": "WTgRmM7BYMY",   // ChatGPT and Claude: the same tour in tall format
  _r7QQmXf6j4: "8nsuUAQiPbk",
  dyi3jaXQOms: "UyHw3bDOLls",
  MxJNm5h2Gls: "I66ZEWssS-8",
  P7r_RgjH5oE: "lhy_YyqV1JI",
  AAUvAH6AlRo: "_hYAClyg1PE",
  DeWQHZFZkf8: "I7-jB0NXD_Y",
};

/** A wide video by id; undefined while videos are hidden. */
export const getYouTubeVideo = (id: string) => visibleYouTubeVideos.find((video) => video.id === id);
/** The tall cut of a wide video, if there is one. */
export const shortOf = (video: YouTubeVideo) => visibleYouTubeShorts.find((short) => short.id === SHORT_OF[video.id]);
