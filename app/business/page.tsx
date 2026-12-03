import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock3 } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/specific/solutions/Solution.module.css";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

import local from "./BusinessPage.module.css";

export const metadata: Metadata = buildMetadata({
  title: "NeuVault Enterprise: Coming Soon",
  absoluteTitle: true,
  description: "NeuVault Enterprise is a separate product for organizations, built to run on your own servers. Coming soon. Tell us about your organization and we will let you know when it is ready.",
  path: "/business",
});

/**
 * Deliberately brief (Deji 2026-12-03): what NeuVault Enterprise does is not disclosed publicly yet.
 * Say only that it is a separate product for organizations, on their own servers, and coming soon.
 */
export default function BusinessPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "For business", path: "/business" }])} />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">For business</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>NeuVault Enterprise</p>
          <h1>NeuVault for organizations is on the way.</h1>
          <p className={styles.lede}>
            NeuVault Enterprise is a separate product for organizations, built to run on your own servers so your
            documents stay inside your organization. We will share more when it is ready.
          </p>
          <p className={local.soon}><Clock3 size={16} aria-hidden="true" /> Coming soon</p>
        </header>

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">Want to hear when it is ready?</h2>
          <p>Tell us a little about your organization and we will be in touch.</p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.ctaPrimary}>Get in touch</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
