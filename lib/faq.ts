import { pricingPlans } from "@/lib/pricing";
import type { SeoFaq } from "@/lib/seo";

/**
 * The questions people ask before they download, with short answers. One page, /faq.
 * Every answer restates something the site already says elsewhere (pricing, the compare
 * pages, the connectors help page, the privacy policy); change those first, then this.
 * An answer may link to the page with the detail: { label, href }.
 */
export type FaqItem = SeoFaq & { more?: { label: string; href: string } };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

const plan = (id: string) => pricingPlans.find((p) => p.id === id)!;
const free = plan("explorer"), starter = plan("starter"), premium = plan("premium");
const starterPrice = starter.price.replace(" / month", " a month");

export const faqGroups: FaqGroup[] = [
  {
    id: "privacy",
    title: "Privacy and AI",
    items: [
      {
        question: "Is it private?",
        answer:
          "Yes. Your files, notes and recordings are stored on your own devices, not on NeuVault's servers, and your originals are never changed. Backups are encrypted and opened only with your Recovery Key. The one exception is AI: when you use an AI feature, the item you are working on is sent online to be processed.",
        more: { label: "Privacy policy", href: "/privacy-policy" },
      },
      {
        question: "What goes to AI?",
        answer:
          "Only what you ask AI to work on: the document being organized, the recording being transcribed, or the material Nova needs to answer your question. It goes to our AI provider to be processed. NeuVault doesn't store it, and it is never used to train AI models. The provider may keep processing logs for up to 30 days for safety monitoring, then deletes them.",
      },
      {
        question: "Can I use NeuVault without sending anything to AI?",
        answer:
          "Yes. Saving, browsing, searching, writing notes, setting your own reminders, planning and backing up all work without AI. Save something to your Inbox and it stays unorganized on your device until you choose to organize it.",
      },
      {
        question: "Where are my files kept?",
        answer:
          "On the device you saved them on. When you add a file, NeuVault makes a copy inside its own vault folder on that same device, and leaves your original exactly where it was. Neither one is uploaded to NeuVault: there is no NeuVault file store in the cloud.",
      },
      {
        question: "Can ChatGPT or Claude see my whole vault?",
        answer:
          "No. Your vault stays on your computer, and the AI app asks NeuVault for what it needs, one request at a time. You choose what each app may do (search, read, save, get files), and items you mark as protected stay closed to AI apps. They only have access while NeuVault is open, signed in and unlocked on your computer: sign out or lock it, and they get nothing until you sign in again.",
        more: { label: "How it works with ChatGPT and Claude", href: "/connectors" },
      },
    ],
  },
  {
    id: "sync",
    title: "Sync, backup and offline",
    items: [
      {
        question: "Is there sync?",
        answer:
          "Partly. Your Planner tasks and reminders sync through your account, so they show on all your devices. Your files and notes do not sync: they stay on each device, and you move them with an encrypted backup.",
      },
      {
        question: "How do I move my vault to another device?",
        answer:
          "Make an encrypted backup, save it where you like (iCloud, Google Drive, OneDrive, Dropbox, a USB drive or the device itself), and restore it on the other device with your Recovery Key.",
        more: { label: "Encrypted backup", href: "/secure-document-backup" },
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. You can open your vault, read, edit notes and documents, search and manage your Planner with no connection. AI features (organizing, transcription and Nova) and signing in need the internet.",
      },
      {
        question: "Can I edit my Word, Excel and PowerPoint files?",
        answer:
          "Yes, on Mac and Windows. Open the file from NeuVault in the app you already use, such as Word, Excel or PowerPoint, make your changes, and save with Command + S on a Mac or Ctrl + S on Windows. Use Save, not Save As: Save puts your changes back into the same document in your vault, so there is no second copy in NeuVault and none left on your computer. Save As would make a separate file. NeuVault shows this reminder when you open a file to edit.",
      },
      {
        question: "Which devices does it run on?",
        answer:
          "Mac, Windows, iPhone and Android. The Vault Map canvas and the connection to ChatGPT and Claude are on the Mac and Windows apps.",
      },
    ],
  },
  {
    id: "credits",
    title: "Credits and price",
    items: [
      {
        question: "How do credits work?",
        answer:
          `Credits pay for AI work: organizing a document, reading text in a scan, transcribing a recording, asking Nova, and web searches. Storage never uses credits. You start with ${free.allowance} free credits for 14 days. Paid plans start at ${starterPrice} and add ${starter.allowance} to ${premium.allowance} credits each month.`,
        more: { label: "Plans and credits", href: "/pricing" },
      },
      {
        question: "Is it free?",
        answer:
          `It is free to start: ${free.allowance} credits for 14 days, with every feature. After that your vault keeps working for saving, browsing, searching and planning. You only need a plan when you want AI features again.`,
      },
      {
        question: "What happens when I run out of credits?",
        answer:
          "Nothing is lost and nothing is locked. What you save waits in your Inbox, unorganized, until you have credits. Everything that doesn't use AI carries on as before.",
      },
      {
        question: "Do higher plans unlock more features?",
        answer: "No. Every paid plan has the same features. A higher plan gives you more credits each month.",
      },
      {
        question: "Do I pay for storage?",
        answer:
          "Not to NeuVault. Your files are on your own devices, so there is no storage fee. If you keep backups in a cloud service of your choice, that service may charge its own fee.",
      },
    ],
  },
  {
    id: "compare",
    title: "Compared with other apps",
    items: [
      {
        question: "Why not Notion or Obsidian?",
        answer:
          "Both are excellent if you enjoy building your own system. Notion keeps your workspace in its cloud and you design the pages and databases. Obsidian keeps Markdown files on your device and you shape it with folders and plugins. NeuVault is for people who would sooner not build anything: it organizes what you save automatically, finds the dates inside and reminds you, and keeps your files on your device.",
        more: { label: "See every comparison", href: "/compare" },
      },
      {
        question: "Is it a notes app or a file manager?",
        answer:
          "Closer to a smarter Finder or File Explorer. It holds files, scans, photos, web pages, video links, recordings and notes together, names and files them for you, and puts a Planner and reminders beside them.",
      },
      {
        question: "Does a bot join my meetings to take notes?",
        answer:
          "No. NeuVault records on your own device, so nothing joins the call. Afterwards you get an overview, key points, action items and the transcript.",
        more: { label: "Meeting notes without a bot", href: "/meeting-notes-without-a-bot" },
      },
    ],
  },
  {
    id: "ai-apps",
    title: "ChatGPT and Claude",
    items: [
      {
        question: "Does it work without ChatGPT or Claude?",
        answer:
          "Yes. NeuVault has its own AI: it organizes what you save, finds dates, transcribes recordings, and its assistant, Nova, answers questions about your vault. Connecting ChatGPT or Claude is optional.",
      },
      {
        question: "What can ChatGPT or Claude do with NeuVault?",
        answer:
          "Find and read your files, save new ones, set reminders, add and move Planner tasks, and build on a Vault Map, by typing or by voice. NeuVault needs to be open and unlocked on your computer while they work.",
        more: { label: "Set it up", href: "/connectors" },
      },
      {
        question: "Does connecting ChatGPT or Claude cost extra?",
        answer:
          "NeuVault doesn't charge for the connection. Organizing what an AI app saves uses your NeuVault credits, like any save. ChatGPT offers connections like this on its paid plans.",
      },
      {
        question: "Can I use it from the ChatGPT or Claude phone app?",
        answer:
          "Yes. Once NeuVault is added to your ChatGPT or Claude account, their phone apps can use it too. The request goes to NeuVault on your computer, which sends back only what you asked for, so keep it open there.",
      },
    ],
  },
  {
    id: "start",
    title: "Getting started",
    items: [
      {
        question: "What do I have to set up?",
        answer:
          "Nothing. There are no templates, folders or rules to build first. Add a file, or point NeuVault at a folder, and it starts organizing.",
      },
      {
        question: "What can I save?",
        answer:
          "Documents (PDF, Word, Excel, PowerPoint, text), scans and photos, web pages, YouTube links, voice notes, meeting recordings and your own notes.",
      },
      {
        question: "How does it remind me?",
        answer:
          "When AI organizes a document it picks out the dates that need action, such as an expiry, a renewal or a payment, and reminds you before they pass. You can also set your own reminder on anything, once or repeating, without using credits.",
        more: { label: "Document expiry reminders", href: "/document-expiry-reminder-app" },
      },
      {
        question: "Can I get my things out again?",
        answer:
          "Yes. Your original files are untouched, and a note can be exported as PDF, Word or Markdown.",
        more: { label: "Export notes", href: "/notes-export" },
      },
    ],
  },
];

export const allFaqs: SeoFaq[] = faqGroups.flatMap((group) => group.items.map(({ question, answer }) => ({ question, answer })));
