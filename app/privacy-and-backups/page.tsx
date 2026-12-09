import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import Features from "@/components/specific/home/Features";
import styles from "@/components/specific/solutions/Solution.module.css";
import WatchVideoButton from "@/components/specific/videos/WatchVideoButton";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy, Backups and Imports",
  description:
    "How NeuVault keeps your files on your device: encrypted backups you store where you choose, a Recovery Key to restore, offline access, and every way to save files, notes and links.",
  path: "/privacy-and-backups",
});

/** What used to sit in the home page's "More about privacy, backups and imports" dropdown. */
export default function PrivacyAndBackupsPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy, backups and imports", path: "/privacy-and-backups" },
        ])}
      />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Privacy, backups and imports</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>More about NeuVault</p>
          <h1>Privacy, backups and imports.</h1>
          <p className={styles.lede}>
            Your files stay on your device, your backups go where you choose, and everything you save lands in one
            place.
          </p>
          <div className={styles.actions}>
            <WatchVideoButton videoId="DeWQHZFZkf8" className={styles.primary}>
              Watch how backup and restore work
            </WatchVideoButton>
          </div>
        </header>

        <div style={{ marginTop: 88 }}>
          <Features />
        </div>
      </div>
    </main>
  );
}
