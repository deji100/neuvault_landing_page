import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import DownloadLink from "@/components/specific/compare/DownloadLink";
import styles from "@/components/specific/solutions/Solution.module.css";
import { allFaqs, faqGroups } from "@/lib/faq";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

import local from "./Faq.module.css";
import PrivacyExplainerLink from "@/components/specific/solutions/PrivacyExplainerLink";

export const metadata: Metadata = buildMetadata({
  title: "FAQ: Privacy, AI, Sync, Credits and How NeuVault Compares",
  description:
    "Short answers about NeuVault: is it private, what goes to AI, what syncs, how credits work, why not Notion or Obsidian, and whether it works without ChatGPT or Claude.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <JsonLd data={buildFaqJsonLd(allFaqs)} />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">FAQ</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>Questions</p>
          <h1>Short answers to what people ask.</h1>
          <p className={styles.lede}>Privacy, AI, sync, credits and how NeuVault compares. Each answer is a few lines, with a link where there is more to read.</p>
          <PrivacyExplainerLink />
          <nav className={local.jump} aria-label="Sections">
            {faqGroups.map((group) => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
          </nav>
        </header>

        {faqGroups.map((group) => (
          <section key={group.id} id={group.id} className={local.group} aria-labelledby={`${group.id}-title`}>
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            <div className={styles.faqList}>
              {group.items.map((item) => (
                <details key={item.question} className={styles.faqItem}>
                  <summary>{item.question}</summary>
                  <p>
                    {item.answer}
                    {item.more ? <> <Link className={local.more} href={item.more.href}>{item.more.label} <ArrowRight size={13} aria-hidden="true" /></Link></> : null}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">Still have a question?</h2>
          <p>Ask us, or try it with one document and see what NeuVault does with it.</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.ctaPrimary} location="faq">Download NeuVault free</DownloadLink>
            <Link className={styles.ctaSecondary} href="/contact">Contact us</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
