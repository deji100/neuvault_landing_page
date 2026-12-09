import type { BlogImage, BlogPost } from "./blog";

/** Posts 86 to 92: the last seven planned posts that do not overlap an existing page. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogBatch10: BlogPost[] = [
  {
    slug: "how-to-check-when-your-passport-expires",
    title: "How to check when your passport expires",
    metaTitle: "How to Check Your Passport Expiry Date",
    metaDescription:
      "The expiry date is on your passport's photo page, labeled Date of expiry. How to read it correctly, and the second date some countries also check.",
    topic: "Expiry dates",
    keyword: "when does my passport expire",
    datePublished: "2026-11-30",
    dateModified: "2026-12-09",
    cover: cover("how-to-check-when-your-passport-expires", "A passport photo page with the date of expiry line highlighted"),
    answer:
      "Open your passport to the page with your photo and find the line labeled Date of expiry, or Expiration date. That is the last day it is valid. While you are there, read the Date of issue too, because some countries check how old the passport is.",
    intro:
      "It sounds too simple to need explaining, yet people misread this date every day. The order of day and month differs between countries, the label is sometimes in two languages, and there is a second date on the page that matters for some trips.",
    sections: [
      {
        heading: "Where to look",
        steps: [
          "Open the passport to the photo page, also called the data page.",
          "Find the label Date of expiry, Expiration date or Expiry.",
          "Read the date beside or below it.",
          "Find Date of issue on the same page and note it as well.",
        ],
        paragraphs: ["If you do not have the passport in front of you, the two lines of letters and numbers at the bottom of the page also contain the expiry date, written as year, month, day with two digits each."],
      },
      {
        heading: "Reading the date correctly",
        table: {
          head: ["As printed", "Means"],
          rows: [
            ["15 SEP 2027", "September 15, 2027: unambiguous"],
            ["15/09/2027", "September 15, 2027, in countries that write the day first"],
            ["09/15/2027", "September 15, 2027, in countries that write the month first"],
            ["05/06/2027", "May 6 or June 5, depending on the issuing country"],
          ],
        },
        paragraphs: ["When the month is in numbers and both parts are 12 or less, go by the convention of the country that issued the passport. Most passports avoid the problem by printing the month in letters."],
      },
      {
        heading: "The second date: when it was issued",
        paragraphs: [
          "Some destinations look at the issue date as well as the expiry date. The Schengen area in Europe, for example, asks that a passport was issued within the last ten years on the day you enter. A passport that was extended or issued with extra months can fail that test while still being unexpired.",
        ],
      },
      {
        heading: "Now do something with the date",
        bullets: [
          "Write it down somewhere you will see it.",
          "Subtract nine to twelve months if you travel. That is when to renew.",
          "Check everyone else's passport in the household, especially children's.",
          "Take a photo of the photo page and keep it safe, in case the passport is lost.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan the photo page with your phone and organize it with AI. NeuVault reads the expiry date and reminds you a month, two weeks, two days and a day before, and again on the day. Check the date it found against the page once, especially if the month is printed in numbers.",
        "Then set your own reminder on the passport for nine to twelve months before it expires. The scan stays on your device, and it is there if you need the passport number.",
        "It works the same way for a driver's license, an ID card or an insurance policy: see [document expiry reminders](/document-expiry-reminder-app).",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "Where is the expiry date on a passport?",
        answer:
          "On the photo page, labeled Date of expiry or Expiration date.",
      },
      {
        question: "Is my passport valid on its expiry date?",
        answer:
          "Generally yes, through that day. For travel it is often unusable months earlier because of destination validity rules.",
      },
      {
        question: "Can I check my passport's expiry date online?",
        answer:
          "Some countries let you see it in an online government account. Otherwise it is only on the passport itself, so keep a copy of the photo page.",
      },
    ],
    related: ["how-early-to-renew-passport", "six-month-passport-rule"],
  },
  {
    slug: "reminder-for-a-document-that-expires-in-years",
    title: "How to set a reminder for a document that expires in years",
    metaTitle: "Set a Reminder for a Date That Is Years Away",
    metaDescription:
      "A reminder ten years away has to survive new phones and new apps. Set it in something tied to an account, keep it with the document, and review yearly.",
    topic: "Expiry dates",
    keyword: "long term reminder app",
    datePublished: "2026-11-30",
    cover: cover("reminder-for-a-document-that-expires-in-years", "An hourglass beside a document with a date ten years away"),
    answer:
      "Put the reminder in something tied to an account, not to one device, keep the document with it, and add a yearly check as a safety net. A reminder set ten years ahead has to survive several phones, and most do not.",
    intro:
      "A passport lasts ten years. A reminder set on the day you receive it has to outlive two or three phones, a change of email address and whatever app you used at the time. This is why so many people are surprised by a date they once knew perfectly well.",
    sections: [
      {
        heading: "Why long reminders get lost",
        bullets: [
          "It was set in an app that no longer exists, or that you stopped using.",
          "It lived on one phone and did not move to the next.",
          "It was in a work calendar you lost access to.",
          "It fired once, years later, with no context, and was dismissed.",
        ],
      },
      {
        heading: "Three layers that survive",
        table: {
          head: ["Layer", "What it protects against"],
          rows: [
            ["A reminder in a personal account that syncs", "Losing or replacing a device"],
            ["The document stored with the reminder", "Forgetting what the reminder was for"],
            ["A yearly review of all your dated documents", "Any single reminder failing"],
          ],
        },
        paragraphs: ["Any one of these can fail. All three failing at once is rare."],
      },
      {
        heading: "Write the reminder for your future self",
        paragraphs: [
          "In ten years you will not remember the details. Put them in the reminder: Renew passport, expires September 15, 2037, renewal takes about eight weeks, start now. A reminder that just says passport will be dismissed.",
        ],
      },
      {
        heading: "The yearly review",
        steps: [
          "Pick a date you will remember, such as your birthday or New Year.",
          "Look through every document with a date on it.",
          "Note anything due in the next eighteen months.",
          "Check the reminders for those still exist.",
        ],
        paragraphs: ["Fifteen minutes a year catches nearly everything a forgotten reminder would have missed."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, a reminder is set on the document itself, for any date, however far off, and can repeat every year. Reminders show on your other signed-in devices, so one set today is there on the phone you buy later.",
        "When you organize a document with AI, it also finds the expiry date and reminds you a month, two weeks, two days and a day before, and again on the day. The documents themselves stay on your device, so keep an encrypted backup and restore it when you change devices.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Can I set a calendar reminder ten years ahead?",
        answer:
          "Yes, most calendars allow it. Put it in a personal account you expect to keep, and include enough detail to act on.",
      },
      {
        question: "What is the most reliable long-term reminder?",
        answer:
          "A combination: a synced reminder, the document kept with it, and a yearly review of everything with a date.",
      },
      {
        question: "Why did my old reminder never go off?",
        answer:
          "Usually because it lived on a device or in an account you no longer use. Reminders do not always move when you change phones or apps.",
      },
    ],
    related: ["document-expiration-reminders", "documents-that-expire-checklist"],
  },
  {
    slug: "work-permit-renewal-timeline",
    title: "Work permit expiry: a timeline for renewing",
    metaTitle: "Work Permit Expiry: A Timeline for Renewing",
    metaDescription:
      "Start six months before a work permit expires: confirm the rules, ask your employer for their documents, and file when the renewal window opens.",
    topic: "Expiry dates",
    keyword: "work permit renewal timeline",
    datePublished: "2026-11-30",
    cover: cover("work-permit-renewal-timeline", "A work permit with a six-month renewal timeline leading to its expiry date"),
    answer:
      "Start six months before the expiry date. Use the first month to confirm the rules and tell your employer, the next to gather documents from both of you, and file as soon as the renewal window opens. The slowest part is usually paperwork your employer has to produce.",
    intro:
      "A work permit differs from other documents in one important way: you cannot renew it alone. Your employer usually has to confirm the job, sign forms or apply on your behalf. That adds another person's calendar to yours, and it is the reason to start early.",
    sections: [
      {
        heading: "A six-month timeline",
        table: {
          head: ["When", "What to do"],
          rows: [
            ["6 months before", "Read the renewal rules; tell your employer or HR"],
            ["5 months before", "Check your passport's expiry date; renew it first if needed"],
            ["4 months before", "Gather your documents; ask your employer for theirs"],
            ["When the window opens", "File the application"],
            ["After filing", "Keep the receipt; ask what you may do while waiting"],
            ["1 month before", "Chase anything outstanding, in writing"],
          ],
        },
        paragraphs: ["Windows and processing times differ between countries and permit types. The immigration authority's website states yours."],
      },
      {
        heading: "What your employer usually provides",
        bullets: [
          "A letter confirming your job, salary and contract.",
          "Company registration or tax documents.",
          "Forms that the employer must sign or submit.",
          "In some countries, the whole application.",
        ],
        paragraphs: ["Ask early and give a date. HR departments handle many of these, and yours is urgent only to you."],
      },
      {
        heading: "If your job is changing",
        paragraphs: [
          "Many work permits are tied to a specific employer, role or salary. A new job, a promotion or a change of hours can require a new permit, not a renewal. Ask the immigration authority or a qualified adviser before the change takes effect.",
        ],
      },
      {
        heading: "While you wait",
        paragraphs: [
          "In many countries, applying before the permit expires lets you keep working while the decision is made. Do not assume it. Get the rule in writing, keep the receipt of your application with you, and avoid international travel until you know whether you can return.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your permit and passport and organize them with AI. NeuVault finds both expiry dates and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "For the timeline above, set your own reminder on the permit for six months before it expires, and add the steps to your Planner as tasks with the permit attached. Keep the documents from this application on one Vault Map, ready for the next.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "How early should I renew a work permit?",
        answer:
          "Begin preparing six months ahead and file as soon as the renewal window opens. The authority that issued it publishes the window.",
      },
      {
        question: "Can I keep working while my renewal is processed?",
        answer:
          "Often yes, if you applied before expiry, but the rule depends on the country and permit. Get confirmation in writing.",
      },
      {
        question: "Does changing employer affect my work permit?",
        answer:
          "Frequently. Many permits are tied to one employer or role. Check before you change jobs.",
      },
    ],
    related: ["residence-permit-renewal-reminder", "how-early-to-renew-passport"],
  },
  {
    slug: "vaccination-and-health-card-dates",
    title: "How to keep track of vaccination and health card dates",
    metaTitle: "Track Vaccination and Health Card Dates",
    metaDescription:
      "Keep one record per person of vaccines, booster dates and health cards with expiry dates. What to record, and how to remember dates years apart.",
    topic: "Expiry dates",
    keyword: "health card renewal reminder",
    datePublished: "2026-11-30",
    cover: cover("vaccination-and-health-card-dates", "A vaccination record and a health card with their next dates marked"),
    answer:
      "Keep one record for each person with three things: the vaccines they have had and when, the date the next dose or booster is due, and the expiry date of any health or insurance card. Set a reminder for each next date, because some are ten years apart.",
    intro:
      "Health dates are the easiest of all to lose. A booster may be due a decade after the last one. A health card expires quietly in a wallet. The vaccination record itself is often a single piece of card that nobody has photographed.",
    sections: [
      {
        heading: "What to record",
        table: {
          head: ["Item", "Record"],
          rows: [
            ["Each vaccine", "Name, date given, where, and batch number if shown"],
            ["Next dose or booster", "The date it is due, as told by the clinic"],
            ["Health or insurance card", "Card number and expiry date"],
            ["Travel health certificates", "What it covers and whether it expires"],
            ["Regular checks", "Eye tests, dental checks, screenings and when the next is due"],
          ],
        },
        paragraphs: ["Which vaccines and boosters are recommended, and how often, depends on your country, age and health. Your doctor or national health service is the source for your schedule."],
      },
      {
        heading: "Dates that are far apart",
        paragraphs: [
          "Some boosters are recommended only every ten years or so, such as tetanus in many countries. That is exactly the kind of date a person cannot hold in their head. Ask the clinic when the next one is due, and write that date down before you leave.",
        ],
      },
      {
        heading: "Cards that expire",
        bullets: [
          "National or regional health cards.",
          "Insurance membership cards.",
          "Travel health cards, which often run for a few years.",
          "Prescriptions for glasses or contact lenses, which usually have an end date.",
        ],
      },
      {
        heading: "Before you travel",
        steps: [
          "Check which vaccines your destination requires or recommends, well ahead.",
          "Some need more than one dose over several weeks, so start early.",
          "Carry any required certificate with your passport.",
          "Check your health card or insurance covers you where you are going.",
        ],
        paragraphs: ["Health records are private. Keep them somewhere locked, and share them only with people who need them."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan vaccination records and health cards and organize them with AI. NeuVault finds dates such as a card's expiry or a follow-up appointment and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "For a booster due years from now, set your own reminder on the record for that date. Files stay on your device and the app can be locked with a PIN or biometrics. Organizing with AI sends the item online to be processed, so save anything you would rather keep entirely on your device to the Inbox without AI.",
      ],
      link: { href: "/digital-personal-document-vault", label: "A digital vault for important documents" },
    },
    faqs: [
      {
        question: "How do I find out which vaccines I have had?",
        answer:
          "Check your vaccination card, then ask your doctor or the clinic that gave them. Some countries keep a national record you can request.",
      },
      {
        question: "Do health insurance cards expire?",
        answer:
          "Many do. The date is printed on the card. A replacement is often sent automatically, but not always.",
      },
      {
        question: "How far ahead should I check travel vaccines?",
        answer:
          "At least six to eight weeks before you leave. Some vaccines need several doses or time to take effect.",
      },
    ],
    related: ["organize-medical-records-at-home", "reminder-for-a-document-that-expires-in-years"],
  },
  {
    slug: "health-insurance-renewal-dates",
    title: "Health insurance renewal: dates you should not miss",
    metaTitle: "Health Insurance Renewal: Dates Not to Miss",
    metaDescription:
      "Most health plans can only be changed during a set enrollment window each year. The dates to know, and what to review before your plan renews.",
    topic: "Renewals",
    keyword: "health insurance renewal dates",
    datePublished: "2026-11-30",
    cover: cover("health-insurance-renewal-dates", "A health insurance card with an enrollment window marked on a calendar"),
    answer:
      "Three dates matter: when your plan's year ends, when the window to change plans opens, and when that window closes. Miss the window and you usually keep your current plan, or in some systems lose coverage, for another year.",
    intro:
      "Health insurance is unusual among renewals. With car insurance you can switch any day. With most health plans you can only change during a short period each year, and the decision you make, or fail to make, lasts twelve months.",
    sections: [
      {
        heading: "The dates",
        table: {
          head: ["Date", "What it is"],
          rows: [
            ["Plan year end", "When your current coverage period finishes"],
            ["Enrollment window opens", "The first day you can choose or change a plan"],
            ["Enrollment window closes", "The last day; after this, changes wait a year"],
            ["New coverage starts", "When the plan you chose takes effect"],
            ["Premium due dates", "Missing payments can end coverage"],
          ],
        },
        paragraphs: ["How this works differs greatly between countries, and between employer, private and public plans. Your insurer, employer or national health service publishes your dates."],
      },
      {
        heading: "What to review before the window closes",
        steps: [
          "The price: what you pay each month, and whether it changed.",
          "The deductible and the most you could pay in a year.",
          "Whether your doctors and hospital are still covered.",
          "Whether your regular medications are still covered, and at what cost.",
          "Who is on the plan, and whether anyone should be added or removed.",
        ],
      },
      {
        heading: "Changes outside the window",
        paragraphs: [
          "Many systems allow a change outside the yearly window after a major life event, such as marriage, a birth, losing other coverage or moving. There is usually a deadline counted from the event, often a matter of weeks. If something like this happens, ask straight away.",
        ],
      },
      {
        heading: "If your plan renews automatically",
        paragraphs: [
          "Automatic renewal keeps you covered, which is good. It also means a price rise or a change in what is covered takes effect without you choosing it. Read the renewal notice even if you intend to stay.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save your policy and renewal notice in NeuVault and organize them with AI. It finds dates such as the renewal date or a payment due date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Set your own reminder for the day the enrollment window opens, repeating every year, and add the review to your Planner with the policy attached. Files stay on your device, and you can lock the app.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "What is open enrollment?",
        answer:
          "A set period each year when you can choose or change a health plan. Outside it, changes usually need a qualifying life event.",
      },
      {
        question: "What happens if I miss the enrollment window?",
        answer:
          "It depends on the system. Often your current plan continues for another year; in some cases you may be left without coverage until the next window.",
      },
      {
        question: "Can I change my health plan in the middle of the year?",
        answer:
          "Usually only after a qualifying life event, and within a deadline counted from that event.",
      },
    ],
    related: ["home-insurance-renewal-checklist", "vaccination-and-health-card-dates"],
  },
  {
    slug: "digitize-old-family-papers-and-letters",
    title: "How to digitize old family papers and letters",
    metaTitle: "How to Digitize Old Family Papers and Letters",
    metaDescription:
      "Handle them gently, scan at high quality without a sheet feeder, name each file with a date and the people in it, and keep the originals safe.",
    topic: "Paperwork",
    keyword: "digitize old documents",
    datePublished: "2026-11-30",
    cover: cover("digitize-old-family-papers-and-letters", "An old handwritten letter being scanned and saved with a date and names"),
    answer:
      "Handle the papers gently, scan each one flat at high quality, and never use an automatic sheet feeder on anything fragile. Name each file with a date and the people involved, write down what you know about it, and keep the originals somewhere cool, dry and dark.",
    intro:
      "A box of family letters, certificates and photographs is one flood or one house move away from being gone. Scanning it does more than protect it. It lets every relative have a copy, and it is often the push that gets the stories written down while someone still remembers them.",
    sections: [
      {
        heading: "Before you scan",
        bullets: [
          "Wash and dry your hands. Skin oil damages old paper.",
          "Unfold gently and do not force a crease flat.",
          "Remove paper clips and rubber bands if they come away easily.",
          "Do not use tape, glue or lamination to repair anything.",
          "Work on a clean, flat table, one item at a time.",
        ],
      },
      {
        heading: "How to scan",
        table: {
          head: ["Item", "Best method"],
          rows: [
            ["Letters and certificates", "A flatbed scanner, or a phone held level in even light"],
            ["Photographs", "A flatbed scanner at a higher resolution"],
            ["Fragile or brittle paper", "A phone or camera from above, so nothing presses on it"],
            ["Bound books and albums", "Photograph each page; do not flatten the spine"],
          ],
        },
        paragraphs: ["If your scanner offers a resolution setting, 300 dots per inch is enough for documents and 600 is better for photographs. Scan in color, even for black and white items, because the tone of the paper is part of the record."],
      },
      {
        heading: "Capture what the scan cannot",
        steps: [
          "Name each file with the date and the people: 1962-06 Letter from Rosa to Samuel.",
          "Scan both sides. Notes and postmarks on the back matter.",
          "Write down who is in a photograph, and who told you.",
          "Type out handwriting that is hard to read, while someone can still help.",
        ],
        paragraphs: ["The scan saves the paper. These notes save the meaning, and they are the part that is lost first."],
      },
      {
        heading: "Keep the originals, and keep copies apart",
        paragraphs: [
          "A scan does not replace an original letter. Store originals flat in acid-free folders, away from light, damp and heat. Keep the scans in at least two places, with one copy away from home, and give copies to relatives. A family archive held by several people is very hard to lose.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan or add each item in NeuVault and organize it with AI: it gets a title, a summary and tags and is filed in a group. Text recognition struggles with old handwriting, so check and correct what it writes, and add your own note about who and when.",
        "Put a family's letters, photographs and certificates on one Vault Map and connect them with labeled links. Files stay on your device, and an encrypted backup gives you a second copy to keep away from home.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "Can I scan old documents with my phone?",
        answer:
          "Yes, for letters and certificates. Use even light, hold the phone level, and do not press fragile paper flat. A flatbed scanner is better for photographs.",
      },
      {
        question: "Should I throw away the originals after scanning?",
        answer:
          "No. Keep original family papers. A scan is a copy for sharing and safety, not a replacement.",
      },
      {
        question: "What resolution should I scan old photos at?",
        answer:
          "600 dots per inch is a good standard for prints. Go higher for small photographs you may want to enlarge.",
      },
    ],
    related: ["back-up-scanned-documents", "how-to-name-scanned-files"],
  },
  {
    slug: "keep-meeting-recordings-private",
    title: "How to keep meeting recordings private",
    metaTitle: "How to Keep Meeting Recordings Private",
    metaDescription:
      "Know where each recording is stored, who can open it and when it is deleted. Five checks that keep meeting recordings and transcripts private.",
    topic: "Meeting notes",
    keyword: "private meeting recording",
    datePublished: "2026-11-30",
    cover: cover("keep-meeting-recordings-private", "A meeting recording with a lock and a short list of privacy checks"),
    answer:
      "Know three things about every recording: where it is stored, who can open it, and when it will be deleted. Most leaks of meeting recordings are not hacks. They are a shared link left open, or a file kept long after anyone needed it.",
    intro:
      "A recording holds more than the notes ever would: tone, asides, things said before the meeting properly began. People agree to be recorded on the understanding that it will be handled with care. That makes privacy part of the promise you made when you pressed record.",
    sections: [
      {
        heading: "Five checks",
        table: {
          head: ["Check", "What to look for"],
          rows: [
            ["Where is it stored?", "On your device, in your meeting app's cloud, or with a notetaker service"],
            ["Who can open it?", "Only you, everyone invited, or anyone with the link"],
            ["Who else has access?", "Workspace administrators can often see recordings"],
            ["Is it used for anything else?", "Some services use recordings to improve their products unless you opt out"],
            ["When is it deleted?", "Never, unless you set a retention period or delete it yourself"],
          ],
        },
      },
      {
        heading: "Links are where recordings escape",
        bullets: [
          "Prefer sharing with named people over anyone with the link.",
          "Set links to expire.",
          "Turn off downloading if people only need to watch.",
          "Review old shared links and switch off the ones no longer needed.",
        ],
      },
      {
        heading: "Share less than the whole recording",
        paragraphs: [
          "Most people who were not in the meeting need the decisions and actions, not ninety minutes of audio. Send the summary. Share the recording only with those who need to hear it, and say why.",
        ],
      },
      {
        heading: "Decide when to delete",
        paragraphs: [
          "A recording that has served its purpose is a liability with no benefit. Decide a period, such as thirty days after the notes are agreed, and delete on that date. Check your organization's policy first: some recordings must be kept, and some must not be kept.",
        ],
      },
      {
        heading: "Consent comes first",
        paragraphs: [
          "Tell people before you record and say who will have access. Privacy handled well starts there, and in many places it is also the law.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault records on your own device, and the recording stays with the note there. No notetaker joins the call, there is no shared link, and nobody else has access unless you export and send something. You can lock the app with a PIN or biometrics.",
        "To transcribe a recording, the audio is sent online to be processed. It is not used to train AI models and is not kept on our server afterwards. If you would rather nothing left your device, keep the recording without transcribing it.",
      ],
      link: { href: "/meeting-notes-without-a-bot", label: "AI meeting notes without a bot" },
    },
    faqs: [
      {
        question: "Who can see my meeting recordings?",
        answer:
          "It depends on where they are stored and how they are shared. In work accounts, administrators can often access them as well as the people you shared with.",
      },
      {
        question: "How long should I keep a meeting recording?",
        answer:
          "Only as long as it is useful, unless your organization's policy says otherwise. Many people delete recordings once the notes are agreed.",
      },
      {
        question: "Is it safer to store recordings on my own device?",
        answer:
          "It removes the risks of shared links and third-party access. It adds the responsibility of securing and backing up the device yourself.",
      },
    ],
    related: ["do-you-have-to-tell-people-you-are-recording", "otter-alternatives-without-a-bot"],
  },
];
