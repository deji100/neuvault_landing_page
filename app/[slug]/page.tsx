import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Laptop, LockKeyhole, ServerOff, WifiOff, type LucideIcon } from "lucide-react";

import DownloadLink from "@/components/specific/compare/DownloadLink";
import styles from "@/components/specific/solutions/Solution.module.css";

import { LOGO_URL } from "@/lib/brand";
import { getGuidesForSolution } from "@/lib/guides";

import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildSoftwareApplicationJsonLd,
  getSolutionPageBySlug,
  getSolutionPagesBySlugs,
  solutionPages,
} from "@/lib/seo";

// The same four promises the home page hero makes.
const trust: { label: string; icon: LucideIcon }[] = [
  { label: "Local-first storage", icon: ServerOff },
  { label: "Works offline", icon: WifiOff },
  { label: "Encrypted backups you control", icon: LockKeyhole },
  { label: "Mac, Windows, iPhone & Android", icon: Laptop },
];

type SolutionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type SupplementalContent = {
  useCases: { title: string; description: string }[];
  comparisons: {
    title: string;
    limitation: string;
    neuvaultAdvantage: string;
  }[];
  extraFaqs: { question: string; answer: string }[];
};

const supplementalContentBySlug: Record<string, SupplementalContent> = {
  "digital-personal-document-vault": {
    useCases: [
      { title: "Personal identity records", description: "Keep IDs, certificates, and official records private, organized, and ready when life asks for them." },
      { title: "Household paperwork", description: "Store receipts, warranties, contracts, and statements with the context that makes them useful later." },
      { title: "Notes and supporting context", description: "Keep notes and voice memos beside the documents they explain." },
    ],
    comparisons: [
      { title: "Compared with cloud folders", limitation: "Generic drives depend on filenames, manual folders, and exact memory.", neuvaultAdvantage: "NeuVault adds summaries, tags, linked records, reminders, and vault-aware search." },
      { title: "Compared with scattered device storage", limitation: "Records across downloads, photos, email, and notes are hard to retrieve and protect consistently.", neuvaultAdvantage: "NeuVault gives mixed records one private system with encrypted backup and restore." },
      { title: "Compared with scanner apps", limitation: "A scanner captures paper but often leaves the file without useful context.", neuvaultAdvantage: "NeuVault carries scans into organization, retrieval, reminders, and backup." },
    ],
    extraFaqs: [],
  },
  "passport-visa-expiry-reminder": {
    useCases: [
      { title: "Trip planning", description: "Review passport and visa validity before booking or departure makes an overlooked date expensive." },
      { title: "Identity renewals", description: "Keep renewal dates connected to the correct visa, permit, passport, or ID record." },
      { title: "Family travel documents", description: "Organize multiple identity records and their dates without relying on disconnected calendar entries." },
    ],
    comparisons: [
      { title: "Compared with calendar reminders", limitation: "A calendar alert may show a date without the scan or supporting records needed next.", neuvaultAdvantage: "NeuVault keeps the reminder attached to the source travel document." },
      { title: "Compared with spreadsheets", limitation: "Manual trackers separate deadlines from the documents they describe.", neuvaultAdvantage: "NeuVault keeps dates, records, and retrieval in one workflow." },
      { title: "Compared with manual checks", limitation: "Repeatedly opening scans to inspect expiration dates is slow and easy to postpone.", neuvaultAdvantage: "NeuVault brings important dates back with reminders before they pass." },
    ],
    extraFaqs: [],
  },
  "document-organization": {
    useCases: [
      {
        title: "Scattered personal records",
        description:
          "Bring IDs, receipts, warranties, agreements, travel files, and household paperwork into one private vault instead of leaving them across downloads, screenshots, and folders.",
      },
      {
        title: "Business admin without folder chaos",
        description:
          "Keep invoices, tax files, contracts, and proof-of-payment records organized without maintaining a complicated shared-drive system.",
      },
      {
        title: "School, research, and mixed records",
        description:
          "Keep PDFs, notes, scans, and voice capture tied to the same topic so retrieval still works later when memory is partial.",
      },
    ],
    comparisons: [
      {
        title: "Compared with generic cloud folders",
        limitation:
          "Cloud drives store files, but they usually leave the real organizing work to manual folders, filenames, and memory.",
        neuvaultAdvantage:
          "NeuVault adds automatic organization, manual grouping, summaries, tags, linked records, and follow-up actions around the file itself.",
      },
      {
        title: "Compared with a notes app plus attachments",
        limitation:
          "A notes app can describe a document, but the file, reminder, and surrounding context usually split across separate tools.",
        neuvaultAdvantage:
          "NeuVault keeps the note, upload, scan, reminder, and related records in one private workflow.",
      },
      {
        title: "Compared with manual folder cleanup",
        limitation:
          "Manual cleanup works briefly, then collapses once new uploads, scans, screenshots, and voice notes arrive from different places.",
        neuvaultAdvantage:
          "NeuVault is designed to organize during intake while still letting you group things manually as the vault grows.",
      },
    ],
    extraFaqs: [
      {
        question: "Can NeuVault organize documents without forcing strict folders first?",
        answer:
          "Yes. NeuVault combines automatic organization, manual grouping, summaries, and linked context so you do not need perfect folders before the vault becomes useful.",
      },
      {
        question: "Is this only for personal paperwork?",
        answer:
          "No. The same workflow works for personal records, school material, business admin files, and mixed document sets that need context to stay usable.",
      },
    ],
  },

  "document-expiry-reminder-app": {
    useCases: [
      {
        title: "Renewals and expirations",
        description:
          "Track passports, IDs, insurance, warranties, visas, subscriptions, and other documents that only matter again when the date approaches.",
      },
      {
        title: "Business follow-ups",
        description:
          "Stay on top of invoices, compliance tasks, agreement reviews, or customer paperwork without managing a disconnected reminder list.",
      },
      {
        title: "Family and household admin",
        description:
          "Keep reminders tied to the real document so important dates do not depend on someone remembering why the alert existed.",
      },
    ],
    comparisons: [
      {
        title: "Compared with a generic to-do app",
        limitation:
          "A to-do list can remind you that something is due, but it often drops the actual document and surrounding context.",
        neuvaultAdvantage:
          "NeuVault keeps the reminder attached to the source document or linked group, so the follow-up starts with the right information in view.",
      },
      {
        title: "Compared with calendar reminders",
        limitation:
          "Calendar reminders are strong for meetings, but weak for document-heavy follow-ups that require files, notes, and history.",
        neuvaultAdvantage:
          "NeuVault surfaces the relevant item inside the vault rather than forcing a second search when the reminder fires.",
      },
      {
        title: "Compared with manual date tracking",
        limitation:
          "Spreadsheets and manual reminders break when dates are buried inside many documents or scattered across multiple places.",
        neuvaultAdvantage:
          "NeuVault adds reminders and resurfacing designed around dates that live inside real paperwork.",
      },
    ],
    extraFaqs: [
      {
        question: "Can NeuVault handle both one-time and recurring reminders?",
        answer:
          "Yes. NeuVault supports future resurfacing workflows, including recurring cadence and one-time reminder behavior.",
      },
      {
        question: "Why use NeuVault instead of a calendar alert?",
        answer:
          "Because the reminder usually needs the actual document, note, or linked records beside it. NeuVault keeps that context attached instead of separating the alert from the source material.",
      },
    ],
  },

  "document-storage-retrieval": {
    useCases: [
      {
        title: "Pressure moments when time is short",
        description:
          "Pull up the right agreement, receipt, ID, certificate, or medical file fast when you only remember part of the story.",
      },
      {
        title: "Large mixed vaults",
        description:
          "Find what matters in a vault that contains uploads, scans, screenshots, notes, and voice-derived records instead of only cleanly named files.",
      },
      {
        title: "Question-led retrieval",
        description:
          "Use Nova to narrow down results when asking what happened is faster than browsing folders manually.",
      },
    ],
    comparisons: [
      {
        title: "Compared with filename search",
        limitation:
          "Filename search depends on remembering exact wording, which breaks down when documents arrive from email, scans, WhatsApp, or old exports.",
        neuvaultAdvantage:
          "NeuVault supports retrieval through summaries, tags, groups, linked records, and Nova instead of relying on filenames alone.",
      },
      {
        title: "Compared with a plain document repository",
        limitation:
          "A repository can store many files but still leave retrieval slow when related context is missing.",
        neuvaultAdvantage:
          "NeuVault keeps adjacent records connected so retrieval can recover the whole issue, not just a single isolated file.",
      },
      {
        title: "Compared with searching across many apps",
        limitation:
          "Context gets fragmented when documents, notes, and reminders live in separate tools.",
        neuvaultAdvantage:
          "NeuVault reduces that fragmentation by letting more of the workflow live in one vault-aware system.",
      },
    ],
    extraFaqs: [
      {
        question: "Does retrieval work across notes and linked records too?",
        answer:
          "Yes. NeuVault is built so notes, grouped items, tags, and linked records all improve recall instead of staying isolated from retrieval.",
      },
      {
        question: "Why is NeuVault stronger than a standard search bar?",
        answer:
          "Search matches your words against each item’s title, summary, tags and group, not only the filename. When you only remember the situation, ask Nova, which needs internet and uses credits.",
      },
    ],
  },

  "secure-document-backup": {
    useCases: [
      {
        title: "Protecting irreplaceable records",
        description:
          "Keep a recoverable copy of IDs, contracts, receipts, health files, school records, and long-term notes without surrendering the vault to always-on cloud sync.",
      },
      {
        title: "Portable recovery planning",
        description:
          "Create backup routines that can move between devices, cloud providers, or offline storage options you already trust.",
      },
      {
        title: "Backup discipline without guesswork",
        description:
          "NeuVault can remind you to update your backup, so it is not something you remember only after a problem. You can turn the reminder on or off in Settings.",
      },
    ],
    comparisons: [
      {
        title: "Compared with leaving everything on one device",
        limitation:
          "Single-device storage is simple until loss, corruption, or replacement turns a local vault into a permanent gap.",
        neuvaultAdvantage:
          "NeuVault makes encrypted backup files and reminds you to update them, so backup is part of the app, not an afterthought.",
      },
      {
        title: "Compared with automatic cloud-only backup",
        limitation:
          "Automatic cloud backup can feel convenient, but it often reduces your control over where sensitive document archives live.",
        neuvaultAdvantage:
          "NeuVault is designed around user-controlled encrypted exports, so you choose the destination and keep ownership of the backup path.",
      },
      {
        title: "Compared with manual archive copies",
        limitation:
          "Manual copying is easy to postpone and hard to audit, especially when the vault changes over time.",
        neuvaultAdvantage:
          "NeuVault reminds you to back up and restores from the backup file with your Recovery Key.",
      },
    ],
    extraFaqs: [
      {
        question: "Is secure backup different from always-on sync?",
        answer:
          "Yes. NeuVault emphasizes encrypted export and user-controlled backup destinations rather than assuming one permanent sync provider should hold the entire vault.",
      },
      {
        question: "Can I choose where the backup bundle is stored?",
        answer:
          "Yes. NeuVault is designed so you choose the storage location that fits your privacy and recovery preferences.",
      },
    ],
  },

  "notes-export": {
    useCases: [
      {
        title: "Notes with source documents",
        description:
          "Keep the note beside the contract, invoice, scan, AI response, or uploaded file it references, then export it when you need to share or archive the outcome.",
      },
      {
        title: "Reporting and spreadsheet workflows",
        description:
          "Export structured note content when your next step is analysis, handoff, or cleanup in another tool.",
      },
      {
        title: "Portable records for clients or teams",
        description:
          "Move note content into PDF or Word when someone needs a durable format outside the app.",
      },
    ],
    comparisons: [
      {
        title: "Compared with a standalone note app",
        limitation:
          "Standalone note apps are fine for writing, but they separate the note from the documents, reminders, and surrounding records it refers to.",
        neuvaultAdvantage:
          "NeuVault keeps note creation inside the same vault as the files and follow-up workflow, then still lets you export when needed.",
      },
      {
        title: "Compared with copy-paste export",
        limitation:
          "Manual copy-paste into Word or spreadsheets is slow, inconsistent, and easy to break once formatting matters.",
        neuvaultAdvantage:
          "NeuVault provides dedicated export flows so the output stays structured and usable.",
      },
      {
        title: "Compared with leaving notes trapped in one app",
        limitation:
          "Many note tools make capture easy but portability weak, especially when another format is required later.",
        neuvaultAdvantage:
          "NeuVault treats portability as part of the workflow rather than an afterthought.",
      },
    ],
    extraFaqs: [
      {
        question: "Which export formats does NeuVault support for notes?",
        answer:
          "You can export a note as PDF, Word or Markdown.",
      },
      {
        question: "Can Nova responses become notes?",
        answer:
          "Yes. Useful Nova responses can become notes, helping important AI-generated context stay inside the vault instead of disappearing in chat history.",
      },
    ],
  },

  "voice-note-transcription": {
    useCases: [
      {
        title: "Fast capture during movement",
        description:
          "Save a thought, instruction, or reminder while walking, commuting, or handling paperwork without needing to stop and type.",
      },
      {
        title: "Meeting and field-note capture",
        description:
          "Turn spoken context into structured text that can sit beside documents, scans, and later follow-up actions.",
      },
      {
        title: "Memory support for document-heavy tasks",
        description:
          "Capture the why behind a file in the moment, then search or revisit it later as part of the same vault workflow.",
      },
    ],
    comparisons: [
      {
        title: "Compared with a generic voice memo app",
        limitation:
          "Voice memo apps capture sound, but the recording often remains an isolated audio file that is hard to revisit and search.",
        neuvaultAdvantage:
          "NeuVault turns voice into structured text that can live alongside documents, reminders, and other vault records.",
      },
      {
        title: "Compared with raw transcription tools",
        limitation:
          "Raw transcription tools often dump text without shaping it into something readable or connected to a larger workflow.",
        neuvaultAdvantage:
          "NeuVault is designed to format transcription into structured note output that remains usable later.",
      },
      {
        title: "Compared with typing everything later",
        limitation:
          "Waiting to type later usually means details are lost, delayed, or never captured at all.",
        neuvaultAdvantage:
          "NeuVault keeps the speed of voice capture and still gives you readable text you can find later.",
      },
    ],
    extraFaqs: [
      {
        question: "Can I search for a voice note later?",
        answer:
          "After a recording is transcribed and organized, you can find it by its title, summary and tags. While it is still in your Inbox, search also reads the words in the transcript.",
      },
      {
        question: "Why use NeuVault instead of a standard recorder app?",
        answer:
          "Because NeuVault turns the spoken note into structured text that sits beside your related documents, instead of staying an isolated audio clip.",
      },
    ],
  },

  "scan-and-organize-documents": {
    useCases: [
      {
        title: "Paper-to-vault intake",
        description:
          "Capture forms, receipts, letters, certificates, or signed pages and place them directly into an organized document workflow.",
      },
      {
        title: "Cleaning up camera-roll document chaos",
        description:
          "Move important scans out of a generic photo stream and into a system designed for retrieval, reminders, and linked context.",
      },
      {
        title: "Paper you can find again",
        description:
          "When you organize a scan with AI, NeuVault reads the text and writes a title, summary and tags you can search by.",
      },
    ],
    comparisons: [
      {
        title: "Compared with a basic scanner app",
        limitation:
          "Scanner apps are good at capture, but many stop at producing a PDF or image with little help for long-term organization.",
        neuvaultAdvantage:
          "NeuVault continues after capture with OCR, grouping, summaries, tags, linked records, and vault-based retrieval.",
      },
      {
        title: "Compared with keeping scans in photos",
        limitation:
          "A camera roll can store a scan, but it does not behave like an organized document system once volume increases.",
        neuvaultAdvantage:
          "NeuVault is built for document retrieval and follow-up, not just image storage.",
      },
      {
        title: "Compared with manual scan filing",
        limitation:
          "Manual scan filing still depends on disciplined naming and folder habits that often break under pressure.",
        neuvaultAdvantage:
          "NeuVault helps classify and structure scanned records during intake so they stay usable later.",
      },
    ],
    extraFaqs: [
      {
        question: "Can scanned documents be linked to other vault items?",
        answer:
          "Yes. Scan items can be grouped, tagged, summarized, and linked like other NeuVault records.",
      },
      {
        question: "Why use NeuVault instead of a simple scanner?",
        answer:
          "Because NeuVault is built for what happens after capture: organization, retrieval, reminders, and keeping the scan connected to the rest of your document context.",
      },
    ],
  },
};

