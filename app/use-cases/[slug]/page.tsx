import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import DownloadLink from "@/components/specific/compare/DownloadLink";
import WatchVideoButton from "@/components/specific/videos/WatchVideoButton";
import UseCaseFlow from "@/components/specific/use-cases/UseCaseFlow";
import { useCaseIcons } from "@/components/specific/use-cases/icons";
import styles from "@/components/specific/solutions/Solution.module.css";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getWorkflow, workflows } from "@/lib/workflows";
import { getYouTubeVideo, videoJsonLd } from "@/lib/youtube-videos";

import local from "../UseCases.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return workflows.map((workflow) => ({ slug: workflow.id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const workflow = getWorkflow((await params).slug);
  if (!workflow) notFound();
  return buildMetadata({ title: workflow.metaTitle, description: workflow.metaDescription, path: `/use-cases/${workflow.id}` });
}

export default async function UseCasePage({ params }: Props) {
  const workflow = getWorkflow((await params).slug);
  if (!workflow) notFound();
  const video = getYouTubeVideo(workflow.videoId);
  const others = workflows.filter((item) => item.id !== workflow.id).slice(0, 3);

  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Use cases", path: "/use-cases" }, { name: workflow.linkLabel, path: `/use-cases/${workflow.id}` }])} />
      {video ? <JsonLd data={videoJsonLd(video)} /> : null}
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link href="/use-cases">Use cases</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{workflow.label}</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{workflow.audience}</p>
          <h1>{workflow.headline}</h1>
          <p className={styles.lede}>{workflow.description}</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.primary} location="use_case_hero" workflowId={workflow.id}>
              Download free
            </DownloadLink>
            <WatchVideoButton videoId={workflow.videoId} className={styles.secondary} />
            <Link className={styles.secondary} href="/pricing">
              See plans
            </Link>
          </div>
        </header>

        <div className={local.flow}>
          <UseCaseFlow workflow={workflow} />
        </div>

        <section className={styles.section} aria-labelledby="steps-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>01</span> How it works</p>
            <h2 id="steps-title">From saved to sorted, step by step.</h2>
          </div>
          <ol className={styles.grid2}>
            {workflow.steps.map((step, index) => (
              <li key={step.title} className={styles.card}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="more-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>02</span> Go deeper</p>
            <h2 id="more-title">Read more about this.</h2>
          </div>
          <ul className={styles.grid2}>
            {workflow.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`${styles.card} ${styles.linkCard}`}>
                  <h3>{link.label}</h3>
                  <span className={styles.more}>Open <ArrowRight size={14} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">Start with one document.</h2>
          <p>Save it, organize it with AI, and see what NeuVault finds. Files stay on your device; AI runs online.</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.ctaPrimary} location="use_case" workflowId={workflow.id}>
              Download NeuVault free
            </DownloadLink>
            <Link className={styles.ctaSecondary} href="/pricing">
              See plans
            </Link>
          </div>
          <small>Mac, Windows, iPhone and Android. No payment method needed to start.</small>
        </section>

        <section className={styles.section} aria-labelledby="others-title">
          <div className={styles.head}>
            <p className={styles.kicker}>Keep exploring</p>
            <h2 id="others-title">Other things people use it for.</h2>
          </div>
          <ul className={styles.grid3}>
            {others.map((item) => {
              const Icon = useCaseIcons[item.icon];
              return (
                <li key={item.id}>
                  <Link href={`/use-cases/${item.id}`} className={`${styles.card} ${styles.linkCard}`}>
                    <span className={styles.number} aria-hidden="true"><Icon size={18} /></span>
                    <h3>{item.linkLabel}</h3>
                    <p>{item.description}</p>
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
