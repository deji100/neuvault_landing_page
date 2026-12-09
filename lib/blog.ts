/**
 * Blog posts. One real question per post, answered in the first two lines, useful to
 * someone who never installs NeuVault, and ending with how NeuVault does it.
 *
 * Rules every post follows:
 *  - metaTitle is 49 characters or fewer (the site name is added after it, 60 in all);
 *    metaDescription is 120 to 160 characters with the answer in the first 120.
 *  - Facts that change by country say so and point to the official source.
 *  - Everything said about NeuVault matches what the apps do today.
 *  - Paragraphs may contain [label](/path) links.
 */

import { blogBatch2 } from "./blogBatch2";
import { blogBatch3 } from "./blogBatch3";
import { blogBatch4 } from "./blogBatch4";
import { blogBatch5 } from "./blogBatch5";
import { blogBatch6 } from "./blogBatch6";
import { blogBatch7 } from "./blogBatch7";
import { blogBatch8 } from "./blogBatch8";
import { blogBatch9 } from "./blogBatch9";
import { blogBatch10 } from "./blogBatch10";

export type BlogImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  table?: { head: string[]; rows: string[][] };
  image?: BlogImage;
};

export type BlogPost = {
  slug: string;
  /** The page's H1: the question as people ask it. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  topic: string;
  /** The search phrase this post answers. */
  keyword: string;
  datePublished: string;
  dateModified?: string;
  cover: BlogImage;
  /** The short answer, shown first. */
  answer: string;
  intro: string;
  sections: BlogSection[];
  /** How NeuVault does it, with one link to the matching page. */
  inNeuVault: { paragraphs: string[]; link: { href: string; label: string } };
  faqs: { question: string; answer: string }[];
  related: string[];
};

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogPosts: BlogPost[] = [
  {
    slug: "how-early-to-renew-passport",
    title: "How early should you renew your passport?",
    metaTitle: "How Early to Renew a Passport: 9–12 Months Before",
    metaDescription:
      "Renew your passport 9 to 12 months before it expires if you travel. Many countries want 3 to 6 months of validity left. Here is how to plan it.",
    topic: "Expiry dates",
    keyword: "how early to renew passport",
    datePublished: "2026-11-30",
    dateModified: "2026-12-09",
    cover: cover("how-early-to-renew-passport", "A passport with its expiry date marked and a reminder set nine months earlier"),
    answer:
      "Start nine to twelve months before the expiry date if you travel abroad. Many countries will not let you in unless your passport stays valid for three to six months beyond your trip, and a renewal can take weeks.",
    intro:
      "The date printed in your passport is the last day it is valid. It is not the last day it is useful. For travel, a passport often stops working months before that date, and that gap is where trips get canceled at the check-in counter.",
    sections: [
      {
        heading: "Why the printed date is not your real deadline",
        paragraphs: [
          "Countries set their own rules for how much validity a visitor's passport must have left. The three patterns you will meet most often are these.",
        ],
        bullets: [
          "Six months left when you arrive. Common across much of Asia, the Middle East and Africa.",
          "Three months left after the day you plan to leave. This is the rule for the Schengen area in Europe, which also asks that the passport was issued within the last ten years.",
          "Valid for the length of your stay. Some countries ask for nothing more than this.",
        ],
      },
      {
        heading: "Who checks, and when",
        paragraphs: [
          "Airlines check before you board, because they pay to fly you home if you are refused entry. That means the rule is enforced at your departure airport, not only at the border. The entry rules for your destination are on its government website and in your own government's travel advisories. Check both before you book.",
        ],
      },
      {
        heading: "Count backwards from your trip",
        paragraphs: ["Work out your real deadline by adding up what has to fit before you travel."],
        steps: [
          "The validity rule: up to six months beyond your travel dates.",
          "Processing time: from a few weeks to several months, and longer before summer and the winter holidays.",
          "Visas: a visa application often needs a passport that is valid well past the trip, and the embassy may hold your passport while it decides.",
          "A buffer for a rejected photo, a missing document or a mail delay.",
        ],
      },
      {
        heading: "A rule that is easy to remember",
        paragraphs: [
          "If your passport expires within the next twelve months and you travel, or might, renew it now. If you never leave your country, renewing a few months before the date is usually enough.",
          "Check children's passports more often. In many countries they are valid for five years, not ten, so they run out sooner than the parents expect.",
        ],
      },
      {
        heading: "What you will usually need",
        bullets: [
          "Your current passport.",
          "A recent photo that meets your country's rules for size and background.",
          "The renewal form, on paper or online.",
          "The fee.",
          "Proof of a name change, if your name is different from the one in the old passport.",
        ],
        paragraphs: ["The exact list depends on your country, so read your passport office's own page before you start."],
        image: {
          src: "/blog/reminders-page.png",
          alt: "NeuVault's Reminders page listing a passport renewal reminder and dates found in documents",
          width: 1600,
          height: 1080,
          caption: "Dates found in your documents and reminders you set, on one list.",
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your passport with your phone and organize it with AI. NeuVault reads the expiry date from the page and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "That is too late to renew, so set your own reminder as well: open the passport, pick a date nine to twelve months before it expires, and NeuVault brings the document back to you on that day.",
        "It works the same way for a driver's license, an ID card or an insurance policy: see [document expiry reminders](/document-expiry-reminder-app).",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "Can I travel with a passport that expires in three months?",
        answer:
          "It depends on where you are going. Some countries only need the passport to be valid for your stay, others need three or six months left. Check your destination's entry rules before you book.",
      },
      {
        question: "Do I lose the time left on my old passport if I renew early?",
        answer:
          "It depends on the country. Some carry unused time over to the new passport, and many do not. Even when you lose a few months, that costs far less than a canceled trip.",
      },
      {
        question: "How long does a passport renewal take?",
        answer:
          "From a few weeks to several months, depending on your country and the time of year. Your passport office publishes its current waiting time, and most offer a faster service for a higher fee.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "how-to-scan-documents-with-your-phone"],
  },
  {
    slug: "how-to-track-document-expiry-dates",
    title: "How to keep track of document expiry dates",
    metaTitle: "How to Track Document Expiry Dates",
    metaDescription:
      "Three ways to track document expiry dates: a calendar, a spreadsheet or an app that reads the dates for you. What each is good at, and where it fails.",
    topic: "Expiry dates",
    keyword: "document expiry tracker",
    datePublished: "2026-11-30",
    cover: cover("how-to-track-document-expiry-dates", "Three documents with their expiry dates lined up on a timeline"),
    answer:
      "Use a calendar if you have a handful of documents, a spreadsheet if you have dozens, and an app that reads the dates from the documents if you do not want to type them in. Whichever you choose, set the reminder for when you need to start, not for the day it expires.",
    intro:
      "Most people find out a document has expired at the worst moment: at an airport, at a traffic stop, or when a claim is refused. The fix is not complicated. It is a list of dates and something that tells you before each one.",
    sections: [
      {
        heading: "What is worth tracking",
        bullets: [
          "Passports, visas, residence permits and ID cards.",
          "Driver's licenses, vehicle registration and inspection.",
          "Car, home, health and travel insurance.",
          "Warranties and service plans.",
          "Leases, rental agreements and contracts with a notice period.",
          "Memberships, subscriptions and professional licenses.",
        ],
      },
      {
        heading: "Option 1: a calendar",
        paragraphs: [
          "Add each expiry date as an event with an alert. It is free, it is already on your phone, and the alert will reach you.",
          "The weakness is everything around the alert. You have to type each date yourself, the document is somewhere else when the alert arrives, and a single alert on the expiry day is too late for anything that takes weeks to renew.",
        ],
      },
      {
        heading: "Option 2: a spreadsheet",
        paragraphs: [
          "A spreadsheet gives you what a calendar cannot: one view of everything, sorted by date. Use one row per document, with the document name, the reference number, the expiry date, how long the renewal takes, and where the file is kept.",
          "The weakness is that a spreadsheet does not remind you of anything. It works for as long as someone opens it every month, and it is wrong from the first date that is typed in incorrectly.",
        ],
      },
      {
        heading: "Option 3: an app that reads the documents",
        paragraphs: [
          "The third option is to keep the documents themselves in an app that finds the dates inside them. You save the document once, and the date, the reminder and the document stay together.",
          "The weakness is that software can misread a date, especially on a poor scan. Whatever app you use, check the date it found against the document once.",
        ],
        image: {
          src: "/blog/date-in-document.png",
          alt: "A car insurance policy open in NeuVault with the renewal date it found shown beside the document",
          width: 1600,
          height: 1080,
          caption: "The date NeuVault found, shown next to the document it came from.",
        },
      },
      {
        heading: "How the three compare",
        table: {
          head: ["", "Calendar", "Spreadsheet", "App that reads documents"],
          rows: [
            ["You type the dates", "Yes", "Yes", "No"],
            ["Reminds you", "Yes", "No", "Yes"],
            ["Shows everything at once", "No", "Yes", "Yes"],
            ["Document is attached", "No", "Only as a link", "Yes"],
            ["Good for", "Up to about 10 documents", "A household or small office", "Anyone who would rather not type"],
          ],
        },
      },
      {
        heading: "Three habits that matter more than the tool",
        steps: [
          "Record when to start, not only when it expires. A passport needs months; an insurance policy needs a few weeks to compare prices.",
          "Keep the document with the reminder. A reminder that makes you hunt for a file gets postponed.",
          "Look over the whole list twice a year. Documents change, and so do renewal rules.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save a document and organize it with AI. NeuVault finds the expiry, renewal and due dates in it and sets the reminders for you: a month, two weeks, two days and a day before, and again on the day. Finding dates runs online and uses credits.",
        "For anything that takes longer to renew, set your own reminder on the document for any date, once or repeating every week, month or year. Setting your own reminder is free, and every reminder opens the document it belongs to.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "What is a document expiry tracker?",
        answer:
          "It is a list of your documents and the dates they run out, with something that tells you ahead of each date. It can be a calendar, a spreadsheet or an app.",
      },
      {
        question: "How far ahead should I set a reminder?",
        answer:
          "Far enough to finish the renewal. As a guide: nine to twelve months for a passport you travel on, three to four weeks for insurance so you can compare prices, and for a contract, before its notice period starts.",
      },
      {
        question: "Can I track expiry dates for my whole family?",
        answer:
          "Yes. Keep one list for the household, and put the person's name in each entry so it is clear whose document a reminder is about.",
      },
    ],
    related: ["how-early-to-renew-passport", "track-business-renewals-spreadsheet-or-app"],
  },
  {
    slug: "car-insurance-renewal-checklist",
    title: "Car insurance renewal checklist: 8 things to check first",
    metaTitle: "Car Insurance Renewal: An 8-Point Checklist",
    metaDescription:
      "Before your car insurance renews, check the price against last year, your details, your deductible and what is covered. An 8-point checklist.",
    topic: "Renewals",
    keyword: "car insurance renewal checklist",
    datePublished: "2026-11-30",
    cover: cover("car-insurance-renewal-checklist", "A car insurance policy with a checklist beside it and the renewal date circled"),
    answer:
      "Start three to four weeks before the renewal date. Compare the new price with last year's, get quotes from other insurers, and check that your details, coverage and deductible are still right before you accept.",
    intro:
      "Most car insurance renews on its own unless you stop it. That is convenient, and it is also how people end up paying more each year for coverage that no longer fits them. Fifteen minutes with this list before the date is usually worth it.",
    sections: [
      {
        heading: "The checklist",
        steps: [
          "The renewal date, and whether it renews automatically. If it does, find out how to stop it, and by when.",
          "This year's price against last year's. The renewal notice should show both. If it has gone up and nothing about you has changed, ask why.",
          "Quotes from other insurers. Get at least two for the same level of coverage, so you are comparing like with like.",
          "Your details: address, yearly mileage, what you use the car for, where it is kept overnight, and who else drives it. Wrong details can reduce a payout or cancel the policy.",
          "The level of coverage. A full-coverage policy and a liability-only policy protect very different things, so check which one you are buying.",
          "The deductible: what you pay yourself on a claim. A higher deductible lowers the price, and you have to be able to afford it.",
          "Your claims-free discount (also called a no-claims or safe-driver discount): how many years it counts, and whether one claim would remove it.",
          "The extras: roadside assistance, a rental car while yours is repaired, and glass coverage. Check you are not paying for the same thing twice, for example roadside assistance that also comes with your credit card.",
        ],
        image: {
          src: "/blog/policy-details.png",
          alt: "A car insurance policy's details in NeuVault: its summary, its group and its reminder settings",
          width: 1600,
          height: 1080,
          caption: "A policy's summary, group and reminders, in one place.",
        },
      },
      {
        heading: "Paying yearly or monthly",
        paragraphs: [
          "Paying monthly spreads the cost, and it is often a loan with interest added. Compare the total for the year, not the monthly figure.",
        ],
      },
      {
        heading: "If you switch",
        bullets: [
          "Start the new policy on the day the old one ends, so there is no gap and no overlap.",
          "Cancel the old policy's automatic renewal yourself. Buying a new policy does not cancel the old one.",
          "Ask your old insurer for proof of your claims-free years; the new one may want it.",
          "Save the new policy and certificate where you can find them from your phone.",
        ],
      },
      {
        heading: "Do not let it lapse",
        paragraphs: [
          "In most places it is illegal to drive without at least liability insurance, and in some it is illegal to own a registered car without it. If your policy does not renew automatically, your coverage simply ends on that date.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save the policy your insurer sent you and organize it with AI. NeuVault finds the renewal date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "To get the three or four weeks this checklist needs, set your own reminder on the policy for a month before, and make it repeat every year. When it comes up, the policy opens with it, so last year's price and your details are in front of you.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "When should I start comparing car insurance quotes?",
        answer:
          "Three to four weeks before the renewal date. That leaves time to compare, ask questions and switch without rushing.",
      },
      {
        question: "What happens if I miss my car insurance renewal date?",
        answer:
          "If the policy renews automatically, it renews at the price in the renewal notice. If it does not, your coverage ends, and driving without insurance is against the law in most places.",
      },
      {
        question: "Does my claims-free discount move with me?",
        answer:
          "Often, yes. Ask your current insurer for proof of your claims-free years and give it to the new one. How much credit you get differs between insurers.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "how-to-scan-documents-with-your-phone"],
  },
  {
    slug: "how-to-scan-documents-with-your-phone",
    title: "How to scan documents with your phone",
    metaTitle: "How to Scan Documents With Your Phone",
    metaDescription:
      "You do not need a scanner. Scan documents with your iPhone or Android camera, get a clean PDF, and file it so you can find it again. Step by step.",
    topic: "Paperwork",
    keyword: "scan documents with phone",
    datePublished: "2026-11-30",
    cover: cover("how-to-scan-documents-with-your-phone", "A phone held over a sheet of paper with the page edges detected"),
    answer:
      "Your phone already has a scanner. On an iPhone, use Scan Documents in the Notes or Files app. On Android, use Scan in the Google Drive app. Lay the page flat in even light, let the app find the edges, and save it as a PDF.",
    intro:
      "A phone scan is not a photo. A scanner app straightens the page, removes the background and saves a PDF, so the result reads like a document. Here is how to get a clean one and how to file it so it does not vanish into your camera roll.",
    sections: [
      {
        heading: "Scanning on an iPhone",
        steps: [
          "Open the Notes app and start a new note, or open the Files app.",
          "In Notes, tap the camera button and choose Scan Documents. In Files, tap the menu button and choose Scan Documents.",
          "Hold the phone over the page. It captures the page on its own when it sees the edges.",
          "Add more pages if there are any, then tap Save.",
        ],
      },
      {
        heading: "Scanning on Android",
        steps: [
          "Open the Google Drive app.",
          "Tap the add button, then Scan.",
          "Hold the phone over the page and capture it.",
          "Adjust the crop if you need to, add more pages, then save it as a PDF.",
        ],
        paragraphs: ["Menu names move a little between phone models and app versions, so look for the word Scan."],
      },
      {
        heading: "Four things that make a scan readable",
        bullets: [
          "A flat page on a darker surface, so the edges are easy to find.",
          "Even light from above or the side. Your own shadow is the usual culprit.",
          "The phone held level with the page, not at an angle.",
          "A look at the result before you put the paper away. Zoom in on the smallest text.",
        ],
        image: {
          src: "/blog/good-scan.png",
          alt: "Four tips for a readable scan: flat page, even light, phone held level, and checking the small text",
          width: 1200,
          height: 630,
        },
      },
      {
        heading: "Name it and file it straight away",
        paragraphs: [
          "A scan called Scan 14 is as lost as the paper was. Name it with what it is, who it is from and the date, for example: Electricity bill, Northgate Energy, March 2027. Then put it in a folder named for what it is about, such as Bills or Insurance.",
          "Scan several pages of one document as a single PDF. Ten separate images of a ten-page contract are hard to read and easy to lose.",
        ],
      },
      {
        heading: "Should you keep the paper?",
        paragraphs: [
          "Keep the originals of anything issued once and hard to replace: identity documents, certificates, signed contracts, property and vehicle papers. For everyday bills and receipts a scan is usually enough, but the rules on how long to keep tax and business records differ between countries, so check yours before you shred.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault on your phone, choose Open scanner. It finds the page edges, lets you adjust the crop, and joins several pages into one PDF. You can scan up to 15 documents in one go.",
        "Then choose Organize with AI: NeuVault reads the text, writes a title, summary and tags, files the scan in a group, and sets reminders for any dates it finds. That part runs online and uses credits. Or save the scan to your Inbox, which is free, and organize it later.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "Is a phone scan as good as a flatbed scanner?",
        answer:
          "For reading, sharing and filing, yes. A flatbed scanner is still better for photographs and for anything you need to reproduce at exact size.",
      },
      {
        question: "Is a scanned copy legally valid?",
        answer:
          "It depends on the document and the country. Many organizations accept scans for everyday paperwork, and some things still need the original. Ask whoever is asking for it.",
      },
      {
        question: "Should I save scans as PDF or as images?",
        answer:
          "PDF. One file holds every page in order, and it opens the same way on any device.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "car-insurance-renewal-checklist"],
  },
  {
    slug: "track-business-renewals-spreadsheet-or-app",
    title: "Tracking business renewals: spreadsheet or app?",
    metaTitle: "Track Business Renewals: Spreadsheet or App?",
    metaDescription:
      "Licenses, permits, insurance and contracts renew on different dates. When a spreadsheet is enough to track them, when it stops working, and what to use.",
    topic: "Business records",
    keyword: "expiration reminder software",
    datePublished: "2026-11-30",
    cover: cover("track-business-renewals-spreadsheet-or-app", "A spreadsheet of renewal dates beside a list of reminders"),
    answer:
      "A spreadsheet is enough while one person looks after fewer than about twenty renewals and opens it every month. Move to an app that sends reminders when more than one person is involved, when the list grows, or after the first renewal you miss.",
    intro:
      "A small business collects dated documents faster than it expects: a license here, a permit there, an insurance certificate a customer asked for. Each has its own date, and missing one can mean a fine, a lapsed policy or a contract that renews for another year on terms you meant to change.",
    sections: [
      {
        heading: "What a small business usually has to track",
        bullets: [
          "Business licenses and trade permits.",
          "Insurance policies and certificates of insurance.",
          "Leases, supplier contracts and customer contracts with a notice period.",
          "Staff certifications and training that expires.",
          "Vehicle registration, inspection and insurance.",
          "Domain names, software subscriptions and tax filing dates.",
        ],
      },
      {
        heading: "If you use a spreadsheet, use these columns",
        table: {
          head: ["Column", "Why it is there"],
          rows: [
            ["Document", "What it is, in words anyone in the office would use"],
            ["Owner", "The one person who will act on it"],
            ["Issuer and reference number", "So you can renew without finding the paper first"],
            ["Expiry or renewal date", "The date printed on the document"],
            ["Notice period", "For contracts: how early you must say you are leaving"],
            ["Start by", "The date to begin, allowing for how long the renewal takes"],
            ["Where the file is", "A link or folder name"],
            ["Status", "Renewed, in progress, or not started"],
          ],
        },
        paragraphs: ["Sort by the Start by column, not by the expiry date. That is the date that tells you what to do this month."],
      },
      {
        heading: "Where a spreadsheet stops working",
        bullets: [
          "It does not remind anyone. It only works if somebody opens it.",
          "It belongs to one person. When they are away, the dates are too.",
          "The dates are typed by hand, and one wrong digit goes unnoticed until it matters.",
          "The link to the file breaks the first time a folder is moved.",
        ],
      },
      {
        heading: "What to look for in an app",
        steps: [
          "It reads the date from the document, so nobody types it.",
          "It reminds you before the date, without being opened.",
          "The reminder opens the document.",
          "It handles renewals that come round every year.",
          "You can get your documents and dates back out of it.",
        ],
      },
      {
        heading: "The notice period is the date that catches people",
        paragraphs: [
          "Many contracts renew automatically unless you give notice, often 30 to 90 days before the end date. The date to remember is the last day you can give notice, not the day the contract ends. Read the renewal clause once and record that date.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault suits one person or a small office keeping its own records. Drag the documents in, or choose a folder for it to watch, and organize them with AI: it finds renewal, expiry and payment dates and sets the reminders for you. Add any reminder to your Planner and it becomes a task with the document attached.",
        "It is a personal workspace on your own devices, not a shared compliance system with staff assignments. For a deployment on your organization's own storage, see [NeuVault for organizations](/business).",
      ],
      link: { href: "/use-cases/run-a-business", label: "Keep business licenses, permits and contracts current" },
    },
    faqs: [
      {
        question: "What is expiration reminder software?",
        answer:
          "Software that keeps a list of documents with their expiry or renewal dates and tells you before each one. Some products are built for teams and audits; others, like NeuVault, are for one person's or a small office's own records.",
      },
      {
        question: "How much notice should I give myself before a contract renews?",
        answer:
          "Set the reminder a few weeks before the contract's notice deadline, not before its end date. If the notice period is 60 days, a reminder 90 days before the end leaves you a month to decide.",
      },
      {
        question: "Can I keep using my spreadsheet as well?",
        answer:
          "Yes. Many offices keep the spreadsheet as the overview and use reminders for the alerts. Just make sure one of the two is treated as the source of the dates.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "car-insurance-renewal-checklist"],
  },
];

blogPosts.push(...blogBatch2, ...blogBatch3, ...blogBatch4, ...blogBatch5, ...blogBatch6, ...blogBatch7, ...blogBatch8, ...blogBatch9, ...blogBatch10);

/** Newest first; posts from the same day keep the order they were written in. */
export const sortedBlogPosts = [...blogPosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

/** Posts per page of the blog index. */
export const BLOG_PAGE_SIZE = 8;
export const blogPageCount = Math.max(1, Math.ceil(blogPosts.length / BLOG_PAGE_SIZE));
export const blogPagePath = (page: number) => (page <= 1 ? "/blog" : `/blog/page/${page}`);

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

/** The words a visitor actually reads in a post. */
export function wordCount(post: BlogPost) {
  const text = [
    post.answer,
    post.intro,
    ...post.sections.flatMap((section) => [section.heading, ...(section.paragraphs ?? []), ...(section.bullets ?? []), ...(section.steps ?? []), ...(section.table?.rows.flat() ?? [])]),
    ...post.inNeuVault.paragraphs,
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  return text.split(/\s+/).length;
}

/** Reading time at about 220 words a minute. */
export function readingMinutes(post: BlogPost) {
  return Math.max(2, Math.round(wordCount(post) / 220));
}
