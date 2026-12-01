import type { BlogImage, BlogPost } from "./blog";

/** Posts 16 to 25: more expiry dates, household renewals and the first paperwork posts. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogBatch3: BlogPost[] = [
  {
    slug: "childrens-passport-renewal",
    title: "Children's passports: how long they last and when to renew",
    metaTitle: "Children's Passports: When to Renew Them",
    metaDescription:
      "A child's passport often lasts five years, not ten, and usually needs a new application with a parent's consent. When to start and what to prepare.",
    topic: "Expiry dates",
    keyword: "child passport renewal",
    datePublished: "2026-11-30",
    cover: cover("childrens-passport-renewal", "A child's passport with a five-year validity period marked on a timeline"),
    answer:
      "In many countries a child's passport is valid for five years, half as long as an adult's, and it cannot simply be renewed: you apply again, with a parent's consent. Start nine to twelve months before it expires if you plan to travel.",
    intro:
      "Parents renew their own passports once a decade and assume the children's are on the same clock. They usually are not. A child's passport tends to run out sooner, and getting a new one takes more paperwork than an adult renewal.",
    sections: [
      {
        heading: "Why children's passports are shorter",
        paragraphs: [
          "Children change quickly, and a photo of a three-year-old does not identify an eight-year-old. Many countries therefore issue children's passports for five years. The age at which the adult rules begin differs: often 16, sometimes 18.",
        ],
      },
      {
        heading: "It is usually a new application",
        bullets: [
          "The child's current passport.",
          "A new photo that meets the rules. Photos of babies and toddlers are the most common reason for delays.",
          "Proof of the child's relationship to you, such as a birth certificate.",
          "Consent from one or both parents or guardians, sometimes in person.",
          "The fee.",
        ],
        paragraphs: ["Some countries require the child to attend. Read your passport office's page for children before you book an appointment."],
      },
      {
        heading: "The travel rules apply to children too",
        paragraphs: [
          "A country that asks for six months of validity asks it of every traveler, including a baby. One family member's short passport stops the whole trip, so check everyone's dates together when you plan.",
        ],
      },
      {
        heading: "A simple way to stay ahead",
        steps: [
          "Write down each child's passport expiry date.",
          "Subtract twelve months. That is the date to start.",
          "Check whether both parents must sign, and plan for it if you live apart or travel for work.",
          "Renew in the quiet season. Passport offices are slowest before summer and the winter holidays.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan each family member's passport and organize it with AI. NeuVault finds every expiry date and lists them together in Reminders, so the shortest one is the first you see.",
        "It reminds you a month, two weeks, two days and a day before, and again on the day. For a passport, add your own reminder twelve months earlier on the document.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "How long is a child's passport valid?",
        answer:
          "Often five years, but it depends on the country and the child's age. The expiry date is printed on the passport's photo page.",
      },
      {
        question: "Do both parents need to consent?",
        answer:
          "In many countries, yes, or one parent with proof of sole authority. The rule is on your passport office's website.",
      },
      {
        question: "Can a child travel on a passport that expires soon?",
        answer:
          "Only if the destination allows it. Validity rules apply to children exactly as they do to adults.",
      },
    ],
    related: ["how-early-to-renew-passport", "six-month-passport-rule"],
  },
  {
    slug: "expired-id-card-what-to-do",
    title: "What to do when your ID card has already expired",
    metaTitle: "Your ID Card Expired: What to Do Now",
    metaDescription:
      "An expired ID card can be refused by banks, airlines and offices. Renew it now, use another valid document meanwhile, and here is what to bring.",
    topic: "Expiry dates",
    keyword: "expired id card what to do",
    datePublished: "2026-11-30",
    cover: cover("expired-id-card-what-to-do", "An identity card marked expired beside a short list of next steps"),
    answer:
      "Start the renewal today, and until the new card arrives use another valid photo ID, such as a passport. An expired card is often refused, and in countries where carrying valid ID is required, it can also mean a fine.",
    intro:
      "An ID card usually expires quietly. Nothing stops working on the day; you find out weeks later at a bank counter or an airport gate. The fix is routine, and it goes faster if you know what will be asked of you.",
    sections: [
      {
        heading: "Where an expired card causes trouble",
        bullets: [
          "Travel. Airlines and border officers need a valid document.",
          "Banking. Opening an account or making a large transaction often needs current ID.",
          "Official business. Signing at a notary, collecting registered mail or dealing with government offices.",
          "Age checks, where the person checking may refuse an expired card.",
        ],
        paragraphs: ["Some places accept a recently expired card for certain purposes. Do not count on it."],
      },
      {
        heading: "What to do now",
        steps: [
          "Check how your country renews ID cards: online, by mail or in person.",
          "Book the earliest appointment if one is needed.",
          "Get a photo that meets the current rules.",
          "Bring the old card and whatever proof of address or identity is asked for.",
          "Ask whether you get a temporary document while you wait.",
        ],
      },
      {
        heading: "What to use in the meantime",
        paragraphs: [
          "A valid passport is accepted almost everywhere an ID card is. A driver's license works for many everyday checks, though not usually for crossing a border. Keep whichever you use with you until the new card arrives.",
        ],
      },
      {
        heading: "Lost as well as expired?",
        paragraphs: [
          "If the card is also missing, say so when you apply. Many countries ask you to report a lost identity document, which protects you if someone else uses it.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your new ID card as soon as it arrives and organize it with AI. NeuVault reads the expiry date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Add your own reminder on the card for three months before it expires, so the next renewal starts on time. The scan is also there if you ever need the card number.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Can I travel with an expired ID card?",
        answer:
          "Generally no. Carriers and border officers expect a valid travel document. Use a valid passport instead.",
      },
      {
        question: "Is there a fine for an expired ID card?",
        answer:
          "In some countries where holding valid ID is mandatory, yes. In others there is no penalty, only inconvenience. Check the rule where you live.",
      },
      {
        question: "How long does a new ID card take?",
        answer:
          "From a few days to several weeks. Your issuing office publishes its current waiting time and often offers a faster service for a fee.",
      },
    ],
    related: ["documents-that-expire-checklist", "what-happens-if-drivers-license-expires"],
  },
  {
    slug: "track-professional-license-renewals",
    title: "How to track professional license renewals",
    metaTitle: "How to Track Professional License Renewals",
    metaDescription:
      "Track the expiry date, the renewal window and the continuing education hours for each license. A simple record that keeps you legally able to work.",
    topic: "Expiry dates",
    keyword: "professional license renewal tracker",
    datePublished: "2026-11-30",
    cover: cover("track-professional-license-renewals", "A professional license with its renewal date and required training hours"),
    answer:
      "For each license, record three things: the expiry date, the window in which renewal is allowed, and the continuing education you must finish first. The education deadline usually comes before the license date, so it is the one to plan around.",
    intro:
      "A lapsed professional license is not a paperwork problem. For nurses, teachers, engineers, electricians, real estate agents and many others, it means you may not legally work until it is fixed. The renewal itself is simple. Forgetting it is what hurts.",
    sections: [
      {
        heading: "What to record for each license",
        table: {
          head: ["Field", "Why"],
          rows: [
            ["License name and number", "Every form asks for it"],
            ["Issuing board or agency", "Rules differ between them"],
            ["Expiry date", "The last day you may work on it"],
            ["Renewal window", "The earliest and latest day you can renew"],
            ["Continuing education required", "Hours or credits, and by when"],
            ["Hours completed so far", "With the certificate for each course"],
            ["Fee and how to pay", "So nothing stalls at the last step"],
          ],
        },
      },
      {
        heading: "Continuing education is the real deadline",
        paragraphs: [
          "Most boards will not renew a license until the required hours are done, and courses fill up or run on fixed dates. Spread the hours across the whole cycle instead of the last month, and save each certificate the day you earn it.",
        ],
      },
      {
        heading: "If you hold more than one",
        paragraphs: [
          "Licenses in different states or countries, and separate certifications such as first aid, each run on their own cycle. Keep them in one list sorted by date. The one that expires soonest is the one to look at first.",
        ],
      },
      {
        heading: "If it lapses",
        bullets: [
          "Stop the licensed work. Working without a valid license can bring fines and discipline.",
          "Tell your employer; many must check licenses themselves.",
          "Ask the board about late renewal or reinstatement. A short lapse is usually a fee; a long one can mean reapplying.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan each license and course certificate and organize them with AI. NeuVault finds the expiry dates and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Set your own reminders for the dates that need more time: one when the renewal window opens, and one for your education hours. Keep a license and its certificates on one Vault Map, so the proof is together when the board asks.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "How early can I renew a professional license?",
        answer:
          "Each board sets a renewal window, often opening 60 to 90 days before expiry. Renew as soon as it opens and your hours are complete.",
      },
      {
        question: "Can I work while my renewal is being processed?",
        answer:
          "Only if the board says your license remains valid during processing. If the expiry date passes without that, stop until it is confirmed.",
      },
      {
        question: "How long should I keep continuing education certificates?",
        answer:
          "At least through the next renewal cycle, and longer if your board audits past cycles. Many boards state a retention period.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "track-business-renewals-spreadsheet-or-app"],
  },
  {
    slug: "document-expiration-reminders",
    title: "How to get reminders before documents expire",
    metaTitle: "How to Get Reminders Before Documents Expire",
    metaDescription:
      "Set two reminders per document: one when the renewal should start and one near the date. How far ahead to set each, for passports, insurance and more.",
    topic: "Expiry dates",
    keyword: "document expiration reminder",
    datePublished: "2026-11-30",
    cover: cover("document-expiration-reminders", "A bell icon beside a document with two reminder dates before its expiry"),
    answer:
      "Give each document two reminders: an early one on the day you need to start the renewal, and a late one a few days before the date as a safety net. How early depends on the document: months for a passport, weeks for insurance.",
    intro:
      "A reminder on the expiry date is a notice that you are already late. The point of a reminder is to give you enough time to act, and how much time that is depends entirely on what you are renewing.",
    sections: [
      {
        heading: "How far ahead to set the early reminder",
        table: {
          head: ["Document", "Set the early reminder", "Because"],
          rows: [
            ["Passport", "9 to 12 months before", "Travel validity rules plus processing time"],
            ["Visa or residence permit", "When the renewal window opens", "Processing is slow and gaps are serious"],
            ["Driver's license or ID card", "2 to 3 months before", "Appointments and mailing time"],
            ["Car, home or health insurance", "4 weeks before", "Time to compare prices"],
            ["Vehicle registration or inspection", "4 weeks before", "You may need an appointment"],
            ["Contract or lease", "30 days before the notice deadline", "Time to decide and give notice"],
            ["Warranty", "4 weeks before it ends", "Time to test and claim"],
          ],
        },
      },
      {
        heading: "Why two reminders",
        paragraphs: [
          "The early reminder starts the work. The late one catches the cases where the work stalled: a form you meant to mail, an appointment you never booked. One reminder alone fails in one of those two ways.",
        ],
      },
      {
        heading: "Make the reminder useful when it arrives",
        bullets: [
          "Say what to do, not only what is expiring: Renew car insurance, compare two quotes.",
          "Attach or link the document, so the reference number is there.",
          "Put it where you will see it: your phone, not only a desk calendar.",
          "For yearly renewals, make it repeat.",
        ],
        image: {
          src: "/blog/date-in-document.png",
          alt: "A document open in NeuVault with the date it found and its reminder shown beside it",
          width: 1600,
          height: 1080,
          caption: "The reminder and the document it belongs to, side by side.",
        },
      },
      {
        heading: "When a reminder comes up",
        paragraphs: [
          "Do the first step straight away, even if it is only booking the appointment. If you cannot, move the reminder to a specific day. A reminder you dismiss without acting has stopped working.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault gives you both kinds. When you organize a document with AI, it finds the date and sets the reminders for you: a month, two weeks, two days and a day before, and again on the day.",
        "When a renewal needs more than a month, you set the early one: open the document, pick the date the renewal should start, and choose whether it repeats every week, month or year. Each reminder opens its document, and you can add it to your Planner or calendar.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "How many reminders should I set for one document?",
        answer:
          "Two is enough for most: one to start the renewal and one shortly before the date. Add a third for anything with a separate notice deadline.",
      },
      {
        question: "Should reminders be in my calendar or in a separate app?",
        answer:
          "Either works if you actually see it. A calendar is fine for a few dates; an app that keeps the document with the reminder saves the search later.",
      },
      {
        question: "What if I do not know how long a renewal takes?",
        answer:
          "The issuer's website usually states its processing time. Until you know, assume longer rather than shorter.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "expiry-date-vs-renewal-date"],
  },
  {
    slug: "track-documents-for-elderly-parents",
    title: "How to track expiry dates for elderly parents",
    metaTitle: "Track Document Expiry Dates for Aging Parents",
    metaDescription:
      "With their permission, keep one list of your parents' IDs, insurance, permits and benefit renewals, with copies of each. What to track and how to start.",
    topic: "Expiry dates",
    keyword: "manage parents documents",
    datePublished: "2026-11-30",
    cover: cover("track-documents-for-elderly-parents", "Two hands sorting a small stack of documents with dates beside each"),
    answer:
      "With your parents' agreement, make one list of their dated documents, keep a copy of each, and set the reminders on your own phone. Start with identification, health coverage and anything that pays them or that they pay for.",
    intro:
      "Helping a parent with paperwork usually begins with a crisis: a card that will not work, a benefit that stopped. It is much easier to begin on a quiet afternoon. The aim is not to take over. It is to make sure nothing they rely on runs out unnoticed.",
    sections: [
      {
        heading: "Ask first",
        paragraphs: [
          "These are their documents and their decisions. Explain what you would like to keep track of and why, and agree on what you may hold copies of. For anything you need to do on their behalf, a bank or agency will usually require formal authority, such as a power of attorney.",
        ],
      },
      {
        heading: "What to track",
        table: {
          head: ["Area", "Documents with dates"],
          rows: [
            ["Identity", "Passport, ID card, driver's license"],
            ["Health", "Insurance cards, coverage renewals, medical equipment rentals"],
            ["Income and benefits", "Pension or benefit reviews, tax filing dates"],
            ["Home", "Home insurance, lease, property tax, service contracts"],
            ["Car", "Insurance, registration, inspection, disabled parking permit"],
            ["Legal", "Power of attorney and any document with an end date"],
          ],
        },
        paragraphs: ["In many places older drivers must renew a license more often or pass a medical or vision check, so read that date carefully."],
      },
      {
        heading: "Set it up in one visit",
        steps: [
          "Gather the documents and photograph or scan each one.",
          "Write down each date and what has to happen before it.",
          "Note where the originals are kept.",
          "Set the reminders on your phone, and tell your parent which ones you are watching.",
          "Share the list with a sibling or another trusted person.",
        ],
      },
      {
        heading: "Keep it respectful and safe",
        bullets: [
          "Hold only the copies you agreed on.",
          "Protect them: a locked app or device, not an open email thread.",
          "Review the list together once or twice a year.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "With their permission, scan your parents' documents into your own NeuVault and organize them with AI. It finds the dates, lists them in Reminders, and reminds you a month, two weeks, two days and a day before, and again on the day. Add earlier reminders of your own where a renewal takes time.",
        "NeuVault is a personal vault on your own devices, not a shared family account. Files stay on your device, you can lock the app with a PIN or biometrics, and an encrypted backup lets you keep a second copy.",
      ],
      link: { href: "/digital-personal-document-vault", label: "A digital vault for important documents" },
    },
    faqs: [
      {
        question: "Do I need legal authority to keep track of my parents' documents?",
        answer:
          "Not to keep a list or remind them. To act for them, such as signing or dealing with a bank, you usually need formal authority like a power of attorney.",
      },
      {
        question: "Which documents should I start with?",
        answer:
          "Identification, health coverage, and anything tied to income or housing. Those cause the most trouble when they lapse.",
      },
      {
        question: "How do I share the information with my siblings?",
        answer:
          "Agree on one person who keeps the list and the reminders, and share an up-to-date copy of the list with the others.",
      },
    ],
    related: ["documents-that-expire-checklist", "document-expiration-reminders"],
  },
  {
    slug: "which-bills-renew-automatically",
    title: "Which bills renew automatically, and which do not",
    metaTitle: "Which Bills Renew Automatically?",
    metaDescription:
      "Subscriptions, memberships and most insurance renew on their own. Passports, licenses and registrations never do. Which is which, and what each needs.",
    topic: "Renewals",
    keyword: "auto renewal subscriptions",
    datePublished: "2026-11-30",
    cover: cover("which-bills-renew-automatically", "Two columns of renewals: ones that renew automatically and ones you must renew yourself"),
    answer:
      "Things you pay a company for usually renew automatically: subscriptions, memberships, phone plans and most insurance. Things a government issues almost never do: passports, licenses, registrations and permits. The first kind needs a decision before the date; the second needs action.",
    intro:
      "There are two ways to get caught by a renewal. One is being charged for something you no longer wanted. The other is losing something you assumed would carry on. Knowing which kind you are dealing with tells you what the reminder is for.",
    sections: [
      {
        heading: "The two kinds",
        table: {
          head: ["Usually renews automatically", "Usually does not"],
          rows: [
            ["Streaming, apps and software", "Passports and ID cards"],
            ["Gym and club memberships", "Driver's licenses"],
            ["Phone and internet plans", "Vehicle registration and inspection"],
            ["Car, home and health insurance", "Visas and residence permits"],
            ["Domain names and web hosting", "Professional licenses"],
            ["Magazines and news sites", "Warranties"],
          ],
        },
        paragraphs: ["These are the usual patterns, not guarantees. Some insurers do not renew automatically, and leases go either way depending on the contract and local law."],
      },
      {
        heading: "How to tell for sure",
        bullets: [
          "Look for the words renews automatically, auto-renewal or continuous in the terms or the confirmation email.",
          "Find the cancellation deadline. It is often days or weeks before the renewal date.",
          "Check whether a payment method is saved. If one is, assume it will be charged.",
        ],
      },
      {
        heading: "If it renews automatically",
        paragraphs: [
          "Your reminder is a decision point. Set it before the cancellation deadline, and ask two questions: do I still use this, and is the price still right? Automatic renewal is also when prices tend to rise.",
        ],
      },
      {
        heading: "If it does not",
        paragraphs: [
          "Your reminder is a start date. Nothing will happen unless you do it, and the consequences are usually worse: you cannot travel, drive or work. Set the reminder for when the renewal should begin, not when the document ends.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save the policy, receipt or document and organize it with AI. NeuVault finds the renewal or expiry date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Then add your own reminder for the date that matters: before the cancellation deadline for anything automatic, or the day to start for anything you must renew yourself. Make it repeat for yearly renewals.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Stay ahead of renewals" },
    },
    faqs: [
      {
        question: "Does car insurance renew automatically?",
        answer:
          "Often, but not always. Your renewal notice says whether it will. If it does, it renews at the price in that notice unless you act.",
      },
      {
        question: "Can a company renew my subscription without telling me?",
        answer:
          "Rules differ by country. Many places require clear notice and an easy way to cancel. Either way, check the terms and your statements.",
      },
      {
        question: "Does a lease renew automatically?",
        answer:
          "It depends on the lease and local law. Many continue month to month if nobody gives notice, and some renew for a full term.",
      },
    ],
    related: ["find-and-cancel-forgotten-subscriptions", "lease-renewal-timeline-for-renters"],
  },
  {
    slug: "household-renewal-calendar",
    title: "A yearly calendar of household renewals",
    metaTitle: "A Yearly Calendar of Household Renewals",
    metaDescription:
      "List every renewal your household has, place each in its month, and review the calendar every three months. A simple method with a sample year.",
    topic: "Renewals",
    keyword: "household renewal calendar",
    datePublished: "2026-11-30",
    cover: cover("household-renewal-calendar", "A twelve-month calendar with household renewals placed in different months"),
    answer:
      "Write down every renewal your household has, put each one in the month its work should start, and look at the calendar four times a year. Most homes have 15 to 25 renewals, and seeing them on one page is what stops the surprises.",
    intro:
      "Household renewals feel random because they arrive one at a time. Put them on a single calendar and a pattern appears: a couple of busy months, a few empty ones, and nothing you did not know was coming.",
    sections: [
      {
        heading: "Step 1: list everything",
        bullets: [
          "Insurance: car, home or renters, health, life, travel.",
          "Vehicles: registration, inspection, parking permits.",
          "Identity: passports, ID cards, driver's licenses for everyone at home.",
          "Home: lease, service contracts, alarm monitoring, chimney or boiler checks.",
          "Money: tax filing, bank cards, annual fees.",
          "Subscriptions and memberships paid yearly.",
          "Warranties on anything expensive.",
        ],
      },
      {
        heading: "Step 2: place each one in its start month",
        paragraphs: [
          "Use the month the work begins, not the month it expires. A passport that expires in September belongs in the previous autumn. Insurance that renews in May belongs in April.",
        ],
        table: {
          head: ["Month", "A sample household"],
          rows: [
            ["January", "Gather tax documents; review yearly subscriptions"],
            ["March", "Compare car insurance before April renewal"],
            ["April", "Vehicle inspection; file taxes where due"],
            ["June", "Check passports before summer travel"],
            ["September", "Home insurance review; school and activity forms"],
            ["November", "Health coverage choices; warranties bought last holiday season"],
          ],
        },
      },
      {
        heading: "Step 3: review every three months",
        paragraphs: [
          "At the start of each quarter, look at the next three months. Book what needs an appointment, and move anything that changed. Ten minutes, four times a year.",
        ],
      },
      {
        heading: "Two things that make it stick",
        bullets: [
          "One person owns the calendar. Shared responsibility is how renewals get missed.",
          "Each entry says where the document is, so nobody has to hunt for it.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save each document and organize it with AI. NeuVault finds the dates and shows them in one Reminders list, sorted by what is due first. Add your own reminder on each for the month the work should start, and make yearly ones repeat.",
        "For the calendar view, add a reminder to the Planner. Its Month view shows your renewals across the year, each with its document attached.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "How many renewals does a typical household have?",
        answer:
          "Often 15 to 25 once you count insurance, vehicles, identity documents, subscriptions and warranties. Most people can name only a handful from memory.",
      },
      {
        question: "Should I use a paper calendar or an app?",
        answer:
          "Whichever you will look at. Paper shows the whole year at a glance; an app reminds you without being opened.",
      },
      {
        question: "Can I move renewal dates so they do not all fall in one month?",
        answer:
          "Sometimes. Insurers will often start a policy on a date you choose, and annual subscriptions can be restarted in a quieter month.",
      },
    ],
    related: ["which-bills-renew-automatically", "documents-that-expire-checklist"],
  },
  {
    slug: "renewal-reminder-app-what-to-look-for",
    title: "Renewal reminder apps: what to look for",
    metaTitle: "Renewal Reminder Apps: What to Look For",
    metaDescription:
      "A good renewal reminder app reads the date from the document, reminds you early enough, repeats yearly and keeps the document attached. A buyer's checklist.",
    topic: "Renewals",
    keyword: "renewal reminder app",
    datePublished: "2026-11-30",
    cover: cover("renewal-reminder-app-what-to-look-for", "A checklist of features for a renewal reminder app"),
    answer:
      "Look for six things: it finds the date for you, it reminds you early enough to act, it repeats for yearly renewals, it keeps the document with the reminder, it works on all your devices, and you can get your data out. Price and looks come after those.",
    intro:
      "Almost any app can show an alert on a date. What separates a useful renewal reminder app from a calendar is everything around the alert: where the date came from, and what you have in front of you when it goes off.",
    sections: [
      {
        heading: "The checklist",
        table: {
          head: ["Look for", "Why it matters"],
          rows: [
            ["Finds the date in the document", "You are not typing dates, and not mistyping them"],
            ["Reminders you can set early", "Renewals need weeks or months, not a same-day alert"],
            ["Repeating reminders", "Most renewals come back every year"],
            ["The document attached", "Policy numbers and terms are there when you need them"],
            ["Works across your devices", "You set it at a desk and see it on a phone"],
            ["Export and backup", "Your documents and dates stay yours"],
            ["Clear privacy terms", "These are your most personal documents"],
          ],
        },
      },
      {
        heading: "The four kinds of app",
        bullets: [
          "Calendar apps. Free and familiar, but you type every date and the document lives elsewhere.",
          "To-do apps. Good at repeating tasks, with the same two gaps.",
          "Renewal trackers. Built for lists of dates; usually you still enter each one by hand.",
          "Document apps that read dates. You save the document and the date comes from it.",
        ],
      },
      {
        heading: "Questions to ask before you commit",
        steps: [
          "Where are my documents stored: on my device or on the company's servers?",
          "What happens to my reminders if I stop paying?",
          "Can I set my own reminder date, or only a fixed number of days before?",
          "Can I get everything out in a normal file format?",
        ],
      },
      {
        heading: "Try it with three documents",
        paragraphs: [
          "Before moving everything, add a passport, an insurance policy and a contract. See whether the dates it finds are right, and whether the reminder you get would actually have given you time.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault reads the dates when you organize a document with AI and reminds you a month, two weeks, two days and a day before, and again on the day. Those automatic notices are fixed; for more than a month of lead time you set your own reminder on the document, for any date, once or repeating every week, month or year.",
        "Your files stay on your device, reminders show on your other signed-in devices, and an encrypted backup file is yours to keep. Finding dates runs online and uses credits; setting your own reminders is free.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Is a calendar good enough for renewal reminders?",
        answer:
          "For a handful of dates, yes. It becomes hard work once you have dozens, or when you need the document at the moment the reminder arrives.",
      },
      {
        question: "Are renewal reminder apps free?",
        answer:
          "Many have a free tier. Features that use AI to read documents usually cost something. Check what still works if you stop paying.",
      },
      {
        question: "Can an app read the renewal date from a PDF?",
        answer:
          "Some can. Always check the date it found against the document once, especially on a scan.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "document-expiration-reminders"],
  },
  {
    slug: "which-paper-documents-to-keep",
    title: "Which paper documents should you keep?",
    metaTitle: "Which Paper Documents Should You Keep?",
    metaDescription:
      "Keep certificates and property papers forever, contracts and policies while they are active, and tax records for the years your tax office requires.",
    topic: "Paperwork",
    keyword: "what documents to keep",
    datePublished: "2026-11-30",
    cover: cover("which-paper-documents-to-keep", "Three stacks of paper labeled keep forever, keep while active and shred"),
    answer:
      "Keep forever anything issued once and hard to replace, such as certificates and property papers. Keep contracts, policies and warranties while they are in force. Keep tax records for as long as your tax authority requires. Most of the rest can be scanned and shredded.",
    intro:
      "The reason paper piles up is not laziness. It is not knowing what is safe to throw away. Sort it into three groups and the decision gets easy, and the pile gets small.",
    sections: [
      {
        heading: "The three groups",
        table: {
          head: ["Keep forever", "Keep while active", "Keep for a set number of years"],
          rows: [
            ["Birth, marriage and death certificates", "Insurance policies", "Tax returns and what supports them"],
            ["Citizenship and adoption papers", "Leases and contracts", "Pay records and year-end statements"],
            ["Diplomas and professional qualifications", "Loan and mortgage documents", "Bank and investment statements"],
            ["Property deeds and vehicle titles", "Warranties and receipts for them", "Medical bills and insurance claims"],
            ["Wills and powers of attorney", "Vehicle registration", "Records of home improvements"],
          ],
        },
      },
      {
        heading: "How many years is a set number?",
        paragraphs: [
          "It depends on where you live. Tax authorities publish how long you must keep records, commonly several years after filing, and longer if you run a business or own property. Look up the period for your country before you shred anything related to tax.",
        ],
      },
      {
        heading: "What you can usually let go",
        bullets: [
          "Utility bills, once paid and not needed for tax or proof of address.",
          "Receipts for everyday purchases after the return period.",
          "Expired policies with no open claims.",
          "Bank cards and IDs that have been replaced. Cut them up.",
        ],
        paragraphs: ["Shred anything with an account number, signature or identity number on it."],
      },
      {
        heading: "Scan before you file or shred",
        paragraphs: [
          "A scan costs nothing to keep and can be found in seconds. Scan what you keep, so there is a copy if the paper is lost, and scan what you shred, in case you ever need to refer to it. Keep the originals of the forever group in one fire-resistant place.",
        ],
        image: {
          src: "/blog/good-scan.png",
          alt: "Four tips for a readable scan: flat page, even light, phone held level, and checking the small text",
          width: 1200,
          height: 630,
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan the pile with your phone, up to 15 documents in one go, and organize them with AI. NeuVault names each one, writes a summary and files it in a group, so you can find a document by what it is.",
        "It also finds dates in policies and contracts and sets reminders for them, and an encrypted backup gives you a second copy of everything you scanned.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "How long should I keep tax records?",
        answer:
          "For as long as your tax authority says, which is commonly several years after filing. The period is longer for businesses and property in many countries.",
      },
      {
        question: "Is a scanned copy enough, or do I need the paper?",
        answer:
          "For everyday bills and statements a scan is usually enough. Keep the originals of certificates, deeds, wills and anything with an original signature or seal.",
      },
      {
        question: "Where should I keep documents I must never lose?",
        answer:
          "Originals in one fire-resistant box or a safe deposit box, with a scanned copy stored separately.",
      },
    ],
    related: ["how-to-scan-documents-with-your-phone", "organize-receipts-for-tax-time"],
  },
  {
    slug: "organize-receipts-for-tax-time",
    title: "How to organize receipts for tax time",
    metaTitle: "How to Organize Receipts for Tax Time",
    metaDescription:
      "Photograph each receipt the day you get it, sort it into a few categories, and check the pile once a month. A routine that makes tax time a short job.",
    topic: "Paperwork",
    keyword: "organize receipts for taxes",
    datePublished: "2026-11-30",
    cover: cover("organize-receipts-for-tax-time", "A stack of receipts sorted into labeled categories"),
    answer:
      "Capture each receipt on the day you get it, put it in one of a few fixed categories, and spend ten minutes a month checking nothing is missing. At tax time you total the categories instead of searching a shoebox.",
    intro:
      "Nobody loses receipts in April. They lose them in June, when the receipt goes into a coat pocket, and discover it the following spring. The cure is a small habit on the day of purchase, not a big tidy-up at the deadline.",
    sections: [
      {
        heading: "Which receipts matter",
        paragraphs: [
          "Only some receipts affect your taxes, and which ones depends on your country and whether you are employed, self-employed or run a business. Common examples are business expenses, work-related costs you paid yourself, medical costs, donations, and costs tied to a rental property. Your tax authority's website lists what counts for you.",
        ],
      },
      {
        heading: "Capture it the same day",
        steps: [
          "Photograph or scan the receipt before it leaves your hand.",
          "Check the date, the seller and the total are readable.",
          "Add a few words about what it was for, while you remember.",
          "For online purchases, save the emailed receipt the same way.",
        ],
        paragraphs: ["Printed receipts fade, some within months. The photo is the copy that lasts."],
      },
      {
        heading: "Use a few fixed categories",
        table: {
          head: ["Category", "Examples"],
          rows: [
            ["Work or business costs", "Equipment, software, travel, supplies"],
            ["Home office", "Internet, furniture, utilities share"],
            ["Medical", "Appointments, prescriptions, insurance payments"],
            ["Donations", "Receipts from registered charities"],
            ["Vehicle", "Fuel, repairs, mileage log"],
            ["Property", "Repairs and improvements, with dates"],
          ],
        },
        paragraphs: ["Six to eight categories is plenty. Use the ones on your own tax form, so the totals drop straight in."],
      },
      {
        heading: "Ten minutes a month",
        bullets: [
          "Match receipts to your card statement and chase any that are missing.",
          "Move anything in the wrong category.",
          "Note unusual items while you still remember why you bought them.",
        ],
      },
      {
        heading: "Keep them after you file",
        paragraphs: [
          "Tax authorities can ask for proof years later. Keep the receipts for the period yours requires, and check whether digital copies are accepted where you live. In many countries they are.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan receipts with your phone as you get them and organize them with AI. NeuVault reads each one, writes a title and summary, tags it and files it in a group, so a search for a seller or a category brings them up.",
        "If you would rather not spend credits on small receipts, save them to your Inbox for free and organize the batch later. An encrypted backup keeps a second copy for the years you need them.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "Do I need to keep paper receipts for taxes?",
        answer:
          "Many tax authorities accept clear digital copies, but not all, and some want originals for certain items. Check the rule for your country.",
      },
      {
        question: "How long should I keep receipts after filing?",
        answer:
          "For as long as your tax authority can review that year, commonly several years. Keep property and business records longer.",
      },
      {
        question: "What if a receipt has already faded?",
        answer:
          "A bank or card statement showing the payment, together with an order confirmation or invoice, is often accepted as supporting evidence.",
      },
    ],
    related: ["which-paper-documents-to-keep", "how-to-scan-documents-with-your-phone"],
  },
];
