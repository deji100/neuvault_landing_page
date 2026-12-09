import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { useCaseIcons } from "@/components/specific/use-cases/icons";
import styles from "@/components/specific/solutions/Solution.module.css";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { workflows } from "@/lib/workflows";
import PrivacyExplainerLink from "@/components/specific/solutions/PrivacyExplainerLink";

export const metadata: Metadata = buildMetadata({
  title: "Use Cases: Expiry Dates, Paperwork and Meetings",
  description: "See what people use NeuVault for: tracking passport and renewal dates, going paperless, business records, meeting notes, coursework and asking AI about files.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  // ChatGPT and Claude lead this page; the rest keep the order in lib/workflows.ts.
  const ordered = [...workflows].sort((a, b) => Number(b.id === "ask-ai-about-your-files") - Number(a.id === "ask-ai-about-your-files"));

  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Use cases", path: "/use-cases" }])} />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Use cases</span>
        </nav>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>What people use it for</p>
          <h1>The things you can&apos;t afford to lose track of.</h1>
          <p className={styles.lede}>Pick what you need to keep on top of, and see what you save and what you get back.</p>
          <PrivacyExplainerLink />
        </header>
        <section className={styles.section} aria-label="Use cases">
          <ul className={styles.grid2}>
            {ordered.map((workflow) => {
              const Icon = useCaseIcons[workflow.icon];
              return (
                <li key={workflow.id}>
                  <Link href={`/use-cases/${workflow.id}`} className={`${styles.card} ${styles.linkCard}`}>
                    <span className={styles.number} aria-hidden="true"><Icon size={18} /></span>
                    <p className={styles.label}>{workflow.audience}</p>
                    <h2>{workflow.linkLabel}</h2>
                    <p>{workflow.description}</p>
                    <span className={styles.more}>See how it works <ArrowRight size={14} aria-hidden="true" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
