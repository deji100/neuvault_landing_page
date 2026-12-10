import WatchVideoButtonClient from "@/components/specific/videos/WatchVideoButtonClient";
import { isPublicVideo } from "@/lib/youtube-live";
import { getYouTubeVideo, shortOf } from "@/lib/youtube-videos";

/**
 * A button that plays one feature video in the page's pop-up player: the wide cut, or its
 * tall twin on a phone while that Short is public on YouTube (checked every 15 minutes).
 * A private or scheduled Short falls back to the wide cut. Renders nothing while videos are hidden.
 */
export default async function WatchVideoButton({
  videoId,
  className,
  children = "Watch the video",
}: {
  videoId: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const video = getYouTubeVideo(videoId);
  if (!video) return null;
  const short = shortOf(video);
  const phoneVideo = short && (await isPublicVideo(short.id)) ? short : undefined;

  return (
    <WatchVideoButtonClient video={video} phoneVideo={phoneVideo} className={className}>
      {children}
    </WatchVideoButtonClient>
  );
}