export function generateStaticParams() {
  return solutionPages.flatMap((page) => [
    { slug: page.slug },
    ...(page.aliases ?? []).map((alias) => ({ slug: alias })),
  ]);
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getSolutionPageBySlug(slug);

  if (!resolved) {
    return buildMetadata({
      title: "Page Not Found",
      description: "NeuVault page not found.",
      path: "/",
      noindex: true,
    });
  }

  return buildMetadata({
    title: resolved.page.metaTitle,
    description: resolved.page.metaDescription ?? resolved.page.description,
    path: `/${resolved.canonicalSlug}`,
  });
}

function jsonLdScript(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const resolved = getSolutionPageBySlug(slug);

  if (!resolved) {
    notFound();
  }

  if (slug !== resolved.canonicalSlug) {
    permanentRedirect(`/${resolved.canonicalSlug}`);
  }

  const page = resolved.page;
  const supplemental = supplementalContentBySlug[page.slug];

  if (!supplemental) {
    notFound();
  }

  const pageFaqs = [...page.faqs, ...supplemental.extraFaqs];
  const relatedPages = getSolutionPagesBySlugs(page.relatedSlugs);
  const relatedGuides = getGuidesForSolution(page.slug).slice(0, 2);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: page.metaTitle, path: `/${page.slug}` },
  ]);

  const faqJsonLd = buildFaqJsonLd(pageFaqs);

  const softwareJsonLd = {
    ...buildSoftwareApplicationJsonLd(),
    image: LOGO_URL,
    name: `NeuVault ${page.metaTitle}`,
    url: `${SITE_URL}/${page.slug}`,
    description: page.description,
  };

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(softwareJsonLd)} />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{page.metaTitle}</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className={styles.lede}>{page.description}</p>
          <p className={styles.lede}>{page.intro}</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.primary} location="solution_hero">
              Download free
            </DownloadLink>
            <Link className={styles.secondary} href="/pricing">
              See plans
            </Link>
          </div>
          <ul className={styles.trust}>
            {trust.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={15} strokeWidth={2} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </header>

        <section className={styles.section} aria-labelledby="benefits-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>01</span> What you get</p>
            <h2 id="benefits-title">Here is what you get.</h2>
          </div>
          <ul className={styles.grid3}>
            {page.benefits.map((benefit, index) => (
              <li key={benefit.title} className={styles.card}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="fit-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>02</span> Where it helps</p>
            <h2 id="fit-title">Made for everyday paperwork.</h2>
          </div>
          <div className={styles.split}>
            <div className={styles.panel}>
              <h3>In NeuVault</h3>
              <ul className={styles.checks}>
                {page.appProof.map((proof) => (
                  <li key={proof}>
                    <span aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
                    {proof}
                  </li>
                ))}
              </ul>
            </div>
            <ul className={styles.stack}>
              {supplemental.useCases.map((item) => (
                <li key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="compare-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>03</span> Compare</p>
            <h2 id="compare-title">How it compares with what you use now.</h2>
          </div>
          <ul className={styles.grid3}>
            {supplemental.comparisons.map((item) => (
              <li key={item.title} className={styles.card}>
                <h3>{item.title}</h3>
                <p>{item.limitation}</p>
                <div className={styles.versus}>
                  <div>
                    <strong><Check size={13} strokeWidth={3} aria-hidden="true" /> With NeuVault</strong>
                    <p>{item.neuvaultAdvantage}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {relatedGuides.length ? (
          <section className={styles.section} aria-labelledby="guides-title">
            <div className={styles.head}>
              <p className={styles.kicker}><span>04</span> Guides</p>
              <h2 id="guides-title">Step-by-step guides.</h2>
            </div>
            <ul className={styles.grid2}>
              {relatedGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/guides/${guide.slug}`} className={`${styles.card} ${styles.linkCard}`}>
                    <p className={styles.label}>{guide.primaryKeyword}</p>
                    <h3>{guide.title}</h3>
                    <p>{guide.description}</p>
                    <span className={styles.more}>Read the guide <ArrowRight size={14} aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="questions-title">
          <div className={styles.head}>
            <p className={styles.kicker}><span>{relatedGuides.length ? "05" : "04"}</span> Questions</p>
            <h2 id="questions-title">Frequently asked questions.</h2>
          </div>
          <div className={styles.faqList}>
            {pageFaqs.map((faq, index) => (
              <details key={faq.question} className={styles.faqItem} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">{page.ctaTitle}</h2>
          <p>{page.ctaDescription}</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.ctaPrimary} location="solution_cta">
              Download NeuVault free
            </DownloadLink>
            <Link className={styles.ctaSecondary} href="/pricing">
              See plans
            </Link>
          </div>
          <small>Mac, Windows, iPhone and Android. No payment method needed to start.</small>
        </section>

        <section className={styles.section} aria-labelledby="related-title">
          <div className={styles.head}>
            <p className={styles.kicker}>Keep exploring</p>
            <h2 id="related-title">More that NeuVault does.</h2>
          </div>
          <ul className={styles.grid3}>
            {relatedPages.map((item) => (
              <li key={item.slug}>
                <Link href={`/${item.slug}`} className={`${styles.card} ${styles.linkCard}`}>
                  <p className={styles.label}>{item.eyebrow}</p>
                  <h3>{item.metaTitle}</h3>
                  <p>{item.metaDescription ?? item.description}</p>
                  <span className={styles.more}>Learn more <ArrowRight size={14} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
