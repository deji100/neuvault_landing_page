import type { BlogImage, BlogPost } from "./blog";

/** Posts 26 to 35: scanning and paperwork, plus three more dated documents. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogBatch4: BlogPost[] = [
  {
    slug: "go-paperless-at-home",
    title: "How to go paperless at home in a weekend",
    metaTitle: "How to Go Paperless at Home in a Weekend",
    metaDescription:
      "Sort the pile into keep, scan and shred on Saturday. Scan, file and back up on Sunday. A two-day plan to go paperless at home and stay that way.",
    topic: "Paperwork",
    keyword: "go paperless at home",
    datePublished: "2026-11-30",
    cover: cover("go-paperless-at-home", "A stack of paper turning into organized files on a phone"),
    answer:
      "Spend Saturday sorting every piece of paper into three piles: keep the original, scan, and shred. Spend Sunday scanning, filing and backing up. Then stop new paper at the source by switching bills and statements to email.",
    intro:
      "Going paperless sounds like a project that takes months. It does not. Most homes have a few hundred pages that matter, and a phone scans a page in seconds. What takes time is deciding, so do the deciding first.",
    sections: [
      {
        heading: "Saturday: sort",
        steps: [
          "Collect all the paper in one place: drawers, bags, the car, the pile by the door.",
          "Make three piles: keep the original, scan then shred, and shred now.",
          "Keep the originals of certificates, property papers, wills and anything with an original signature or seal.",
          "Put anything with a date that is coming up on top, so it is scanned first.",
        ],
        paragraphs: ["Do not read everything. Glance, decide, and move on. If you are unsure, it goes in the scan pile."],
      },
      {
        heading: "Sunday: scan, file, back up",
        steps: [
          "Scan with your phone, one document per file, all its pages together.",
          "Name each file with what it is, who it is from and the date, or let an app name it.",
          "Put files in a handful of folders: Identity, Money, Home, Health, Work, Vehicles.",
          "Make a backup copy somewhere other than your phone.",
          "Shred what you no longer need, once you have checked the scans are readable.",
        ],
        image: {
          src: "/blog/good-scan.png",
          alt: "Four tips for a readable scan: flat page, even light, phone held level, and checking the small text",
          width: 1200,
          height: 630,
        },
      },
      {
        heading: "Stop the paper at the source",
        bullets: [
          "Switch bank, utility and insurance statements to email or online.",
          "Ask for emailed receipts where they are offered.",
          "Unsubscribe from catalogs and mailings you do not read.",
          "Keep one tray for new paper, and empty it once a week.",
        ],
      },
      {
        heading: "What going paperless does not mean",
        paragraphs: [
          "It does not mean throwing away originals you may need. Rules on which records must be kept on paper, and for how long, differ between countries, especially for tax and property. When in doubt, keep the original and scan it as well.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan the pile in NeuVault on your phone, up to 15 documents in one go, and organize them with AI. It reads each scan, writes a title and summary, and files it in a group, so you skip the naming and sorting.",
        "It also finds the dates in policies, bills and contracts and sets reminders for them. Finish with an encrypted backup saved somewhere other than your phone. If you would rather not spend credits on everything, save scans to your Inbox for free and organize the important ones.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "How long does it take to go paperless?",
        answer:
          "A weekend for most homes. Sorting takes longer than scanning, so decide quickly and scan anything you are unsure about.",
      },
      {
        question: "Is it safe to shred after scanning?",
        answer:
          "For everyday bills and statements, usually yes, once you have checked the scan and made a backup. Keep originals of certificates, deeds, wills and signed contracts.",
      },
      {
        question: "Do I need a scanner?",
        answer:
          "No. A phone camera with a scanning app produces clean, readable PDFs for nearly all household paperwork.",
      },
    ],
    related: ["which-paper-documents-to-keep", "how-to-scan-documents-with-your-phone"],
  },
  {
    slug: "how-to-name-scanned-files",
    title: "How to name scanned files so you can find them",
    metaTitle: "How to Name Scanned Files So You Can Find Them",
    metaDescription:
      "Name every scan the same way: date, what it is, and who it is from. A simple file naming pattern that sorts itself and makes searching work.",
    topic: "Paperwork",
    keyword: "how to name scanned documents",
    datePublished: "2026-11-30",
    cover: cover("how-to-name-scanned-files", "A file name built from three parts: date, document type and sender"),
    answer:
      "Use one pattern for every file: the date as year-month-day, then what the document is, then who it is from. For example: 2027-03-14 Electricity bill Northgate Energy. Files named this way sort by date on their own and can be found by any of the three parts.",
    intro:
      "A scanner app names files Scan 0047. Six months later that name tells you nothing, and you open twenty files to find one. A good name takes five seconds to type and saves the search every time after.",
    sections: [
      {
        heading: "The pattern",
        table: {
          head: ["Part", "Example", "Why"],
          rows: [
            ["Date, as year-month-day", "2027-03-14", "Files sort in date order automatically"],
            ["What it is", "Electricity bill", "The word you will search for"],
            ["Who it is from", "Northgate Energy", "Tells similar documents apart"],
            ["Optional: who it is for", "Sam", "Useful in a family"],
          ],
        },
        paragraphs: ["Put together: 2027-03-14 Electricity bill Northgate Energy.pdf"],
      },
      {
        heading: "Which date to use",
        paragraphs: [
          "Use the date on the document, not the day you scanned it. For a policy or contract, use the start date. For a receipt, the purchase date. If a document has no date, use the month you received it.",
        ],
      },
      {
        heading: "Rules that keep it consistent",
        bullets: [
          "Always the same order. Consistency matters more than the pattern you pick.",
          "Year first, with four digits. 03-14-27 and 14-03-27 sort badly and mean different things in different countries.",
          "Plain words. Electricity bill, not Util_Elec_Q1.",
          "No slashes, colons or question marks. Some computers reject them in file names.",
          "One document per file, with all its pages.",
        ],
      },
      {
        heading: "Before and after",
        table: {
          head: ["Before", "After"],
          rows: [
            ["Scan 0047.pdf", "2027-03-14 Electricity bill Northgate Energy.pdf"],
            ["IMG_2231.jpg", "2026-11-02 Receipt Harlow Hardware drill.pdf"],
            ["Document (3).pdf", "2027-02-03 Car insurance policy Harbourline.pdf"],
            ["passport.pdf", "2022-09-15 Passport Sam expires 2032-09-15.pdf"],
          ],
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault you can skip naming. When you organize a scan with AI, it reads the document and writes a clear title, a summary and tags, then files it in a group. Search matches all of those, so the bill is found by the word electricity, the company or the month.",
        "You can edit any title it writes. Organizing with AI runs online and uses credits.",
      ],
      link: { href: "/document-organization", label: "Document organization app" },
    },
    faqs: [
      {
        question: "Why put the year first in a file name?",
        answer:
          "Because computers sort names from left to right. Year-month-day puts files in true date order; day-first or month-first formats do not.",
      },
      {
        question: "Should I rename old files too?",
        answer:
          "Only the ones you look for. Start the pattern today, and rename an old file when you next open it.",
      },
      {
        question: "Can I use spaces in file names?",
        answer:
          "Yes, on modern computers and phones. Avoid slashes, colons and question marks, which some systems do not allow.",
      },
    ],
    related: ["folder-structure-for-personal-documents", "how-to-scan-documents-with-your-phone"],
  },
  {
    slug: "back-up-scanned-documents",
    title: "How to back up scanned documents safely",
    metaTitle: "How to Back Up Scanned Documents Safely",
    metaDescription:
      "Keep three copies of your scans, on two kinds of storage, with one away from home. And encrypt them: they are your most sensitive files.",
    topic: "Paperwork",
    keyword: "back up scanned documents",
    datePublished: "2026-11-30",
    cover: cover("back-up-scanned-documents", "Three copies of a document: on a phone, on a drive and in the cloud"),
    answer:
      "Follow the 3-2-1 rule: three copies of your scans, on two different kinds of storage, with one copy kept away from home. Encrypt the copies, because scans of your ID, bank and medical papers are exactly what a thief wants.",
    intro:
      "Scanning your paperwork moves the risk. Paper can burn; a phone can be lost, stolen or dropped in a lake. Once the paper is shredded, the scan is the only copy, so it needs a backup that does not live on the same device.",
    sections: [
      {
        heading: "The 3-2-1 rule",
        table: {
          head: ["Rule", "What it means", "Example"],
          rows: [
            ["3 copies", "The one you use, plus two backups", "Phone, external drive, cloud storage"],
            ["2 kinds of storage", "Not all on the same type of device", "A drive and a cloud service"],
            ["1 away from home", "Survives a fire, flood or burglary", "Cloud storage, or a drive at a relative's home"],
          ],
        },
      },
      {
        heading: "Sync is not a backup",
        paragraphs: [
          "A synced folder copies your changes everywhere, including mistakes. Delete a file on your phone and it disappears from the cloud too. A backup is a separate copy made at a point in time, which a later mistake cannot reach.",
        ],
      },
      {
        heading: "Encrypt what you back up",
        paragraphs: [
          "Encryption scrambles a file so it can only be read with a key or password. Use it for any backup that leaves your home. Then protect the key: write it down and keep it somewhere safe and separate, because without it the backup cannot be opened by anyone, including you.",
        ],
      },
      {
        heading: "Make it a routine",
        steps: [
          "Back up after any big scanning session.",
          "Otherwise, back up on a fixed day each month.",
          "Once or twice a year, open a backup and check a few files really are there.",
          "Replace external drives every few years; they wear out.",
        ],
        paragraphs: ["A backup you have never tested is a hope, not a backup."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault makes an encrypted backup file of your vault that you save wherever you choose: a cloud drive folder, an external drive, or both. Recordings and videos go into a second file beside it, so keep the two together.",
        "The backup opens only with your Recovery Key. NeuVault cannot recover that key for you, so store it somewhere safe. You can turn on a reminder to update your backup, and restore it on any of your devices.",
      ],
      link: { href: "/secure-document-backup", label: "Encrypted document backup" },
    },
    faqs: [
      {
        question: "Is cloud storage enough as a backup?",
        answer:
          "It is one good copy, especially for the away-from-home rule. It is not enough alone, because synced deletions and account problems affect it. Keep a second backup.",
      },
      {
        question: "How often should I back up scanned documents?",
        answer:
          "After any large batch, and otherwise monthly. The right interval is however much work you could bear to redo.",
      },
      {
        question: "What happens if I lose the encryption key?",
        answer:
          "The backup cannot be opened. That is the point of encryption, so keep the key written down in a safe place, separate from the backup.",
      },
    ],
    related: ["go-paperless-at-home", "which-paper-documents-to-keep"],
  },
  {
    slug: "scan-multiple-pages-into-one-pdf",
    title: "How to scan a multi-page document into one PDF",
    metaTitle: "How to Scan Multiple Pages Into One PDF",
    metaDescription:
      "Keep scanning in the same session and your phone saves every page as one PDF. How to do it on iPhone and Android, and how to join pages scanned apart.",
    topic: "Paperwork",
    keyword: "scan multiple pages into one pdf",
    datePublished: "2026-11-30",
    cover: cover("scan-multiple-pages-into-one-pdf", "Several scanned pages joining into a single PDF file"),
    answer:
      "Scan all the pages in one session instead of saving after each page. On an iPhone, keep capturing in Scan Documents and tap Save at the end. On Android, use the add-page button in Google Drive's scanner. Both save one PDF with every page in order.",
    intro:
      "A ten-page contract saved as ten photos is ten chances to lose a page. A single PDF keeps the pages together and in order, and it is what a bank, landlord or tax office expects to receive.",
    sections: [
      {
        heading: "On an iPhone",
        steps: [
          "Open Notes or Files and choose Scan Documents.",
          "Capture the first page. The scanner stays open.",
          "Capture each following page in order.",
          "Tap Save when you have them all. They are stored as one document.",
        ],
      },
      {
        heading: "On Android",
        steps: [
          "Open Google Drive, tap the add button, then Scan.",
          "Capture the first page.",
          "Tap the add-page button and capture the next one. Repeat for every page.",
          "Save. The result is one PDF.",
        ],
        paragraphs: ["Button names shift between app versions. Look for a plus sign or Add page inside the scanner."],
      },
      {
        heading: "If the pages are already separate files",
        bullets: [
          "On an iPhone or iPad: select the images in the Files app, open the menu and choose Create PDF.",
          "On a Mac: open the first PDF in Preview, show the thumbnails, and drag the other pages into the sidebar.",
          "On Windows: select the images, choose Print, and pick Microsoft Print to PDF as the printer.",
        ],
      },
      {
        heading: "Get the order and the sides right",
        bullets: [
          "Scan in reading order, front then back for double-sided pages.",
          "Check the page count against the paper before you put it away.",
          "Reorder or delete pages in the scanner before saving, not after.",
          "Rescan any page where the small print is blurred.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault's phone scanner does this for you: scan every page of a document and they are joined into one PDF. Tap Scan another document to start the next one, up to 15 documents in a session.",
        "Then organize them with AI, and each document gets a title, a summary and tags, and is filed in a group. Organizing runs online and uses credits; saving to your Inbox is free.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "Why does my phone save each page as a separate file?",
        answer:
          "Because the scan was saved after each page. Stay in the scanner and keep capturing until the last page, then save once.",
      },
      {
        question: "How many pages can one PDF hold?",
        answer:
          "Hundreds. Very long scans make large files, so for a thick document check that the app or email you are sending it through accepts the size.",
      },
      {
        question: "Can I add a page to a PDF I already saved?",
        answer:
          "Yes. On a Mac, drag the new page into Preview's sidebar. On a phone, many scanner apps let you reopen a scan and add pages.",
      },
    ],
    related: ["how-to-scan-documents-with-your-phone", "how-to-name-scanned-files"],
  },
  {
    slug: "folder-structure-for-personal-documents",
    title: "A folder structure for personal documents that lasts",
    metaTitle: "A Folder Structure for Personal Documents",
    metaDescription:
      "Use seven or eight top folders named for areas of life, no more than two levels deep, plus an Inbox. A personal document structure you will keep using.",
    topic: "Paperwork",
    keyword: "folder structure for personal documents",
    datePublished: "2026-11-30",
    cover: cover("folder-structure-for-personal-documents", "A simple tree of folders for identity, money, home, health and work"),
    answer:
      "Use seven or eight top-level folders named for areas of your life, go no more than two levels deep, and add one Inbox folder for anything not yet filed. A structure this simple survives because you never have to think about where something goes.",
    intro:
      "Folder systems fail when they are clever. A deep tree with a special place for everything works for a week, then a document arrives that fits two places or none, and the Downloads folder takes over again.",
    sections: [
      {
        heading: "The top level",
        table: {
          head: ["Folder", "What goes in it"],
          rows: [
            ["Inbox", "Anything new, until you file it"],
            ["Identity", "Passports, IDs, licenses, certificates"],
            ["Money", "Bank, tax, pay, pensions, loans"],
            ["Home", "Lease or mortgage, utilities, insurance, appliances"],
            ["Health", "Records, insurance, prescriptions, bills"],
            ["Work and school", "Contracts, pay records, qualifications, coursework"],
            ["Vehicles", "Registration, insurance, inspection, repairs"],
            ["Family", "One subfolder per person for their own papers"],
          ],
        },
      },
      {
        heading: "The second level, and no further",
        paragraphs: [
          "Inside a folder, split only when there are too many files to scan by eye. Money becomes Bank, Tax and Pay. Tax becomes one folder per year. Stop there. A third level is where files go to be forgotten.",
        ],
      },
      {
        heading: "Three rules that keep it alive",
        bullets: [
          "Everything new goes to the Inbox first. Filing is a separate, weekly job.",
          "File by what the document is about, not where it came from. An insurance letter goes in Home, not in Email attachments.",
          "When something fits two folders, pick the one you would look in first, and move on.",
        ],
      },
      {
        heading: "Names do half the work",
        paragraphs: [
          "A good file name means you rarely need to browse at all. Date first, then what it is, then who it is from: 2027-03-14 Electricity bill Northgate Energy. With names like that, a search finds the file whichever folder it is in.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault builds the structure for you. When you organize a document with AI, it places it in a group and a subgroup, such as Insurance and Vehicle Insurance Record, and anything you save without AI waits in your Inbox.",
        "You can rename groups and move documents whenever you like, and search matches titles, summaries, tags and group names. Files stay on your device.",
      ],
      link: { href: "/document-organization", label: "Document organization app" },
    },
    faqs: [
      {
        question: "How many folders should I have?",
        answer:
          "Seven or eight at the top is enough for most people. More than ten and you start hesitating over where things go.",
      },
      {
        question: "Should I organize documents by year or by topic?",
        answer:
          "By topic first, then by year inside the topics where it helps, such as tax and bank statements.",
      },
      {
        question: "What do I do with documents that fit two folders?",
        answer:
          "Put it where you would look first. A good file name and search will find it either way.",
      },
    ],
    related: ["how-to-name-scanned-files", "go-paperless-at-home"],
  },
  {
    slug: "what-is-ocr",
    title: "What is OCR, and why does it matter for scans?",
    metaTitle: "What Is OCR, and Why Does It Matter for Scans?",
    metaDescription:
      "OCR turns a picture of text into real text a computer can search and copy. What it does, where it goes wrong, and how to get better results from scans.",
    topic: "Paperwork",
    keyword: "what is ocr",
    datePublished: "2026-11-30",
    cover: cover("what-is-ocr", "A scanned page with its printed words being recognized as text"),
    answer:
      "OCR stands for optical character recognition. It reads the letters in a picture of a page and turns them into real text. Without it a scan is only an image; with it, the words can be searched, copied and understood by software.",
    intro:
      "When you scan a letter, your phone saves a photograph. To a computer, that photograph contains no words at all, only light and dark dots. OCR is the step that looks at the dots and works out which letters they are.",
    sections: [
      {
        heading: "What OCR makes possible",
        bullets: [
          "Search: find a document by a word that appears in it.",
          "Copy and paste: lift a reference number or an address out of a scan.",
          "Reading aloud, for people who use a screen reader.",
          "Understanding: software can spot a date, a total or a name once the text exists.",
        ],
      },
      {
        heading: "How well it works",
        table: {
          head: ["Works well on", "Struggles with"],
          rows: [
            ["Clear printed text", "Handwriting"],
            ["Flat, well-lit pages", "Creases, shadows and glare"],
            ["Standard fonts and layouts", "Tables, stamps and decorative fonts"],
            ["High-contrast print", "Faded receipts and faint photocopies"],
          ],
        },
        paragraphs: ["OCR is good, not perfect. A 0 can become an O, and a 1 can become an l. For anything that matters, such as an account number or a date, check it against the page."],
      },
      {
        heading: "How to get better results",
        steps: [
          "Lay the page flat and light it evenly.",
          "Fill the frame with the page, and hold the phone level.",
          "Scan in color or grayscale rather than a harsh black and white.",
          "Rescan if the small print looks soft when you zoom in.",
        ],
        image: {
          src: "/blog/good-scan.png",
          alt: "Four tips for a readable scan: flat page, even light, phone held level, and checking the small text",
          width: 1200,
          height: 630,
        },
      },
      {
        heading: "Where it happens",
        paragraphs: [
          "Some apps run OCR on your device and some send the image to a server. On-device is more private and can be less accurate; server-based can be more accurate and means the image leaves your device for processing. Check which your app does before scanning anything sensitive.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, text recognition runs online when you choose Organize with AI, and it uses credits. NeuVault uses the text to write the document's title, summary and tags, to file it in a group, and to find dates such as an expiry or due date.",
        "You then find the document by its title, summary and tags. Saving a scan to your Inbox without AI is free and keeps it on your device until you decide to organize it.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "What does OCR stand for?",
        answer:
          "Optical character recognition: software that recognizes printed or written characters in an image and converts them to text.",
      },
      {
        question: "Can OCR read handwriting?",
        answer:
          "Sometimes. Neat handwriting is often readable, but accuracy is much lower than for printed text, so check the result.",
      },
      {
        question: "Is a scanned PDF searchable?",
        answer:
          "Only if OCR has been run on it. A plain scan is an image inside a PDF; a searchable PDF has a text layer added by OCR.",
      },
    ],
    related: ["how-to-scan-documents-with-your-phone", "scan-multiple-pages-into-one-pdf"],
  },
  {
    slug: "organize-medical-records-at-home",
    title: "How to organize medical records at home",
    metaTitle: "How to Organize Medical Records at Home",
    metaDescription:
      "Keep one set of records per person: a one-page summary, test results, vaccinations, prescriptions and insurance papers, newest first. How to set it up.",
    topic: "Paperwork",
    keyword: "organize medical records",
    datePublished: "2026-11-30",
    cover: cover("organize-medical-records-at-home", "A health folder with a summary page, test results and a vaccination record"),
    answer:
      "Keep one set per person, with a one-page summary on top: conditions, medications, allergies and emergency contacts. Behind it, keep test results, vaccination records, prescriptions and insurance papers, each sorted with the newest first.",
    intro:
      "Medical paperwork arrives from many places, on many days, and is needed at moments when you cannot go looking for it: a new doctor, an emergency room, a school form. A small, steady system means the answer is always the same: it is in the health folder.",
    sections: [
      {
        heading: "The one-page summary",
        bullets: [
          "Full name, date of birth and blood type if known.",
          "Current conditions and past surgeries, with years.",
          "Medications and doses.",
          "Allergies and reactions.",
          "Doctors' names and phone numbers.",
          "Emergency contacts and insurance details.",
        ],
        paragraphs: ["Update it after any change. This is the page you hand over at a new clinic, and the one a family member needs if you cannot speak for yourself."],
      },
      {
        heading: "What to keep behind it",
        table: {
          head: ["Section", "Keep"],
          rows: [
            ["Tests and results", "Blood work, scans, reports, newest first"],
            ["Vaccinations", "The record card and any certificates"],
            ["Prescriptions", "Current ones, and a note of what was stopped and why"],
            ["Visits and letters", "Discharge summaries, referral letters, treatment plans"],
            ["Insurance and bills", "Policy, claim forms, statements, receipts"],
            ["Devices and aids", "Glasses prescriptions, hearing aid and equipment papers"],
          ],
        },
      },
      {
        heading: "How long to keep it",
        paragraphs: [
          "Keep vaccination records, diagnoses, surgery reports and anything about a long-term condition for life. Routine results can go after a few years. Keep medical bills for as long as your insurer or tax authority might ask about them, which depends on where you live.",
        ],
      },
      {
        heading: "Privacy and sharing",
        bullets: [
          "Store health records somewhere locked, on paper or on a device.",
          "Tell one trusted person where they are.",
          "You can usually ask a clinic for copies of your own records. How to ask, and what it costs, depends on local rules.",
          "For a child or a parent, keep their set separate from yours.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan results, letters and vaccination records into NeuVault and organize them with AI. Each one gets a title, a summary and tags and is filed in a group, and dates such as a follow-up appointment get a reminder.",
        "Files stay on your device, and you can lock the app with a PIN or biometrics. When you organize a document with AI, it is sent online for processing, so save anything you would rather keep entirely on your device to the Inbox without AI.",
      ],
      link: { href: "/digital-personal-document-vault", label: "A digital vault for important documents" },
    },
    faqs: [
      {
        question: "Which medical records should I keep forever?",
        answer:
          "Vaccination records, major diagnoses, surgery and hospital reports, and anything about a long-term condition or an allergy.",
      },
      {
        question: "Should each family member have a separate set?",
        answer:
          "Yes. Records are asked for one person at a time, and separate sets avoid handing over someone else's information by mistake.",
      },
      {
        question: "Can I get copies of my records from my doctor?",
        answer:
          "In most places you have a right to your own records. Ask the clinic how; some charge a fee or need the request in writing.",
      },
    ],
    related: ["which-paper-documents-to-keep", "folder-structure-for-personal-documents"],
  },
  {
    slug: "residence-permit-renewal-reminder",
    title: "Residence permit renewal: how to never miss the date",
    metaTitle: "Residence Permit Renewal: Never Miss the Date",
    metaDescription:
      "Apply as soon as the renewal window opens, not near the expiry date. What to record, what to gather, and what an expired residence permit can cost you.",
    topic: "Expiry dates",
    keyword: "residence permit renewal reminder",
    datePublished: "2026-11-30",
    cover: cover("residence-permit-renewal-reminder", "A residence permit card with its renewal window marked before the expiry date"),
    answer:
      "Find out when your renewal window opens and apply in its first week. A residence permit is one of the few documents where being late can cost you the right to work, to travel and to stay, so the date to remember is the opening date, not the expiry date.",
    intro:
      "Most expired documents are an inconvenience. An expired residence permit can be a legal problem, and it reaches into everything connected to it: your job, your lease, your bank, your family's status. The good news is that the rules are published, and the date is printed on the card.",
    sections: [
      {
        heading: "The three dates to write down",
        table: {
          head: ["Date", "What it is"],
          rows: [
            ["Expiry date", "Printed on the permit"],
            ["Renewal window opens", "The earliest day the immigration office accepts an application"],
            ["Passport expiry", "Many permits cannot outlast the passport they are tied to"],
          ],
        },
        paragraphs: ["The window is set by the immigration authority, often some months before expiry. Its website states the exact number."],
      },
      {
        heading: "Why early matters more here",
        bullets: [
          "Processing takes weeks or months, and offices have backlogs.",
          "In many countries, applying on time lets you stay and work while you wait. Applying late may not.",
          "Appointments for fingerprints or interviews can be scarce.",
          "A request for one more document can add weeks.",
        ],
      },
      {
        heading: "What you will usually be asked for",
        steps: [
          "Your current permit and passport.",
          "Proof you still meet the conditions: employment, studies, family ties or income.",
          "Proof of address and, often, health insurance.",
          "Recent photos and the fee.",
          "Whatever was requested last time. Keep that list.",
        ],
      },
      {
        heading: "If it has already expired",
        paragraphs: [
          "Contact the immigration office or a qualified adviser straight away. The consequences and the remedies differ greatly between countries, and acting within days is usually treated very differently from acting within months. Do not travel abroad until you know where you stand.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your permit and passport and organize them with AI. NeuVault finds both expiry dates and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "That is far too late for a permit, so set your own reminder on it for the day the renewal window opens. Keep the supporting documents from your last application on the same Vault Map, ready for the next one.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "How early can I renew a residence permit?",
        answer:
          "It depends on the country. Immigration authorities publish a window, often a few months before expiry. Apply as soon as it opens.",
      },
      {
        question: "Can I work while my renewal is being processed?",
        answer:
          "Often yes if you applied before the permit expired, but not everywhere. Ask for written confirmation of your status while you wait.",
      },
      {
        question: "Does a new passport affect my residence permit?",
        answer:
          "It can. Some permits are linked to a passport number and must be updated or transferred. Tell the immigration office when you renew your passport.",
      },
    ],
    related: ["track-visa-expiry-dates-for-your-family", "six-month-passport-rule"],
  },
  {
    slug: "international-driving-permit-validity",
    title: "International driving permit: how long it lasts",
    metaTitle: "International Driving Permit: How Long It Lasts",
    metaDescription:
      "An international driving permit usually lasts one year, some up to three, and only works alongside your own valid license. Get it before you travel.",
    topic: "Expiry dates",
    keyword: "international driving permit validity",
    datePublished: "2026-11-30",
    cover: cover("international-driving-permit-validity", "An international driving permit beside a driver's license with a one-year validity"),
    answer:
      "Most international driving permits are valid for one year from the date of issue. One type can last up to three years. Either way it stops being valid when your own license does, and it only works when you carry the two together.",
    intro:
      "An international driving permit is easy to misunderstand. It is not a license. It is an official translation of the license you already hold, in a format police and rental desks abroad can read. That is why its dates depend on your real license.",
    sections: [
      {
        heading: "How long it is valid",
        table: {
          head: ["Type of permit", "Usual validity"],
          rows: [
            ["Issued under the 1949 convention", "One year"],
            ["Issued under the 1968 convention", "Up to three years, or until your license expires if sooner"],
          ],
        },
        paragraphs: ["Which type you need depends on the country you are visiting. The organization that issues permits in your country will tell you which one applies."],
      },
      {
        heading: "Two dates to check before a trip",
        bullets: [
          "The permit's own expiry date.",
          "Your driver's license expiry date. If the license runs out, the permit is useless, even if its own date is later.",
        ],
      },
      {
        heading: "Get it before you leave",
        paragraphs: [
          "A permit is issued in the country that issued your license, usually by a motoring organization or a government office, and normally you cannot get one once you are abroad. It is often quick, but do not leave it to the airport. Bring your license, a passport photo and the fee.",
        ],
      },
      {
        heading: "Do you need one at all?",
        steps: [
          "Check the driving rules for your destination on its government or embassy website.",
          "Ask the car rental company. Some require a permit even where the law does not.",
          "If you will live there, check how long you may drive on a foreign license before you must exchange it.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your license and your permit and organize them with AI. NeuVault finds both expiry dates and lists them side by side in Reminders.",
        "Set your own reminder on the permit for a month before your next trip, so there is time to get a new one. Keeping both scans with your travel bookings means everything for the trip opens together.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "Can I drive abroad with only an international driving permit?",
        answer:
          "No. It is valid only together with your own driver's license. Carry both.",
      },
      {
        question: "Can I renew an international driving permit?",
        answer:
          "You apply for a new one each time; it is not extended. It is issued in the country that issued your license.",
      },
      {
        question: "Do I need one for every country?",
        answer:
          "No. Many countries accept certain foreign licenses without one. Check your destination's rules and your rental company's terms.",
      },
    ],
    related: ["what-happens-if-drivers-license-expires", "six-month-passport-rule"],
  },
  {
    slug: "travel-insurance-expiry-what-to-check",
    title: "Travel insurance: when it ends and what to check",
    metaTitle: "Travel Insurance: When It Ends, What to Check",
    metaDescription:
      "Check three dates on travel insurance: when coverage starts, when it ends, and the longest single trip an annual policy allows. And buy it when you book.",
    topic: "Renewals",
    keyword: "travel insurance expiry",
    datePublished: "2026-11-30",
    cover: cover("travel-insurance-expiry-what-to-check", "A travel insurance policy with its start date, end date and trip length limit"),
    answer:
      "Check three dates: the day coverage starts, the day it ends, and, on an annual policy, the longest single trip it allows. A trip that runs one day past any of them may not be covered at all.",
    intro:
      "Travel insurance is bought in a hurry and read never. The dates on it matter more than on most policies, because a trip either falls inside them or it does not, and you find out which at the worst possible time.",
    sections: [
      {
        heading: "Single-trip and annual policies",
        table: {
          head: ["", "Single-trip", "Annual, multi-trip"],
          rows: [
            ["Covers", "One trip, between two dates", "Every trip in a 12-month period"],
            ["Ends", "On your return date", "On the policy's anniversary"],
            ["The date people miss", "A delayed or extended return", "The limit on each trip's length"],
            ["Renews", "No, buy again", "Often automatically"],
          ],
        },
      },
      {
        heading: "The trip-length limit",
        paragraphs: [
          "An annual policy usually caps each individual trip, commonly at 30, 45 or 60 days. A three-month stay is not covered by a policy with a 45-day limit, even though the policy itself is valid all year. The limit is in the policy schedule.",
        ],
      },
      {
        heading: "Buy it when you book, not when you fly",
        paragraphs: [
          "Cancellation coverage only helps if the policy exists when something goes wrong. If you fall ill a week before departure and have not bought the insurance yet, there is nothing to claim on. For an annual policy, check that it is already in force on the day you pay for the trip.",
        ],
      },
      {
        heading: "What else to check",
        bullets: [
          "The countries or regions it covers.",
          "Medical conditions you must declare.",
          "Activities that are excluded, such as winter sports or diving.",
          "The deductible on each claim.",
          "The emergency phone number, saved where you can reach it without internet.",
        ],
      },
      {
        heading: "If your trip is extended",
        paragraphs: [
          "Contact the insurer before the original end date. Most can extend a policy that is still running; few will cover you once it has lapsed.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save your policy and organize it with AI. NeuVault finds the end date and reminds you a month, two weeks, two days and a day before, and again on the day, and its summary tells you the main terms without opening the PDF.",
        "For an annual policy, set your own reminder a month before it renews so you can compare prices. Keep the policy on a Vault Map with your bookings, and it is beside your tickets when you need the emergency number.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "When does travel insurance coverage start?",
        answer:
          "Cancellation coverage usually starts when you buy the policy, or on the start date of an annual policy. Medical and baggage coverage start when the trip does.",
      },
      {
        question: "Does annual travel insurance cover long trips?",
        answer:
          "Only up to its per-trip limit, often 30 to 60 days. Longer stays need a policy designed for them.",
      },
      {
        question: "Can I buy travel insurance after I have left?",
        answer:
          "Some insurers sell policies to people already traveling, usually with a waiting period. Most standard policies must be bought before departure.",
      },
    ],
    related: ["six-month-passport-rule", "home-insurance-renewal-checklist"],
  },
];
