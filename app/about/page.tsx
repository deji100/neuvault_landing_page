import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Globe2, HardDrive, Mail, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import DownloadLink from "@/components/specific/compare/DownloadLink";
import styles from "@/components/specific/solutions/Solution.module.css";
import { buildBreadcrumbJsonLd, buildMetadata, SITE_URL } from "@/lib/seo";

import local from "./About.module.css";

export const metadata: Metadata = buildMetadata({
  title: "About NeuVault",
  description:
    "NeuVault is built by Adeyemi Faruq: a smarter Finder and File Explorer that organizes your files, finds the dates inside them, and keeps them on your own device.",
  path: "/about",
});

/** What NeuVault holds to. Every line is something the app and the site already do, with the page that shows it. */
const beliefs: { icon: LucideIcon; tone: string; title: string; body: string; href: string; link: string }[] = [
  {
    icon: HardDrive,
    tone: "#0a84ff",
    title: "Your files stay yours",
    body: "Your vault lives on your own device. There is no NeuVault file store in the cloud, and your backup opens only with your Recovery Key.",
    href: "/privacy-and-backups",
    link: "Privacy, backups and imports",
  },
  {
    icon: ShieldCheck,
    tone: "#30d158",
    title: "Honest about AI",
    body: "When you ask AI to work on something, I tell you exactly what is sent, where it goes and that it isn't kept or used for training. No ads, no tracking, nothing sold.",
    href: "/faq#privacy",
    link: "What goes to AI",
  },
  {
    icon: Sparkles,
    tone: "#bf5af2",
    title: "Nothing to set up",
    body: "You shouldn't have to build a system to stay organized. Save something and NeuVault names it, files it and finds the dates inside, in plain words, with no templates or rules.",
    href: "/use-cases",
    link: "See what people use it for",
  },
  {
    icon: Globe2,
    tone: "#ff9f0a",
    title: "Made for everyone, everywhere",
    body: "Mac, Windows, iPhone and Android, with transcription in many languages. It works with ChatGPT and Claude too, if you use them, and it never assumes where you live or how you work.",
    href: "/pricing",
    link: "See plans",
  },
];

const built = [
  "Apps for Mac, Windows, iPhone and Android",
  "Automatic organizing, and reminders from the dates inside your files",
  "A Planner with your documents attached to the work",
  "Vault Map: a canvas for everything about one project",
  "Meeting notes with speaker labels, with no bot in the call",
  "Encrypted backups that only your key can open",
  "A connection to ChatGPT and Claude, by text or voice",
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#page`,
          url: `${SITE_URL}/about`,
          name: "About NeuVault",
          about: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: `${SITE_URL}/about/founder.jpg`,
        }}
      />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">About</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>About NeuVault</p>
          <h1>
            Your files, looked after. <span className={local.accent}>Not just stored.</span>
          </h1>
          <p className={styles.lede}>
            NeuVault is a smarter Finder and File Explorer. It organizes what you save, finds the dates hidden inside it,
            and keeps everything on your own device.
          </p>
        </header>

        <section className={local.founder} aria-labelledby="founder-title">
          <div className={local.photoWrap}>
            <Image
              src="/about/founder.jpg"
              alt="Adeyemi Faruq, founder of NeuVault"
              width={433}
              height={433}
              className={local.photo}
              priority
            />
            <p className={local.name} id="founder-title">Adeyemi Faruq</p>
            <p className={local.role}>Founder</p>
            <a className={local.linkedin} href="https://www.linkedin.com/in/faruq-adeyemi-5b7a0a1a0/" target="_blank" rel="noopener noreferrer me">
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
              Connect on LinkedIn
            </a>
          </div>

          <div className={local.story}>
            <p className={local.kicker}>Why I built NeuVault</p>
            <p className={local.big}>
              Our files are kept in more places than ever, yet the tools that hold them only store them. They don&apos;t look
              after them.
            </p>
            <p>
              A renewal date sits on page three of a PDF until it has already passed. The contract you need is in
              Downloads under a name nobody chose. The video that explains your project is lost in yesterday&apos;s browser
              tabs. The research ChatGPT or Claude did for you sits in a chat you&apos;ll never scroll back to. I built NeuVault to close that gap: save something once, and it gets a clear name, lands in the right
              folder, and reminds you before the date inside it matters.
            </p>
            <p>
              Two things were never up for debate. Your files belong on your own device, not on someone else&apos;s servers,
              so NeuVault keeps them there and seals your backups with a key only you hold. And it should be effortless:
              no templates to design, no rules to write, no jargon to learn. Every screen should make sense the first
              time you see it.
            </p>
            <p>
              NeuVault is independent, and I build it myself. That means when you write in, the person who built the
              app reads your message, and what you tell me shapes what comes next.
            </p>
            <p className={local.sign}>— Faruq</p>
          </div>
        </section>

        <section className={local.section} aria-labelledby="beliefs-title">
          <h2 id="beliefs-title">What NeuVault holds to</h2>
          <ul className={local.beliefs}>
            {beliefs.map(({ icon: Icon, tone, title, body, href, link }) => (
              <li key={title} style={{ "--tone": tone } as React.CSSProperties}>
                <span className={local.beliefIcon} aria-hidden="true"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link href={href} className={local.beliefLink}>
                  {link} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={local.section} aria-labelledby="built-title">
          <h2 id="built-title">What&apos;s built so far</h2>
          <ul className={local.built}>
            {built.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className={local.company} aria-labelledby="company-title">
          <div>
            <h2 id="company-title">The company</h2>
            <p>
              NeuVault is made by NeuVault Technologies Limited. Questions, ideas or problems: write to{" "}
              <a href="mailto:support@neuvault.app">support@neuvault.app</a>, and you&apos;ll hear back from me.
            </p>
          </div>
          <Link href="/contact" className={local.contact}>
            <Mail size={16} aria-hidden="true" /> Get in touch
          </Link>
        </section>

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">Try NeuVault on your own files.</h2>
          <p>Free to start, on Mac, Windows, iPhone and Android.</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.ctaPrimary} location="about">Download NeuVault free</DownloadLink>
          </div>
        </section>
      </div>
    </main>
  );
}
