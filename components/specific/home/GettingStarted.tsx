import Link from "next/link";
import { ArrowRight, Cloud, HardDrive, KeyRound, RefreshCw, type LucideIcon } from "lucide-react";
import { pricingPlans } from "@/lib/pricing";
import styles from "./GettingStarted.module.css";

/** The short version; the privacy policy has the detail. */
const PRIVACY_POINTS: { icon: LucideIcon; tone: string; title: string; line: string }[] = [
  { icon: HardDrive, tone: "#0a84ff", title: "On your device", line: "Files and notes stay local, and work offline." },
  { icon: Cloud, tone: "#bf5af2", title: "AI runs online", line: "Only what you ask AI to work on is sent." },
  { icon: RefreshCw, tone: "#30d158", title: "Planner syncs", line: "Tasks and reminders sync through your account." },
  { icon: KeyRound, tone: "#ff9f0a", title: "Your backups", line: "Encrypted, saved where you choose." },
];

export default function GettingStarted() {
  const explorer = pricingPlans.find((plan) => plan.id === "explorer")!;
  const starter = pricingPlans.find((plan) => plan.id === "starter")!;
  const starterPrice = starter.price.replace(" / month", "");

  return (
    <div className={styles.section}>
      <section id="privacy-at-a-glance" className={styles.privacy} aria-labelledby="privacy-title">
        <h2 id="privacy-title">Local-first, explained.</h2>
        <ul className={styles.points}>
          {PRIVACY_POINTS.map(({ icon: Icon, tone, title, line }) => (
            <li key={title} style={{ "--tone": tone } as React.CSSProperties}>
              <span aria-hidden="true"><Icon size={18} /></span>
              <strong>{title}</strong>
              <p>{line}</p>
            </li>
          ))}
        </ul>
        <Link href="/privacy-policy">Read the privacy policy <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>
      <section className={styles.start} aria-labelledby="first-step-title">
        <p className={styles.eyebrow}>Your first useful moment</p>
        <h2 id="first-step-title">Start with one item.</h2>
        <p>Save a note or document. Try AI organization, check any dates it finds and choose what to do next.</p>
        <div className={styles.offers}>
          <div className={styles.offer} data-tone="free">
            <span className={styles.offerTag}>Free to start</span>
            <p className={styles.offerBig}>{explorer.allowance}<span> free AI credits</span></p>
            <p className={styles.offerText}>Every feature included. Storage never uses credits, and your vault keeps working when they run out.</p>
          </div>
          <div className={styles.offer} data-tone="paid">
            <span className={styles.offerTag}>When you want more</span>
            <p className={styles.offerBig}>{starterPrice}<span> a month</span></p>
            <p className={styles.offerText}>{starter.name}: {starter.allowance} credits every month, with every feature.</p>
          </div>
        </div>
        <Link href="/pricing" className={styles.plansLink}>See all plans <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
