import AiApps from "./AiApps";
import AppTour from "./AppTour";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CaptureDemo from "./CaptureDemo";
import PlannerDemo from "./PlannerDemo";
import VaultMapDemo from "./VaultMapDemo";
import RemindersDemo from "./RemindersDemo";
import Closing from "./Closing";
import HomeHero from "./HomeHero";
import UseCases from "./UseCases";
import GettingStarted from "./GettingStarted";
import Problem from "./Problem";
import Signoff from "./Signoff";
import VideoCarousel from "./VideoCarousel";
import { visibleYouTubeVideos } from "@/lib/youtube-videos";
import styles from "./LandingPage.module.css";

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <HomeHero />
      <CaptureDemo />
      <RemindersDemo />
      <PlannerDemo />
      <VaultMapDemo />
      <AiApps />
      <UseCases />

      <section id="problem" className={styles.problemSection}>
        <div className={styles.wrap}>
          <Problem />
          <Link id="product-details" href="/privacy-and-backups" className={styles.productDetails}>
            <span>More about privacy, backups and imports</span><ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="tour" className={styles.tour}>
        <div className={styles.wrap}>
          <AppTour />
        </div>
      </section>

      {visibleYouTubeVideos.length > 0 && <section id="videos" className={styles.videos}>
        <div className={styles.wrap}>
          <VideoCarousel />
        </div>
      </section>}

      <div className={styles.wrap}>
        <GettingStarted />
      </div>

      <section id="download" className={styles.final}>
        <div className={styles.wrap}>
          <Closing />
        </div>
      </section>

      <Signoff />
    </div>
  );
}
