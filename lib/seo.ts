import type { Metadata } from "next";

export const SITE_NAME = "NeuVault";
export const SITE_URL = "https://neuvault.app";
export const SUPPORT_EMAIL = "support@neuvault.app";

// Store links carry no country or language, so each visitor lands in their own storefront.
export const IOS_APP_STORE_URL =
  "https://apps.apple.com/app/neuvault/id6759370392";

export const MACOS_APP_STORE_URL =
  "https://apps.apple.com/app/neuvault/id6759370392?platform=mac";

export const ANDROID_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=app.neuvault";

// The Save to NeuVault browser extension. Brave, Opera, Vivaldi, Arc and other
// Chromium browsers install it from the Chrome Web Store.
export const CHROME_EXTENSION_URL =
  "https://chromewebstore.google.com/detail/flciopmebiobadkboieflhapjifhmijj";
export const EDGE_EXTENSION_URL =
  "https://microsoftedge.microsoft.com/addons/detail/save-to-neuvault/mcdgcpgoimdailnaphemiopdanciicfp";
export const FIREFOX_EXTENSION_URL = "https://addons.mozilla.org/en-US/firefox/addon/save-to-neuvault/";

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@neuvaultapp";

/** NeuVault's official social accounts: the footer icons and the Organization sameAs list. */
export const SOCIAL_LINKS = [
  { name: "Instagram", url: "https://www.instagram.com/neuvaultapp/" },
  { name: "X", url: "https://x.com/neuvaultapp" },
  { name: "Threads", url: "https://www.threads.com/@neuvaultapp" },
  { name: "YouTube", url: YOUTUBE_CHANNEL_URL },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/neuvault" },
] as const;

/** The X account, for twitter:site and twitter:creator on every page. */
export const X_HANDLE = "@neuvaultapp";

export const WINDOWS_MICROSOFT_STORE_URL =
  "https://apps.microsoft.com/detail/9PNM0GXZPT8T";

export const DEFAULT_TITLE = "NeuVault — Local-First AI Notes, Files & Links";

export const DEFAULT_DESCRIPTION =
  "Organize notes, files and recordings with AI. NeuVault finds expiry and renewal dates in your documents, reminds you before they pass, and stays local-first.";

export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";

export type SeoFaq = {
  question: string;
  answer: string;
};

export type SolutionPage = {
  slug: string;
  aliases?: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  /** What search results show; the on-page description stays as written. */
  metaDescription?: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  ctaTitle: string;
  ctaDescription: string;
  relatedSlugs: string[];
  benefits: { title: string; description: string }[];
  appProof: string[];
  faqs: SeoFaq[];
};

