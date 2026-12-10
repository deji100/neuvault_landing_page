import type { YouTubeVideo } from "@/lib/youtube-videos";

/** How often the server asks YouTube again, in seconds. */
const RECHECK = 900;

/** A Short listed before it is public: everything else is read from YouTube once it is. */
export type ScheduledShort = { id: string; summary?: string };

type PageState =
  | { status: "public"; title?: string; summary?: string; uploadDate?: string; duration?: string }
  | { status: "hidden" }
  | { status: "unknown" };

const cleanTitle = (title: string) => title.replace(/\s*#shorts\b/gi, "").trim();

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** A JSON string value from the page, decoded; undefined when absent. */
function jsonString(html: string, key: string) {
  const raw = html.match(new RegExp(`"${key}":"((?:[^"\\\\]|\\\\.)*)"`))?.[1];
  if (raw === undefined) return undefined;
  try {
    return JSON.parse(`"${raw}"`) as string;
  } catch {
    return undefined;
  }
}

/**
 * Reads the public watch page, the way a signed-out visitor sees it. Its playability status is
 * "OK" for public and unlisted videos and LOGIN_REQUIRED/ERROR/UNPLAYABLE for private, deleted
 * or removed ones. (oEmbed was tried first and answered 403 for some public videos.)
 */
async function readPage(id: string): Promise<PageState> {
  try {
    const res = await fetch(`https://www.youtube.com/shorts/${id}`, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en" },
      next: { revalidate: RECHECK },
    });
    if (!res.ok) return { status: "unknown" };
    const html = await res.text();
    const playability = html.match(/"playabilityStatus":\{"status":"([A-Z_]+)"/)?.[1];
    if (!playability) return { status: "unknown" };
    if (playability !== "OK") return { status: "hidden" };

    const seconds = Number(html.match(/"lengthSeconds":"(\d+)"/)?.[1]);
    const summary = (jsonString(html, "shortDescription") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line && !/https?:\/\/|neuvault\.app|^#/i.test(line));
    const title = jsonString(html, "title");
    return {
      status: "public",
      title: title ? cleanTitle(title) : undefined,
      summary,
      uploadDate: jsonString(html, "uploadDate"),
      duration: Number.isFinite(seconds) && seconds > 0 ? formatDuration(seconds) : undefined,
    };
  } catch {
    return { status: "unknown" };
  }
}

/** True only when YouTube is serving the video publicly right now (unknown counts as no). */
export async function isPublicVideo(id: string) {
  return (await readPage(id)).status === "public";
}

/** A listed Short stays unless YouTube says it is not public; if YouTube can't be reached it stays. */
async function keepIfPublic(video: YouTubeVideo) {
  const page = await readPage(video.id);
  return page.status === "hidden" ? null : video;
}

/** A scheduled Short appears once YouTube serves it, with its title, date and length from YouTube. */
async function resolveScheduled(short: ScheduledShort): Promise<YouTubeVideo | null> {
  const page = await readPage(short.id);
  if (page.status !== "public" || !page.title) return null;
  return {
    id: short.id,
    title: page.title,
    summary: short.summary ?? page.summary ?? "",
    uploadDate: page.uploadDate ?? "",
    duration: page.duration,
    vertical: true,
  };
}

/** The Shorts to show right now: listed ones that are still public, then scheduled ones that went public. */
export async function liveShorts(listed: YouTubeVideo[], scheduled: ScheduledShort[]) {
  const [kept, released] = await Promise.all([
    Promise.all(listed.map(keepIfPublic)),
    Promise.all(scheduled.map(resolveScheduled)),
  ]);
  return [...kept, ...released].filter((video): video is YouTubeVideo => video !== null);
}
