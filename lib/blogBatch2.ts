import type { BlogImage, BlogPost } from "./blog";

/** Posts 6 to 15: expiry dates and household renewals. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogBatch2: BlogPost[] = [
  {
    slug: "what-happens-if-drivers-license-expires",
    title: "What happens if your driver's license expires?",
    metaTitle: "What Happens if Your Driver's License Expires?",
    metaDescription:
      "Driving on an expired license is illegal in most places and can affect your insurance. What to do if yours has lapsed, and how to renew before it does.",
    topic: "Expiry dates",
    keyword: "expired driver's license",
    datePublished: "2026-11-30",
    cover: cover("what-happens-if-drivers-license-expires", "A driver's license with its expiry date highlighted"),
    answer:
      "In most places you may not drive once your license has expired, even by a day. You can usually still renew it, but the longer you wait, the more it costs in fees, paperwork and sometimes a new test.",
    intro:
      "A driver's license is easy to forget because it lasts for years. Most people only read the date when someone else points it out, and by then the options are narrower than they would have been a month earlier.",
    sections: [
      {
        heading: "What changes the day it expires",
        bullets: [
          "Driving. Driving on an expired license is an offense in most places, with a fine and sometimes points or a court date.",
          "Insurance. An insurer may question or reduce a claim if the driver was not legally licensed at the time. Read your policy.",
          "Identification. Banks, airlines and car rental desks often refuse an expired license as ID.",
          "Renting a car. Rental companies will not hand over the keys.",
        ],
      },
      {
        heading: "Is there a grace period?",
        paragraphs: [
          "Some places allow a short period after the date in which you can renew without a penalty. Fewer allow you to keep driving during it. Do not assume either one: your licensing agency's website states the rule for where you live.",
        ],
      },
      {
        heading: "If it has already expired",
        steps: [
          "Stop driving until it is renewed.",
          "Check your licensing agency's page for expired licenses. Many let you renew online if the lapse is short.",
          "Gather what they ask for: usually the old license, proof of address, a photo and the fee.",
          "Ask what applies to a long lapse. After a year or more, some places require the written test, the driving test, or both.",
        ],
      },
      {
        heading: "How early you can renew",
        paragraphs: [
          "Most agencies let you renew months before the date, and the new license usually runs from the old expiry date, so renewing early costs you nothing. Renew early if you are about to travel, move, or rent a car.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your license and organize it with AI. NeuVault reads the expiry date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Because a renewal can take a few weeks, add your own reminder on the document for two months before. It opens the license when it comes up, so the number is in front of you.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Can I drive while my renewal is being processed?",
        answer:
          "Only if your licensing agency says so, usually with a temporary document or receipt. If your old license has expired and you have nothing in its place, wait.",
      },
      {
        question: "Does an expired license affect my car insurance?",
        answer:
          "It can. Policies usually require the driver to hold a valid license, and an insurer may dispute a claim if you did not. Check your policy wording.",
      },
      {
        question: "Will I have to retake the driving test?",
        answer:
          "Not for a short lapse in most places. After a long one, often a year or more, a written or driving test may be required. Your licensing agency sets the rule.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "track-car-registration-and-inspection-dates"],
  },
  {
    slug: "six-month-passport-rule",
    title: "The six-month passport rule, explained",
    metaTitle: "The Six-Month Passport Rule, Explained",
    metaDescription:
      "Many countries refuse entry unless your passport is valid for six months after you arrive. Who sets the rule, who checks it, and how to avoid it.",
    topic: "Expiry dates",
    keyword: "six month passport rule",
    datePublished: "2026-11-30",
    cover: cover("six-month-passport-rule", "A passport next to a calendar showing six months marked off before the expiry date"),
    answer:
      "The six-month rule means a country will not admit you unless your passport stays valid for at least six months, usually counted from the day you arrive. It is the destination's rule, and airlines enforce it before you board.",
    intro:
      "Travelers run into this rule with a passport that is perfectly valid. The passport has four months left, the trip is one week long, and the airline still says no. Here is why, and how to check before you pay for a ticket.",
    sections: [
      {
        heading: "Who sets it",
        paragraphs: [
          "Each country decides how much validity it wants from visitors. There is no single worldwide rule. The common versions are six months from arrival, three months beyond your planned departure, or simply valid for your stay.",
          "Some pairs of countries have agreements that relax the rule for each other's citizens. That is why two travelers on the same flight can face different requirements.",
        ],
      },
      {
        heading: "Why countries ask for it",
        paragraphs: [
          "A visitor whose passport expires while they are abroad cannot easily leave or be sent home. Asking for spare validity is how a country avoids that problem.",
        ],
      },
      {
        heading: "Who checks it",
        paragraphs: [
          "The airline checks at check-in, because it carries the cost of flying you back if you are refused. Border officers check again when you land. Transit countries can apply their own rule too, even if you never leave the airport.",
        ],
      },
      {
        heading: "How to check your trip",
        steps: [
          "Look up the entry requirements for your destination on its government or embassy website.",
          "Look up every country you change planes in.",
          "Count from the day you arrive, or the day you leave, whichever the rule says.",
          "If you are close to the limit, renew before you book.",
        ],
        table: {
          head: ["If the rule is", "And you arrive on", "Your passport must be valid until at least"],
          rows: [
            ["Six months from arrival", "June 1", "December 1"],
            ["Three months after departure", "June 1, leaving June 15", "September 15"],
            ["Valid for your stay", "June 1, leaving June 15", "June 15"],
          ],
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your passport and organize it with AI, and NeuVault finds the expiry date. Then set your own reminder on the passport for nine months before that date, so you renew before the six-month rule can affect a trip.",
        "Keeping visas and travel bookings in the same vault means the documents for a trip open together.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "Does the six-month rule apply to every country?",
        answer:
          "No. Many countries use it, others ask for three months, and some only need the passport to be valid for your stay. Always check your own destination.",
      },
      {
        question: "Is the six months counted from arrival or departure?",
        answer:
          "Usually from the day you arrive, but some countries count from the day you plan to leave. The destination's official entry requirements say which.",
      },
      {
        question: "Can an airline refuse to board me over this?",
        answer:
          "Yes. Airlines check entry requirements before boarding and can refuse to carry a passenger who does not meet them.",
      },
    ],
    related: ["how-early-to-renew-passport", "track-visa-expiry-dates-for-your-family"],
  },
  {
    slug: "documents-that-expire-checklist",
    title: "Which documents expire? A checklist for adults",
    metaTitle: "Which Documents Expire? A Checklist for Adults",
    metaDescription:
      "Passports, licenses, insurance, registrations, warranties and cards all run out on different dates. A checklist of what expires and what never does.",
    topic: "Expiry dates",
    keyword: "documents that expire",
    datePublished: "2026-11-30",
    cover: cover("documents-that-expire-checklist", "A checklist of personal documents with expiry dates beside them"),
    answer:
      "Most identity, travel, driving, insurance and vehicle documents expire, along with warranties, bank cards and professional licenses. Certificates of events, such as birth and marriage certificates and diplomas, do not.",
    intro:
      "Nobody gives you a list of everything in your life that has a date on it. This is that list. Go through it once, write down the dates you find, and you will know what is coming for the next few years.",
    sections: [
      {
        heading: "Documents that expire",
        table: {
          head: ["Document", "How long it usually lasts", "Start renewing"],
          rows: [
            ["Passport", "Often 10 years for adults, 5 for children", "9 to 12 months before"],
            ["Visa or residence permit", "Set on the document", "As early as the rules allow"],
            ["National ID card", "Several years", "2 to 3 months before"],
            ["Driver's license", "Several years", "2 months before"],
            ["Vehicle registration", "One year or a few years", "1 month before"],
            ["Vehicle inspection", "One or two years where required", "1 month before"],
            ["Car, home and health insurance", "Usually one year", "3 to 4 weeks before"],
            ["Bank and credit cards", "3 to 5 years", "When the new card arrives"],
            ["Warranties", "Often 1 to 2 years", "Before it ends, if something is wrong"],
            ["Professional licenses and certifications", "1 to 3 years", "Per the issuer"],
          ],
        },
        paragraphs: ["These are common lengths, not rules. The date printed on your own document is the one that counts."],
      },
      {
        heading: "Easy ones to miss",
        bullets: [
          "Children's passports, which run out sooner than adults'.",
          "Travel health cards and vaccination certificates.",
          "A lease or rental agreement, and its notice period.",
          "Parking permits and toll tags.",
          "Domain names and annual software subscriptions.",
          "A power of attorney with an end date.",
        ],
      },
      {
        heading: "Documents that do not expire",
        paragraphs: [
          "Birth, marriage and death certificates, diplomas and degrees, and property deeds record something that happened, so they stay valid. One catch: an office may ask for a recently issued certified copy, even though the original is still good.",
        ],
      },
      {
        heading: "What to do with the list",
        steps: [
          "Find each document and read its date.",
          "Write down the date and how long the renewal takes.",
          "Set a reminder for the start date, not the expiry date.",
          "Do the same for everyone in your household.",
        ],
        image: {
          src: "/blog/reminders-page.png",
          alt: "NeuVault's Reminders page with upcoming dates from several documents on one list",
          width: 1600,
          height: 1080,
          caption: "Every upcoming date on one list, sorted by what is due first.",
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan or add each document and organize it with AI. NeuVault finds the dates and puts them on one Reminders list, sorted into Past due, Due today, Due soon and Upcoming.",
        "It reminds you a month, two weeks, two days and a day before, and again on the day. For anything that needs more than a month, set your own reminder on the document.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Do birth certificates expire?",
        answer:
          "No. A birth certificate stays valid. Some offices ask for a certified copy issued within the last few months, which is a rule about the copy, not the certificate.",
      },
      {
        question: "How often should I check my documents?",
        answer:
          "Twice a year is enough if you have reminders set. Check again before any international trip, a move, or a job change.",
      },
      {
        question: "Which document do people forget most often?",
        answer:
          "Surveys in several countries point to vehicle registration, insurance and passports. They are yearly or very long cycles, which makes both easy to lose track of.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "how-early-to-renew-passport"],
  },
  {
    slug: "expiry-date-vs-renewal-date",
    title: "Expiry date, renewal date, issue date: what each means",
    metaTitle: "Expiry vs Renewal Date: What's the Difference?",
    metaDescription:
      "The issue date is when a document started, the expiry date is when it ends, and the renewal date is when you must act. Which one to put in your calendar.",
    topic: "Expiry dates",
    keyword: "expiry date vs renewal date",
    datePublished: "2026-11-30",
    dateModified: "2026-12-09",
    cover: cover("expiry-date-vs-renewal-date", "Three dates on a document labeled issue, renewal and expiry"),
    answer:
      "The issue date is when the document became valid. The expiry date is the last day it is valid. The renewal date is the day you need to act so there is no gap. For reminders, the renewal date is the one that matters.",
    intro:
      "Documents carry several dates, and reading the wrong one is a common way to miss a deadline. Insurance policies, visas and contracts each use their own words for the same ideas. Here is how to tell them apart.",
    sections: [
      {
        heading: "The dates you will see",
        table: {
          head: ["Date", "What it means", "Also called"],
          rows: [
            ["Issue date", "The day the document was made or approved", "Date of issue, issued on"],
            ["Effective date", "The day it starts to apply", "Start date, valid from, commencement date"],
            ["Expiry date", "The last day it is valid", "Expiration date, valid until, end date"],
            ["Renewal date", "The day it must be renewed to continue", "Renews on, anniversary date"],
            ["Due date", "The day a payment or action is owed", "Payable by, deadline"],
            ["Notice date", "The last day you can say you are leaving", "Notice deadline, cancellation deadline"],
          ],
        },
      },
      {
        heading: "Issue date and effective date are not always the same",
        paragraphs: [
          "An insurance policy can be issued today and start next month. A visa can be issued in March and only become valid on the date you said you would travel. If a rule counts from the start, check which of the two it means.",
        ],
      },
      {
        heading: "Expiry and renewal are different jobs",
        paragraphs: [
          "The expiry date tells you when the old document stops. The renewal date tells you when the new one has to be in place. For insurance they are usually the same day. For a passport, the renewal has to start months earlier, because the new one takes time to arrive.",
        ],
      },
      {
        heading: "Which date to put in your calendar",
        steps: [
          "Find the expiry or renewal date on the document.",
          "Subtract the time the renewal takes.",
          "For a contract, find the notice period and subtract that instead.",
          "Set the reminder for the result. That is your real deadline.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "When you organize a document with AI, NeuVault picks out the dates that need action, such as expiry, renewal and payment due dates, and leaves the issue date as background. It reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Check the date it found against the document once. Then add your own earlier reminder if the renewal takes longer than a couple of days.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Is the expiry date the last day I can use the document?",
        answer:
          "Usually yes: it is valid through that day. Some documents say valid until, meaning up to but not including the date. When a day matters, ask the issuer.",
      },
      {
        question: "What is an anniversary date on an insurance policy?",
        answer:
          "The date each year when the policy renews. It is normally the same day and month the policy first started.",
      },
      {
        question: "What does valid from mean on a visa?",
        answer:
          "The first day you may use the visa to enter. It can be later than the day the visa was issued.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "documents-that-expire-checklist"],
  },
  {
    slug: "track-visa-expiry-dates-for-your-family",
    title: "How to track visa expiry dates for your family",
    metaTitle: "How to Track Visa Expiry Dates for a Family",
    metaDescription:
      "Each family member's visa has its own dates and conditions. What to record for each person, when to start renewals, and how to keep it all in one place.",
    topic: "Expiry dates",
    keyword: "visa expiry tracker",
    datePublished: "2026-11-30",
    cover: cover("track-visa-expiry-dates-for-your-family", "Four visas for members of one family with their expiry dates lined up"),
    answer:
      "Keep one list with a row for each person and each visa. Record the visa's expiry date, how long each stay may last, and the passport it is tied to. Then set a reminder for the day the renewal has to start.",
    intro:
      "One visa is easy to remember. Four are not, especially when the children's expire on different dates from the parents' and each depends on a passport with a date of its own. A missed date here can mean fines, a refused entry or a harder application next time.",
    sections: [
      {
        heading: "What to record for each person",
        table: {
          head: ["Field", "Why it matters"],
          rows: [
            ["Name and passport number", "A visa belongs to one passport"],
            ["Visa type", "Tourist, student, work and family visas have different rules"],
            ["Valid from and valid until", "The window in which you may enter"],
            ["Length of stay allowed", "How long you may remain after each entry"],
            ["Number of entries", "Single, double or multiple"],
            ["Passport expiry date", "A new passport can mean moving or re-issuing the visa"],
            ["Renewal start date", "When to begin, allowing for processing time"],
          ],
        },
      },
      {
        heading: "Two dates people confuse",
        paragraphs: [
          "A visa's validity and the length of stay it allows are separate. A visa can be valid for a year and still limit each visit to 90 days. Staying past the allowed stay is an overstay, even if the visa itself has months left. Record both.",
        ],
      },
      {
        heading: "When to start a renewal",
        paragraphs: [
          "Immigration offices publish how early they accept renewal applications and how long they take. Start as early as they allow. Family applications are often decided together, so plan around the earliest date in the household, not the latest.",
        ],
      },
      {
        heading: "Keep the documents with the dates",
        bullets: [
          "A scan of each visa and each passport's photo page.",
          "The approval letter or permit card.",
          "Proof of address, school enrollment or employment used in the application.",
          "Receipts for fees, with their reference numbers.",
        ],
        paragraphs: ["The next application will ask for most of these again."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan each visa and passport and organize them with AI. NeuVault finds each expiry date and puts every one on the same Reminders list, with the person's document behind it.",
        "Put a family's documents on one Vault Map to see them together, and set a reminder on the whole group. For renewals that take months, add your own earlier reminder on each visa.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "What is the difference between visa validity and length of stay?",
        answer:
          "Validity is the period in which you may enter. Length of stay is how long you may remain after entering. They are often different, and both are enforced.",
      },
      {
        question: "What happens to my visa when I renew my passport?",
        answer:
          "It depends on the country. Some let you travel with both the old and new passport, others need the visa transferred or re-issued. Check with the issuing authority.",
      },
      {
        question: "Do children's visas expire at the same time as their parents'?",
        answer:
          "Not always. A child's visa can be tied to a child's passport, which often has a shorter life. Record each person's dates separately.",
      },
    ],
    related: ["six-month-passport-rule", "how-early-to-renew-passport"],
  },
  {
    slug: "how-to-keep-track-of-warranties",
    title: "How to keep track of warranties",
    metaTitle: "How to Keep Track of Warranties",
    metaDescription:
      "Keep the receipt, the serial number and the end date together for everything you buy. A simple way to track warranties so a claim takes minutes.",
    topic: "Renewals",
    keyword: "warranty tracker",
    datePublished: "2026-11-30",
    cover: cover("how-to-keep-track-of-warranties", "A receipt and a warranty card for an appliance with the end date marked"),
    answer:
      "For each thing you buy, keep four items together: the receipt, the serial number, the warranty terms and the date the warranty ends. Photograph them on the day you buy it, and set a reminder a month before the end date.",
    intro:
      "A warranty is only useful if you can prove when you bought the item and that it is still covered. Most claims fail for a dull reason: the receipt is gone. Five minutes on the day of purchase fixes that.",
    sections: [
      {
        heading: "What to save for every purchase",
        bullets: [
          "The receipt or invoice, showing the date, the seller and the price.",
          "The serial or model number. It is usually on a label on the back or underside.",
          "The warranty terms: how long it lasts and what it covers.",
          "Any extended warranty or protection plan, with its own reference number.",
        ],
        paragraphs: ["Printed receipts fade within a year or two, so a photo taken the same day is the copy that will still be readable."],
      },
      {
        heading: "Work out the real end date",
        paragraphs: [
          "A warranty normally runs from the date of purchase or delivery, not from the date printed on the box. Add the warranty length to that date and write the result down.",
          "The law may give you more than the manufacturer does. In the European Union, for example, sellers must give a legal guarantee of at least two years. Your consumer protection agency's website explains what applies where you live.",
        ],
      },
      {
        heading: "A reminder a month before it ends",
        paragraphs: [
          "The month before a warranty ends is the time to test the thing properly. Run every program on the washing machine. Check the laptop battery. If something is not right, you can still claim.",
        ],
      },
      {
        heading: "Making a claim",
        steps: [
          "Find the receipt and the serial number.",
          "Read what the warranty covers and what it excludes.",
          "Contact the seller or manufacturer and describe the fault plainly.",
          "Keep a note of who you spoke to, when, and any case number.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan the receipt and the warranty card together as one document and organize it with AI. NeuVault names it, files it, and looks for the dates in it.",
        "A warranty's end date is often not printed anywhere, so set your own reminder on the document for a month before it ends. When it comes up, the receipt opens with it.",
      ],
      link: { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
    },
    faqs: [
      {
        question: "Do I need the original paper receipt for a warranty claim?",
        answer:
          "Often a clear copy or an order confirmation is accepted as proof of purchase, but sellers set their own requirements. Keep the original for expensive items.",
      },
      {
        question: "Is an extended warranty worth tracking separately?",
        answer:
          "Yes. It has its own start date, end date, provider and reference number, and it usually begins when the manufacturer's warranty ends.",
      },
      {
        question: "Should I register the product with the manufacturer?",
        answer:
          "It helps: it proves the purchase date and makes recall notices reach you. In most places it is not required for the warranty to apply.",
      },
    ],
    related: ["how-to-scan-documents-with-your-phone", "documents-that-expire-checklist"],
  },
  {
    slug: "find-and-cancel-forgotten-subscriptions",
    title: "How to find and cancel subscriptions you forgot",
    metaTitle: "How to Find and Cancel Forgotten Subscriptions",
    metaDescription:
      "Check your card statements, your phone's subscription list and your email for renewal receipts. Three places to find forgotten subscriptions and stop them.",
    topic: "Renewals",
    keyword: "forgotten subscriptions",
    datePublished: "2026-11-30",
    cover: cover("find-and-cancel-forgotten-subscriptions", "A list of monthly subscriptions with two crossed out"),
    answer:
      "Look in three places: your bank and card statements for the last twelve months, the subscriptions list in your phone's app store account, and your email for the words receipt, renewal and subscription. Cancel what you do not use, then set a reminder before each yearly renewal you keep.",
    intro:
      "Subscriptions are designed to be forgotten. A free trial becomes a monthly charge, and a yearly plan renews on a day you would never remember. Finding them all takes about half an hour, once.",
    sections: [
      {
        heading: "1. Your statements",
        paragraphs: [
          "Download twelve months of statements for every card and account. Twelve, because yearly renewals only appear once. Mark every charge that repeats, including small ones.",
        ],
      },
      {
        heading: "2. Your phone's subscription list",
        steps: [
          "On an iPhone: open Settings, tap your name, then Subscriptions.",
          "On Android: open the Play Store, tap your profile picture, then Payments and subscriptions, then Subscriptions.",
        ],
        paragraphs: ["This only shows subscriptions bought through the app store. Anything you signed up for on a website will not be here."],
      },
      {
        heading: "3. Your email",
        paragraphs: [
          "Search your inbox for receipt, renewal, subscription, trial and your plan. Most companies email a receipt for each charge, so the evidence is usually there.",
        ],
      },
      {
        heading: "Decide, then cancel properly",
        table: {
          head: ["If you", "Then"],
          rows: [
            ["Used it in the last month", "Keep it"],
            ["Cannot remember using it", "Cancel it; you can sign up again"],
            ["Use it a few times a year", "Cancel and pay for single months when you need it"],
            ["Pay monthly and use it all year", "Check whether the yearly price is lower"],
          ],
        },
        bullets: [
          "Cancel inside the service or the app store. Deleting the app does not cancel anything.",
          "Save the cancellation confirmation.",
          "Check the next statement to be sure the charge stopped.",
        ],
      },
      {
        heading: "Stop it happening again",
        paragraphs: [
          "When you start a free trial, set a reminder for two days before it ends. For yearly plans, set one a week before the renewal date so you can decide instead of being charged.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save a renewal receipt or confirmation email in NeuVault and organize it with AI. It finds the renewal date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "For yearly plans, set your own reminder on the receipt and make it repeat every year. You can also ask ChatGPT or Claude to set a standalone reminder in NeuVault, with no document needed.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Stay ahead of renewals" },
    },
    faqs: [
      {
        question: "Does deleting an app cancel the subscription?",
        answer:
          "No. The subscription continues until you cancel it in the service's account settings or in your phone's subscription list.",
      },
      {
        question: "Can I get a refund for a renewal I forgot about?",
        answer:
          "Sometimes. Ask quickly and politely; many companies refund a recent renewal, and some places give you a legal right to cancel within a set period.",
      },
      {
        question: "How do I find subscriptions I pay for through PayPal or my bank?",
        answer:
          "Look for automatic or recurring payments in the account's settings. Banks and payment services list them, and most let you stop one from there.",
      },
    ],
    related: ["how-to-track-document-expiry-dates", "home-insurance-renewal-checklist"],
  },
  {
    slug: "home-insurance-renewal-checklist",
    title: "Home insurance renewal: what to review each year",
    metaTitle: "Home Insurance Renewal: What to Review",
    metaDescription:
      "Before your home insurance renews, check the coverage amount, what you own, your deductible and what is excluded. A short yearly review that pays off.",
    topic: "Renewals",
    keyword: "home insurance renewal checklist",
    datePublished: "2026-11-30",
    cover: cover("home-insurance-renewal-checklist", "A home insurance policy with a yearly review checklist beside it"),
    answer:
      "Each year before it renews, check four things: that the coverage amount would rebuild your home at today's prices, that it covers what you now own, that you can afford the deductible, and that nothing important is excluded. Then compare the price with at least two other insurers.",
    intro:
      "Home insurance is the policy people review least, because nothing seems to change. But building costs rise, you buy things, and a policy that fit three years ago can leave a real gap today.",
    sections: [
      {
        heading: "The yearly review",
        steps: [
          "The coverage amount for the building. It should match what it would cost to rebuild, not what the home would sell for.",
          "The coverage for your belongings. Add up roughly what it would cost to replace everything, and compare.",
          "Valuable items. Jewelry, bikes, cameras and instruments often have a low limit unless listed separately.",
          "The deductible: the part of a claim you pay yourself.",
          "What is excluded. Flood and earthquake damage are commonly left out and sold separately.",
          "What has changed: a renovation, a home office, a lodger, or the home being empty for long periods.",
          "Discounts you may now qualify for, such as an alarm or new locks.",
          "The price against last year, and against other insurers.",
        ],
        image: {
          src: "/blog/policy-details.png",
          alt: "An insurance policy's summary and details in NeuVault",
          width: 1600,
          height: 1080,
          caption: "The summary tells you what the policy covers without opening the PDF.",
        },
      },
      {
        heading: "Tell your insurer about changes",
        paragraphs: [
          "An insurer prices the policy on what you told it. Building work, running a business from home, or renting out a room can all change the terms, and not mentioning them can affect a claim.",
        ],
      },
      {
        heading: "If you rent",
        paragraphs: [
          "The building is the landlord's to insure. Your belongings are yours. Renters insurance is usually inexpensive and renews yearly, so the same review applies to it.",
        ],
      },
      {
        heading: "Keep a record of what you own",
        paragraphs: [
          "A claim goes faster with proof. Walk through your home once a year and take photos or a video of each room, and keep receipts for anything expensive.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save your policy and organize it with AI. NeuVault finds the renewal date and reminds you a month, two weeks, two days and a day before, and again on the day, and its summary tells you the main terms at a glance.",
        "Set your own yearly reminder on the policy for a month before, so you have time to compare. Keep receipts and photos of valuables on the same Vault Map as the policy.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "Should my home be insured for its market value?",
        answer:
          "No. Insure the building for what it would cost to rebuild. Market value includes the land, which does not burn down.",
      },
      {
        question: "Does home insurance cover flooding?",
        answer:
          "Often not. Flood coverage is commonly excluded or sold as a separate policy. Read the exclusions section of your own policy.",
      },
      {
        question: "How often should I compare home insurance prices?",
        answer:
          "Every year at renewal. It takes less than an hour, and insurers often price new customers differently from existing ones.",
      },
    ],
    related: ["car-insurance-renewal-checklist", "how-to-keep-track-of-warranties"],
  },
  {
    slug: "track-car-registration-and-inspection-dates",
    title: "How to track car registration and inspection dates",
    metaTitle: "Track Car Registration and Inspection Dates",
    metaDescription:
      "Registration, inspection and insurance each have their own date. How to find them, what you need to renew each one, and how to get reminded in time.",
    topic: "Renewals",
    keyword: "car registration renewal reminder",
    datePublished: "2026-11-30",
    cover: cover("track-car-registration-and-inspection-dates", "A car with three dates beside it: registration, inspection and insurance"),
    answer:
      "A car usually has three dates: registration, inspection where one is required, and insurance. Write all three down, set a reminder a month before each, and keep a photo of each document on your phone.",
    intro:
      "Car paperwork is forgotten more often than almost anything else, because the dates do not line up and the reminder in the mail is easy to miss, or no longer sent. The penalties are real: fines, and in some places a car that cannot legally be on the road.",
    sections: [
      {
        heading: "The three dates",
        table: {
          head: ["Document", "How often", "What you usually need to renew"],
          rows: [
            ["Registration", "Every year or every few years", "Proof of insurance, the fee, sometimes a passed inspection"],
            ["Inspection", "Every one or two years where required", "The car, the registration, the fee"],
            ["Insurance", "Usually every year", "Your details and a payment"],
          ],
        },
        paragraphs: [
          "Rules differ a great deal between countries and states. Some require a safety or emissions inspection and some require none. Your vehicle agency's website has the rule for where the car is registered.",
        ],
      },
      {
        heading: "Where to find each date",
        bullets: [
          "Registration: on the registration document, and often on a sticker on the plate or windshield.",
          "Inspection: on the inspection certificate or sticker.",
          "Insurance: on the policy and the insurance card.",
        ],
      },
      {
        heading: "The order matters",
        paragraphs: [
          "In many places you cannot renew the registration without current insurance, and sometimes not without a passed inspection. If all three fall in the same month, do insurance first, then inspection, then registration.",
        ],
      },
      {
        heading: "If one has already lapsed",
        steps: [
          "Do not drive the car until you know the rule. Some places allow a drive to a booked inspection, and many do not.",
          "Renew online if the agency allows it.",
          "Expect a late fee, and pay it promptly. It usually grows.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan the registration, the inspection certificate and the insurance policy, and organize them with AI. NeuVault finds each date and lists them together in Reminders.",
        "It reminds you a month, two weeks, two days and a day before, and again on the day. Add your own yearly reminder to each one, so next year is covered too, and keep all three on one Vault Map for the car.",
      ],
      link: { href: "/use-cases/car-and-insurance-renewals", label: "Car, home and insurance renewals" },
    },
    faqs: [
      {
        question: "Can I drive with an expired registration?",
        answer:
          "In most places, no. It can mean a fine, and in some places the car can be towed. Check the rule where the car is registered.",
      },
      {
        question: "Do I need an inspection to renew my registration?",
        answer:
          "It depends on where you live. Some places require a passed safety or emissions inspection first, and others have no inspection at all.",
      },
      {
        question: "Will I get a reminder in the mail?",
        answer:
          "Maybe. Many agencies have moved to email or stopped sending reminders. Do not rely on one arriving.",
      },
    ],
    related: ["car-insurance-renewal-checklist", "what-happens-if-drivers-license-expires"],
  },
  {
    slug: "lease-renewal-timeline-for-renters",
    title: "Lease ending soon? A renewal timeline for renters",
    metaTitle: "Lease Ending Soon? A Timeline for Renters",
    metaDescription:
      "Start 90 days before your lease ends: read the renewal clause, decide, and give notice in writing on time. A timeline for renewing or moving out.",
    topic: "Renewals",
    keyword: "lease renewal timeline",
    datePublished: "2026-11-30",
    cover: cover("lease-renewal-timeline-for-renters", "A lease agreement with a timeline counting down ninety, sixty and thirty days"),
    answer:
      "Start 90 days before the lease ends. Read the renewal clause, decide whether to stay, and give written notice before the deadline in the lease, which is often 30 to 60 days before the end date.",
    intro:
      "The date on your lease is not the date that matters. The date that matters is the last day you can tell your landlord you are leaving. Miss it, and in many places the lease renews or rolls on, whether you meant it to or not.",
    sections: [
      {
        heading: "The timeline",
        table: {
          head: ["When", "What to do"],
          rows: [
            ["90 days before", "Read the lease: end date, notice period, and what happens if nobody acts"],
            ["75 days before", "Decide whether to stay; look at what similar homes cost now"],
            ["60 days before", "Ask the landlord for renewal terms, or give notice in writing"],
            ["30 days before", "Sign the renewal, or book movers and arrange the final inspection"],
            ["Last week", "Photograph every room, return the keys, give a forwarding address"],
          ],
        },
        paragraphs: ["Move every row earlier if your lease has a longer notice period."],
      },
      {
        heading: "Three clauses to read first",
        bullets: [
          "Notice: how many days, and whether it must be in writing or by a specific method.",
          "Renewal: whether the lease ends, renews for a full term, or continues month to month.",
          "Rent increase: how and when the landlord may raise it.",
        ],
        paragraphs: ["Tenant law differs between countries, states and cities, and it can override what the lease says. A local tenants' organization or housing agency can tell you your rights."],
      },
      {
        heading: "If you are staying",
        paragraphs: [
          "Ask for the new terms in writing and compare them with the old lease line by line. This is also the time to ask for repairs or to negotiate the rent, before you have signed.",
        ],
      },
      {
        heading: "If you are leaving",
        steps: [
          "Give notice in writing and keep proof of the date you sent it.",
          "Ask what the landlord expects for cleaning and repairs.",
          "Take dated photos of every room when you leave.",
          "Give a forwarding address for the deposit.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save your lease and organize it with AI. NeuVault finds the end date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "The notice deadline is the one to plan around, so set your own reminder on the lease for 90 days before it ends. Add it to your Planner and it becomes a task with the lease attached. You can also ask ChatGPT or Claude to find the notice clause in your own lease.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "What happens if I do nothing when my lease ends?",
        answer:
          "It depends on the lease and local law. Commonly it continues month to month, and sometimes it renews for another full term. Read the renewal clause.",
      },
      {
        question: "Does notice have to be in writing?",
        answer:
          "Most leases say so, and written notice is the only kind you can prove. Send it the way the lease specifies and keep a copy.",
      },
      {
        question: "Can my landlord raise the rent at renewal?",
        answer:
          "Usually yes, with notice, and within any limits set by local law. Ask for the new amount in writing before you decide.",
      },
    ],
    related: ["expiry-date-vs-renewal-date", "track-business-renewals-spreadsheet-or-app"],
  },
];