export const solutionPages: SolutionPage[] = [
  {
    slug: "document-organization",
    primaryKeyword: "document organization app",
    secondaryKeywords: [
      "organize important documents",
      "digital paperwork organization",
      "organize personal documents digitally",
      "private document organizer",
      "AI document organizer",
    ],
    metaTitle: "Document Organization App for Important Files",
    metaDescription:
      "Keep files, notes, and scans in NeuVault’s local-first vault. Group items yourself or use online AI organization, then connect sources to Planner tasks.",
    title: "Organize important documents, scans, notes, and voice records in one private vault",
    description:
      "NeuVault is a private document organization app for important files, scans, notes, screenshots, PDFs, and voice notes. Capture records, organize them automatically, keep useful context, and find them faster when life asks.",
    eyebrow: "Document organization",
    intro:
      "NeuVault is built for the moment when your important files are technically saved, but practically lost. Instead of another generic file dump, it gives you one private place to organize documents, scans, notes, voice records, summaries, tags, reminders, and linked context.",
    ctaTitle: "Build a document system you can trust later",
    ctaDescription:
      "Use NeuVault when you need more than folders. Keep scans, uploads, notes, voice records, reminders, and linked documents together so important records stay understandable and retrievable.",
    relatedSlugs: [
      "scan-and-organize-documents",
      "document-storage-retrieval",
      "secure-document-backup",
    ],
    benefits: [
      {
        title: "Organize documents automatically",
        description:
          "When you organize a document with AI, NeuVault writes its title, summary and tags and files it in a group, so your vault does not become another messy folder. AI organizing runs online and uses credits; you can also save and group items yourself.",
      },
      {
        title: "Keep document context attached",
        description:
          "Documents, summaries, notes, extracted details, tags, and linked records stay together so you do not need to rebuild the story from memory.",
      },
      {
        title: "Handle real-life paperwork",
        description:
          "Receipts, IDs, agreements, school files, travel records, scans, business records, and screenshots can live inside one private vault.",
      },
    ],
    appProof: [
      "NeuVault organizes intake items into groups and subgroups inside the vault.",
      "NeuVault supports documents, scans, notes, voice notes, and screenshots.",
      "Vault Map lets users group related records around real-life context.",
    ],
    faqs: [
      {
        question: "What makes NeuVault different from a normal folder app?",
        answer:
          "NeuVault is built around document context. It keeps summaries, tags, notes, reminders, linked records, and vault search together instead of leaving you with flat folders.",
      },
      {
        question: "Can NeuVault organize notes, voice notes, scans, and files together?",
        answer:
          "Yes. NeuVault supports documents, scans, notes, screenshots, and voice notes so your important records can live in one private vault.",
      },
    ],
  },
  {
    slug: "document-expiry-reminder-app",
    aliases: ["document-reminder"],
    primaryKeyword: "document expiration reminder app",
    secondaryKeywords: [
      "reminders for important documents",
      "renewal date tracker",
      "document deadline reminder",
      "track document expiration dates",
      "document attention app",
    ],
    metaTitle: "Document Expiry Reminder App & Renewal Tracker",
    metaDescription:
      "Free to start. Save a passport, license or insurance policy and NeuVault finds the expiry date, then reminds you a month, two weeks, two days and a day before.",
    title: "Get reminders before important documents expire.",
    description:
      "Save a passport, license, insurance policy or contract and NeuVault’s AI finds the expiry, renewal and due dates inside it. You get a reminder before the date, with the document attached.",
    eyebrow: "Reminders",
    intro:
      "A reminder only helps when it stays attached to the document you need to revisit. NeuVault keeps important dates and follow-ups tied to the source record or linked group, so future actions are easier to trust.",
    ctaTitle: "Keep deadlines attached to the document they belong to",
    ctaDescription:
      "Review renewal windows, expiration dates, due dates, and follow-up actions without separating the reminder from the real document context.",
    relatedSlugs: [
      "scan-and-organize-documents",
      "document-storage-retrieval",
      "secure-document-backup",
    ],
    benefits: [
      {
        title: "Expiry and renewal dates found for you",
        description:
          "When you organize a document with AI, NeuVault reads it and picks out the dates that need action: expiry dates, renewals, payment due dates and appointments. Finding dates needs an internet connection and uses AI credits.",
      },
      {
        title: "One list of what is coming up",
        description:
          "The Reminders page sorts every date into Past due, Due today, Due soon and Upcoming, so you can see which document needs attention next.",
      },
      {
        title: "Set your own reminders too",
        description:
          "Pick a date and time on any document, once or repeating every week, month or year. Setting your own reminder does not use credits, and it opens the document it belongs to.",
      },
    ],
    appProof: [
      "Reminders arrive as notifications on your phone, and on your computer while NeuVault is running.",
      "Add any reminder to the Planner or to your calendar.",
      "Reminders show on your other signed-in devices and open the document they came from.",
    ],
    faqs: [
      {
        question: "What is a document expiry reminder app?",
        answer:
          "It keeps your important documents and tells you before one expires or needs renewing. In NeuVault you save the document, the AI finds the expiry or renewal date, and a reminder brings the document back before that date.",
      },
      {
        question: "Which documents can NeuVault track expiry dates for?",
        answer:
          "Any document with a date in it. Common ones are passports, visas, ID cards, driver's licenses, work permits, insurance policies, warranties, memberships, subscriptions, contracts and invoices.",
      },
      {
        question: "Can I use NeuVault as a renewal reminder app without AI?",
        answer:
          "Yes. You can set a reminder on any document yourself, once or repeating every week, month or year. Only finding dates automatically uses AI credits.",
      },
      {
        question: "Can ChatGPT or Claude set reminders for me?",
        answer:
          "Yes. When you connect NeuVault to ChatGPT or Claude, you can ask it to list your upcoming reminders, set a new one or mark one done.",
      },
      {
        question: "Do reminders link back to the source document?",
        answer:
          "Yes. NeuVault keeps reminders connected to the relevant document or linked group so the surrounding context is still there when you need it.",
      },
      {
        question: "Is NeuVault free to use as an expiration reminder app?",
        answer:
          "You can start free. The Explorer plan includes 500 AI credits for 14 days, and NeuVault keeps working afterwards: storage never uses credits, and you can choose a paid plan when you want more AI features.",
      },
    ],
  },
  {
    slug: "document-storage-retrieval",
    aliases: [
      "document-retrieval",
      "smart-document-retrival",
      "smart-document-retrieval",
    ],
    primaryKeyword: "document storage retrieval",
    secondaryKeywords: [
      "find important documents faster",
      "searchable document vault",
      "search old documents",
      "AI document search",
      "private document search",
    ],
    metaTitle: "Document Storage and Retrieval App",
    metaDescription:
      "Store and search saved files in NeuVault’s local-first vault. Find records by title, tags, and notes, or ask Nova for help online.",
    title: "Store and retrieve documents faster.",
    description:
      "Store documents and retrieve them faster with search across titles, summaries, tags and notes, plus Nova for when you only remember the situation.",
    eyebrow: "Document retrieval",
    intro:
      "The hard part is rarely saving a file. The hard part is finding it again when the pressure is on. NeuVault is designed so retrieval feels fast even when you only remember part of the story, a date, or a related item.",
    ctaTitle: "Make document retrieval faster than digging through folders",
    ctaDescription:
      "Search by title, summary, type, date, tags, and related context so old scans, receipts, IDs, and agreements are easier to recover when you need them.",
    relatedSlugs: [
      "document-organization",
      "scan-and-organize-documents",
      "secure-document-backup",
    ],
    benefits: [
      {
        title: "Search more than filenames",
        description:
          "Titles, summaries, tags, groups, and related records make retrieval easier when you do not remember the exact file name.",
      },
      {
        title: "Find documents from partial memory",
        description:
          "Search by type, date, summary, tag, or related context when you remember the situation but not the filename.",
      },
      {
        title: "Ask Nova when search is not enough",
        description:
          "Nova can help answer questions from your vault context and guide you toward the record you need.",
      },
    ],
    appProof: [
      "Nova is designed to answer document-grounded questions from the vault.",
      "NeuVault uses grouped organization, summaries, tags, and linked context to improve retrieval.",
      "Vault Map helps users recover related records from one place.",
    ],
    faqs: [
      {
        question: "Is NeuVault only keyword search?",
        answer:
          "No. NeuVault combines grouped organization, summaries, tags, linked context, and Nova assistant workflows so retrieval is not limited to exact filenames.",
      },
      {
        question: "Can NeuVault help when I only remember part of the document?",
        answer:
          "Yes. You can use summaries, tags, document types, dates, linked records, and Nova to recover documents from partial memory.",
      },
    ],
  },
  {
    slug: "secure-document-backup",
    primaryKeyword: "secure document backup",
    secondaryKeywords: [
      "private document backup",
      "back up important documents",
      "document vault backup",
      "restore important documents",
      "cross-device document backup",
    ],
    metaTitle: "Encrypted Document Backup and Restore",
    metaDescription:
      "Protect your local-first vault with encrypted backups saved where you choose. Restore files across supported devices with your Recovery Key.",
    title: "Back up important documents securely without giving up control",
    description:
      "NeuVault supports encrypted document backup and cross-device restore with user-controlled storage choices, so your vault can move with you across mobile and desktop.",
    eyebrow: "Secure backup",
    intro:
      "Backup only works when it is both secure and practical. NeuVault is built so you can export encrypted vault backups, choose where they live, and restore your vault across devices without handing your records to one permanent cloud archive.",
    ctaTitle: "Protect your vault with backup that stays under your control",
    ctaDescription:
      "Create encrypted backup bundles, choose your own storage destination, and restore important documents on another device when you need them.",
    relatedSlugs: [
      "document-storage-retrieval",
      "document-organization",
      "document-expiry-reminder-app",
    ],
    benefits: [
      {
        title: "Create encrypted vault backups",
        description:
          "NeuVault supports encrypted backup bundles designed to be stored in cloud storage or offline storage you control.",
      },
      {
        title: "Choose where your backup lives",
        description:
          "NeuVault saves a backup file wherever you choose: a Google Drive, iCloud or Dropbox folder, or an external disk. Media is saved as a second file, so keep both.",
      },
      {
        title: "Restore across devices",
        description:
          "NeuVault is designed around cross-device recovery, so your vault can move between mobile and desktop workflows.",
      },
    ],
    appProof: [
      "NeuVault supports encrypted backup and restore flows.",
      "The backup model is user-controlled rather than forced permanent cloud storage.",
      "NeuVault is built for mobile and desktop compatibility.",
    ],
    faqs: [
      {
        question: "Does NeuVault store my backups for me?",
        answer:
          "NeuVault is designed around user-controlled backup. You create encrypted backups and choose where they are stored.",
      },
      {
        question: "Can I restore my vault on another device?",
        answer:
          "Yes. NeuVault is designed to support encrypted restore across devices, including mobile and desktop workflows.",
      },
    ],
  },
  {
    slug: "notes-export",
    primaryKeyword: "notes export",
    secondaryKeywords: [
      "export scans and notes",
      "export notes to pdf",
      "export notes to word",
      "portable notes and records",
      "document notes app",
    ],
    metaTitle: "Export Notes to PDF and Word",
    metaDescription:
      "Write and keep notes in NeuVault’s local-first workspace. Export notes as PDF, Word, or Markdown to share your work and keep it portable.",
    title: "Export notes, scans, and records without locking them into one app",
    description:
      "NeuVault lets you create rich notes inside your vault and export notes to PDF, Word, or Markdown so your records stay portable, shareable, and useful.",
    eyebrow: "Notes export",
    intro:
      "Sometimes the important thing is not just the document. It is the note you wrote about it. NeuVault lets you keep notes inside the same private vault and export them into useful formats when you need to share, archive, or process them elsewhere.",
    ctaTitle: "Keep notes portable without breaking their document context",
    ctaDescription:
      "Capture notes next to your files, then export them to the format your next workflow needs, from PDF handoffs to Word editing and Markdown for other apps.",
    relatedSlugs: [
      "voice-note-transcription",
      "document-storage-retrieval",
      "document-organization",
    ],
    benefits: [
      {
        title: "Keep notes next to document context",
        description:
          "Instead of writing separate notes in another app, NeuVault keeps note capture close to the files, scans, reminders, and linked records they belong with.",
      },
      {
        title: "Export notes into useful formats",
        description:
          "Export a note as PDF, Word or Markdown so it can move into reporting, filing, or editing. PDF and Word are made online; Markdown is made on your device.",
      },
      {
        title: "Turn useful AI responses into notes",
        description:
          "When Nova gives a helpful answer, that response can become part of your vault instead of disappearing inside a chat.",
      },
    ],
    appProof: [
      "NeuVault supports note creation inside the vault.",
      "NeuVault supports note export workflows.",
      "Nova responses can become notes inside the product loop.",
    ],
    faqs: [
      {
        question: "Can NeuVault export notes to more than one format?",
        answer:
          "Yes. You can export a note as PDF, Word or Markdown.",
      },
      {
        question: "Why keep notes inside NeuVault instead of a separate notes app?",
        answer:
          "Because notes often need surrounding document context. NeuVault keeps notes, files, reminders, and linked records together.",
      },
    ],
  },
  {
    slug: "voice-note-transcription",
    primaryKeyword: "voice note transcription",
    secondaryKeywords: [
      "transcribe voice notes",
      "organize voice notes",
      "voice notes and documents app",
      "voice notes for reminders",
      "voice note to structured note",
    ],
    metaTitle: "Voice Note and Meeting Transcription App",
    metaDescription:
      "Transcribe recordings online, then keep notes and audio in NeuVault’s local-first vault. Review transcripts and turn action items into Planner tasks.",
    title: "Turn voice notes into structured notes you can find and keep",
    description:
      "NeuVault records or accepts voice notes, transcribes them, and turns them into structured notes that sit with the rest of your vault. Transcription needs an internet connection and uses AI credits; recording and playback work offline.",
    eyebrow: "Voice note transcription",
    intro:
      "Voice capture is useful because it is fast. It becomes truly useful when it turns into text you can search, revisit, and connect to other records. NeuVault helps move voice notes into structured notes that stay useful later.",
    ctaTitle: "Capture voice notes fast and keep them useful later",
    ctaDescription:
      "Record spoken context when typing is inconvenient, then turn it into structured notes you can search, export, and connect to the rest of your vault.",
    relatedSlugs: [
      "notes-export",
      "document-storage-retrieval",
      "document-organization",
    ],
    benefits: [
      {
        title: "Capture voice notes quickly",
        description:
          "Voice notes help you save context in the moment without opening a second workflow just to remember something later.",
      },
      {
        title: "Transcribe voice into structured text",
        description:
          "NeuVault can turn voice capture into readable note content that is easier to revisit.",
      },
      {
        title: "Find voice notes again",
        description:
          "After a recording is transcribed and organized, you can find it by its title, summary and tags, in the same vault as your documents, scans, and notes.",
      },
    ],
    appProof: [
      "NeuVault supports voice note capture and transcription.",
      "Voice notes are part of the same vault workflow as documents and notes.",
      "Organized voice notes can be found by title, summary and tags.",
    ],
    faqs: [
      {
        question: "Does NeuVault only save raw audio?",
        answer:
          "No. NeuVault transcribes voice notes online into structured text, so they are easier to read, find and keep. The recording stays with the note.",
      },
      {
        question: "Can voice notes live next to other documents?",
        answer:
          "Yes. Voice notes are part of the same NeuVault system as notes, uploads, scans, and linked document context.",
      },
    ],
  },
  {
    slug: "scan-and-organize-documents",
    aliases: ["scan-organization"],
    primaryKeyword: "scan and organize documents",
    secondaryKeywords: [
      "organize scanned documents",
      "scan and store documents",
      "document scanning and organizing software",
      "store scanned documents securely",
      "scan documents into private vault",
    ],
    metaTitle: "Scan and Organize Documents in One App",
    metaDescription:
      "Scan documents with your phone and let NeuVault organize them with text recognition, summaries, tags and groups. Back up scanned documents with encryption.",
    title: "Scan and organize documents in one private vault.",
    description:
      "Scan paper documents, organize scanned files, add tags, find records quickly, and keep important documents in a private AI-powered vault with NeuVault.",
    eyebrow: "Scan organization",
    intro:
      "Scanning is only the first step. The real problem starts when the scan lands in a camera roll, random folder, or cloud drive with no context. NeuVault helps turn scans into usable records that stay organized and easy to find later.",
    ctaTitle: "Move from simple scanning to real document organization",
    ctaDescription:
      "Capture paperwork, organize it with AI, group scans with the right records, and keep everything ready for reminders, retrieval, and encrypted backup.",
    relatedSlugs: [
      "document-organization",
      "document-storage-retrieval",
      "secure-document-backup",
    ],
    benefits: [
      {
        title: "Scan and organize documents in one workflow",
        description:
          "Scan with your phone camera, with automatic edge detection and a crop you can adjust. Several pages become one PDF, and the scan lands in NeuVault instead of your camera roll or a download folder.",
      },
      {
        title: "Use OCR and extraction to make scans useful",
        description:
          "NeuVault can extract meaning from scanned content so it becomes easier to classify, summarize, and search.",
      },
      {
        title: "Store scanned paperwork where you can retrieve it",
        description:
          "A scan can be summarized, tagged, grouped, linked, searched, and backed up as part of a bigger vault story.",
      },
    ],
    appProof: [
      "NeuVault includes document scanning intake flows.",
      "Scanned items can be grouped, tagged, summarized, and linked like other vault records.",
      "NeuVault is designed for private document storage and retrieval.",
    ],
    faqs: [
      {
        question: "Can NeuVault organize scans after capture?",
        answer:
          "Yes. NeuVault is built to classify, summarize, group, link, and search scanned documents after intake so they remain useful later.",
      },
      {
        question: "Does NeuVault support OCR for scans?",
        answer:
          "Yes. Text recognition (OCR) runs online when you organize a scan with AI, and it uses credits. NeuVault uses the text to write the title, summary and tags you search by.",
      },
      {
        question: "Can I scan documents on my computer?",
        answer:
          "Scanning with the camera is in the iPhone and Android apps. On Mac and Windows you add scans you already have by dragging them in, or by choosing a folder for NeuVault to watch.",
      },
      {
        question: "Can I back up scanned documents?",
        answer:
          "Yes. NeuVault makes an encrypted backup file that you save wherever you choose, such as a cloud drive or an external disk. You restore it with your Recovery Key.",
      },
    ],
  },
  {
    slug: "digital-personal-document-vault",
    primaryKeyword: "digital personal document vault",
    secondaryKeywords: ["important documents app", "document storage apps", "secure document storage", "document backup"],
    metaTitle: "Digital Document Vault for IDs and Records",
    metaDescription:
      "Keep IDs, receipts, contracts, scans, and notes in a local-first vault with search, optional online AI assistance, and encrypted backups you control.",
    title: "A private digital vault for your important documents.",
    description: "Store IDs, certificates, receipts, contracts, scans, notes, and voice memos in a private AI-powered document vault with smart search and encrypted backup.",
    eyebrow: "Personal document vault",
    intro: "Keep the records life asks for later in one private, local-first vault. NeuVault brings documents and their context together so they stay searchable, understandable, and recoverable across devices.",
    ctaTitle: "Give important records one private home",
    ctaDescription: "Store documents, scans, notes, and voice memos in a vault built for retrieval, reminders, and encrypted backup.",
    relatedSlugs: ["scan-and-organize-documents", "document-storage-retrieval", "secure-document-backup"],
    benefits: [
      { title: "Store important records together", description: "Keep IDs, certificates, receipts, contracts, scans, notes, and voice memos in one document-aware vault." },
      { title: "Find records with smart search", description: "Use titles, summaries, tags, dates, linked documents, and Nova when you do not remember an exact filename." },
      { title: "Back up your vault securely", description: "Create encrypted backups under your control and restore your organized vault on another supported device." },
    ],
    appProof: ["Local-first storage for private documents.", "One vault for documents, scans, notes, and voice notes, searchable by title, summary and tags.", "Encrypted backup and restore under your control."],
    faqs: [
      { question: "What can I keep in a personal document vault?", answer: "NeuVault supports IDs, certificates, receipts, contracts, scans, PDFs, notes, screenshots, and voice notes in the same private vault." },
      { question: "Is the NeuVault document vault private?", answer: "Your files stay on your device, and backups are encrypted files that you keep. When you choose to organize an item with AI, it is sent online for processing; our server does not keep your files." },
    ],
  },
  {
    slug: "passport-visa-expiry-reminder",
    primaryKeyword: "passport expiration reminder",
    secondaryKeywords: ["visa expiration tracker", "passport issue date and expiration date", "visa expiration date", "document expiration date"],
    metaTitle: "Passport & Visa Expiry Reminder App and Tracker",
    metaDescription:
      "A passport and visa expiry reminder app. Save your passport, visa or ID, let NeuVault’s AI find the expiry date, and get a reminder before it runs out.",
    title: "Track passport, visa, and ID expiration dates.",
    description: "Save passport, visa, and ID documents, track expiration dates, and get reminders before important travel or identity documents expire.",
    eyebrow: "Travel document reminders",
    intro: "Passports, visas, and identity documents are easy to forget until a trip or application makes the date urgent. NeuVault keeps each reminder connected to the document and its surrounding context.",
    ctaTitle: "See travel document dates before they become urgent",
    ctaDescription: "Save passports, visas, and IDs, then keep expiration and renewal reminders attached to the records they belong to.",
    relatedSlugs: ["document-expiry-reminder-app", "digital-personal-document-vault", "document-storage-retrieval"],
    benefits: [
      { title: "Track passport and visa expiration dates", description: "Keep important identity and travel-document dates visible instead of buried inside scans or folders." },
      { title: "Keep reminders with the document", description: "Open the source passport, visa, or ID record directly when an expiration or renewal needs attention." },
      { title: "Find travel records quickly", description: "Use summaries, tags, dates, and linked records to retrieve the right travel document under time pressure." },
    ],
    appProof: ["Expiration, renewal, and follow-up reminders.", "Reminders connected to source records.", "Find scanned passports, visas and IDs by title, summary or tag."],
    faqs: [
      { question: "Can NeuVault remind me before a passport expires?", answer: "Yes. Save a photo or scan of your passport and organize it with AI. NeuVault finds the expiry date and reminds you before it, with the passport attached to the reminder." },
      { question: "How early should I renew my passport?", answer: "Many countries ask for a passport that stays valid for some months after your trip, often six, so check the rules for where you are going and renew early. In NeuVault you can set your own reminder for the day you want to start the renewal." },
      { question: "Can I track visas and IDs too?", answer: "Yes. You can keep visas, IDs, and other time-sensitive documents in the same vault and review their important dates." },
    ],
  },
];

