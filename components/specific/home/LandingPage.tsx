import AiApps from "./AiApps";
import AppTour from "./AppTour";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import CaptureDemo from "./CaptureDemo";
import PlannerDemo from "./PlannerDemo";
import VaultMapDemo from "./VaultMapDemo";
import RemindersDemo from "./RemindersDemo";
import Closing from "./Closing";
import Comparison from "./Comparison";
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
          <Comparison />
          <Link id="product-details" href="/privacy-and-backups" className={styles.productDetails}>
            <span className={styles.pdIcon} aria-hidden="true"><ShieldCheck size={22} /></span>
            <span className={styles.pdText}>
              <strong>More about privacy, backups and imports</strong>
              <span>How your files stay on your device, encrypted backups you restore with your Recovery Key, offline access, and every way to save.</span>
            </span>
            <span className={styles.pdButton}>Read more <ArrowRight size={16} aria-hidden="true" /></span>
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