const solutionLookup = new Map<
  string,
  { page: SolutionPage; canonicalSlug: string }
>();

for (const page of solutionPages) {
  solutionLookup.set(page.slug, { page, canonicalSlug: page.slug });

  for (const alias of page.aliases ?? []) {
    solutionLookup.set(alias, { page, canonicalSlug: page.slug });
  }
}

export function getSolutionPageBySlug(slug: string) {
  return solutionLookup.get(slug) ?? null;
}

export function getSolutionPagesBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => solutionPages.find((page) => page.slug === slug))
    .filter((page): page is SolutionPage => Boolean(page));
}

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  noindex?: boolean;
  image?: string;
  /** Use the title as-is instead of appending the site name (for titles that already start with it). */
  absoluteTitle?: boolean;
  /** What the share image shows, for people who cannot see it. Defaults to the title. */
  imageAlt?: string;
  /** Set for a dated article (a blog post): shared as an article with its dates, section and topics. */
  article?: { publishedTime: string; modifiedTime?: string; section?: string; tags?: string[] };
  /** Other formats of this page, such as an RSS feed: { "application/rss+xml": "/blog/feed.xml" }. */
  feeds?: Record<string, string>;
};

export function buildMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  noindex = false,
  image = DEFAULT_OG_IMAGE_PATH,
  absoluteTitle = false,
  imageAlt,
  article,
  feeds,
}: BuildMetadataInput = {}): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = absoluteUrl(canonicalPath);

  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
      ...(feeds ? { types: feeds } : {}),
    },
    // No meta keywords: search engines ignore them, and the site removed them everywhere in October.
    ...(article ? { authors: [{ name: SITE_NAME, url: SITE_URL }] } : {}),
    robots: noindex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      ...(article
        ? { type: "article" as const, publishedTime: article.publishedTime, modifiedTime: article.modifiedTime ?? article.publishedTime, section: article.section, tags: article.tags, authors: [SITE_URL] }
        : { type: "website" as const }),
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt ?? `${title} | ${SITE_NAME}`,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title,
      description,
      images: imageAlt ? [{ url: image, alt: imageAlt }] : [image],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    legalName: "NeuVault Technologies Limited",
    logo: absoluteUrl("/logo.png"),
    email: SUPPORT_EMAIL,
    founder: {
      "@type": "Person",
      name: "Adeyemi Faruq",
      jobTitle: "Founder",
      image: absoluteUrl("/about/founder.jpg"),
      url: absoluteUrl("/about"),
      sameAs: ["https://www.linkedin.com/in/faruq-adeyemi-5b7a0a1a0/"],
    },
    // NeuVault's official pages elsewhere, so search engines tie them to this site.
    sameAs: [
      IOS_APP_STORE_URL,
      MACOS_APP_STORE_URL,
      ANDROID_PLAY_STORE_URL,
      WINDOWS_MICROSOFT_STORE_URL,
      CHROME_EXTENSION_URL,
      EDGE_EXTENSION_URL,
      FIREFOX_EXTENSION_URL,
      ...SOCIAL_LINKS.map((link) => link.url),
      // The channel's permanent address, alongside the @handle.
      "https://www.youtube.com/channel/UC1KqvG9u-HyLEBJoV2aa4oQ",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SUPPORT_EMAIL,
        contactType: "customer support",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#app`,
    name: SITE_NAME,
    url: SITE_URL,
    operatingSystem: "iOS, Android, Windows, macOS",
    applicationCategory: "ProductivityApplication",
    description: DEFAULT_DESCRIPTION,
    downloadUrl: [
      IOS_APP_STORE_URL,
      MACOS_APP_STORE_URL,
      ANDROID_PLAY_STORE_URL,
      WINDOWS_MICROSOFT_STORE_URL,
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "Private local-first document vault",
      "AI document organization",
      "Document scanning",
      "Voice note transcription",
      "Notes export",
      "Nova AI assistant",
      "Document reminders",
      "Local-first Planner with Agenda, Week, Month, and Board views",
      "Tasks linked to notes and documents with cross-device Planner sync",
      "Encrypted cross-device backup and restore",
      "Vault Map",
      ...solutionPages.map((page) => page.metaTitle),
    ],
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{
    name: string;
    path: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqs: SeoFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildWebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
