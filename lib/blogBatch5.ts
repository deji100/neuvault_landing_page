import type { BlogImage, BlogPost } from "./blog";

/** Posts 36 to 45: small-business records. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

const BUSINESS_LINK = { href: "/use-cases/run-a-business", label: "Keep business licenses, permits and contracts current" };

export const blogBatch5: BlogPost[] = [
  {
    slug: "track-business-license-renewals",
    title: "How to track business license renewals",
    metaTitle: "How to Track Business License Renewals",
    metaDescription:
      "List every license and permit your business holds, who issued it and when it renews. A simple way to track business license renewals and avoid fines.",
    topic: "Business records",
    keyword: "business license renewal tracker",
    datePublished: "2026-11-30",
    cover: cover("track-business-license-renewals", "A business license with its renewal date and issuing agency noted beside it"),
    answer:
      "Make one list of every license and permit the business holds, with the issuing agency, the license number, the renewal date and one named person responsible. Set a reminder 60 days before each date. Most missed renewals happen because nobody owned the date.",
    intro:
      "A business rarely has one license. It has a general business license, a tax registration, and often several more for the trade, the premises and what it sells. They come from different agencies and renew on different days, and a lapse can mean fines or being told to stop trading.",
    sections: [
      {
        heading: "Find out what you actually hold",
        bullets: [
          "A general business license or registration.",
          "Tax registrations, such as sales tax or VAT.",
          "Trade or professional licenses for the work you do.",
          "Premises permits: health, fire, signage, occupancy.",
          "Permits for what you sell or handle, such as food, alcohol or chemicals.",
          "Vehicle and transport permits.",
        ],
        paragraphs: ["Requirements differ by country, region and city. Your local business registry or chamber of commerce can tell you what applies to your trade."],
      },
      {
        heading: "What to record for each one",
        table: {
          head: ["Field", "Why"],
          rows: [
            ["License name and number", "Every renewal form asks for it"],
            ["Issuing agency and how to renew", "Online, by mail or in person"],
            ["Renewal date", "The date printed on the license"],
            ["How often it renews", "Yearly, every two years, or other"],
            ["What must be done first", "An inspection, a tax filing, proof of insurance"],
            ["Fee", "So the payment is not a surprise"],
            ["Owner", "One named person"],
          ],
        },
      },
      {
        heading: "Watch for renewals that depend on each other",
        paragraphs: [
          "Some licenses will not renew until something else is current: an inspection passed, insurance in force, taxes filed. Note these links on the list, and start with whichever one the others are waiting for.",
        ],
      },
      {
        heading: "When the renewal notice does not come",
        paragraphs: [
          "Agencies send notices to the address on file, and many have moved to email or stopped sending them. Not receiving a notice is not accepted as a reason for renewing late. Keep your contact details up to date with each agency, and rely on your own reminders.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan or drag in each license and organize it with AI. NeuVault finds the renewal date, lists every license in Reminders by what is due first, and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Set your own reminder on each license for 60 days before, repeating every year, and add it to your Planner so the renewal is a task with the license attached.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "What happens if a business license expires?",
        answer:
          "It depends on the license and the place. Typical results are a late fee, a fine, or an order to stop the licensed activity until it is renewed.",
      },
      {
        question: "How early can I renew a business license?",
        answer:
          "Most agencies open renewals one to three months before the date. Renew as soon as the window opens.",
      },
      {
        question: "Do home-based businesses need licenses?",
        answer:
          "Often yes: a general business license at least, and sometimes a home occupation permit. Check with your local authority.",
      },
    ],
    related: ["track-business-renewals-spreadsheet-or-app", "keep-permits-current-across-locations"],
  },
  {
    slug: "contract-renewal-tracker",
    title: "A simple contract renewal tracker",
    metaTitle: "A Simple Contract Renewal Tracker",
    metaDescription:
      "Track each contract's end date, notice deadline, renewal terms and owner in one list sorted by notice deadline. A contract renewal tracker you can copy.",
    topic: "Business records",
    keyword: "contract renewal tracker",
    datePublished: "2026-11-30",
    cover: cover("contract-renewal-tracker", "A list of contracts sorted by their notice deadlines"),
    answer:
      "A contract renewal tracker is a list with one row per contract and eight columns, sorted by notice deadline. The notice deadline, not the end date, is the column that tells you when to act.",
    intro:
      "Most small businesses can name their biggest contracts and cannot say when any of them renew. The contracts are in email, the dates are on page nine, and the first sign of a renewal is an invoice. A tracker turns that into a list you can read in a minute.",
    sections: [
      {
        heading: "The columns",
        table: {
          head: ["Column", "What to put in it"],
          rows: [
            ["Contract", "Who it is with and what it is for"],
            ["Value", "What it costs or earns per year"],
            ["Start and end date", "From the contract itself"],
            ["Renewal terms", "Ends, renews automatically, or continues month to month"],
            ["Notice period", "How many days' notice to leave or change terms"],
            ["Notice deadline", "End date minus the notice period"],
            ["Owner", "The person who decides"],
            ["Where the contract is", "The file, not just a folder"],
          ],
        },
      },
      {
        heading: "Fill it in once, from the contracts",
        steps: [
          "Collect every signed contract, including ones accepted by clicking a button online.",
          "Read the term and termination clauses of each.",
          "Work out the notice deadline and write it down as a date.",
          "Sort the list by notice deadline.",
        ],
        paragraphs: ["The first pass takes an afternoon. After that, each new contract takes five minutes."],
      },
      {
        heading: "Review it on a schedule",
        paragraphs: [
          "Look at the next 90 days at the start of every month. For each contract coming up, decide one of three things: renew as it is, renegotiate, or leave. Deciding early is what gives you the option to negotiate.",
        ],
      },
      {
        heading: "What a tracker cannot do",
        bullets: [
          "It does not remind you. Pair it with alerts.",
          "It does not interpret a clause. When the wording is unclear and the contract is large, ask a lawyer.",
          "It goes stale. Update it when a contract is signed, amended or ended.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Add your contracts to NeuVault and organize them with AI. It finds renewal and end dates and lists them in Reminders with each contract behind its date, and you can ask Nova, or ChatGPT or Claude through the connector, to find the notice clause in a contract.",
        "Set your own reminder on each contract for its notice deadline, and add it to your Planner as a task. Check any date or clause the AI gives you against the contract itself.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "What should a contract renewal tracker include?",
        answer:
          "The other party, the value, start and end dates, renewal terms, notice period, notice deadline, an owner and where the contract is kept.",
      },
      {
        question: "How often should I review my contracts?",
        answer:
          "Monthly, looking 90 days ahead. That leaves room to negotiate or to give notice.",
      },
      {
        question: "Is a spreadsheet enough for tracking contracts?",
        answer:
          "For a small number, yes, as long as someone reviews it monthly and sets alerts for the notice deadlines.",
      },
    ],
    related: ["contract-notice-periods-explained", "auto-renewing-contracts-stay-in-control"],
  },
  {
    slug: "contract-notice-periods-explained",
    title: "Contract notice periods: the date that catches people",
    metaTitle: "Contract Notice Periods, Explained",
    metaDescription:
      "A notice period is how far ahead you must say you are leaving a contract. How to find it, turn it into a deadline, and give notice the right way.",
    topic: "Business records",
    keyword: "contract notice period",
    datePublished: "2026-11-30",
    cover: cover("contract-notice-periods-explained", "A contract timeline with the notice deadline marked well before the end date"),
    answer:
      "A notice period is how far ahead you must tell the other party that you are ending or not renewing a contract. Subtract it from the end date to get your notice deadline. Miss that deadline and many contracts renew for another full term.",
    intro:
      "People remember when a contract ends. Almost nobody remembers the day, weeks or months earlier, by which they had to say so. That earlier day is the real deadline, and it is written in a clause most people read once, at signing.",
    sections: [
      {
        heading: "Where to find it",
        paragraphs: [
          "Look for a section titled Term, Termination, Renewal or Cancellation. The sentence usually reads something like: either party may terminate by giving at least 60 days' written notice before the end of the current term.",
        ],
      },
      {
        heading: "Turn it into a date",
        table: {
          head: ["Contract ends", "Notice period", "Notice deadline"],
          rows: [
            ["December 31", "30 days", "December 1"],
            ["December 31", "60 days", "November 1"],
            ["December 31", "90 days", "October 2"],
            ["June 30", "3 months", "March 30"],
          ],
        },
        paragraphs: ["Count carefully, and when a day matters, give notice a week earlier than you must. Some contracts count business days, and some require notice to be received, not just sent."],
      },
      {
        heading: "Give notice the way the contract says",
        steps: [
          "Check the Notices clause for the required method: letter, email, or a form in an online account.",
          "Send it to the address or person named there.",
          "Say clearly which contract you are ending and on what date.",
          "Keep proof of the date it was sent and received.",
        ],
        paragraphs: ["A phone call to your account manager is usually not notice."],
      },
      {
        heading: "Notice is also your negotiating window",
        paragraphs: [
          "The weeks before the notice deadline are when a supplier will listen to a request for a better price or different terms. After the deadline, you have little to bargain with. Set your reminder early enough to have that conversation.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save the contract in NeuVault and organize it with AI. It finds the end or renewal date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "The notice deadline is often not written as a date, so set your own reminder on the contract for a month before that deadline. You can ask Nova, or ChatGPT or Claude through the connector, to find and quote the notice clause; read the clause yourself before you rely on it.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "What is a notice period in a contract?",
        answer:
          "The minimum time before the end of the term by which one party must tell the other it is ending or not renewing the contract.",
      },
      {
        question: "Does notice have to be in writing?",
        answer:
          "Most contracts require written notice and name the method. Follow it exactly and keep proof.",
      },
      {
        question: "What happens if I miss the notice deadline?",
        answer:
          "It depends on the contract and local law. Commonly it renews for another term. Ask the other party anyway; many will agree to end early or change terms.",
      },
    ],
    related: ["contract-renewal-tracker", "lease-renewal-timeline-for-renters"],
  },
  {
    slug: "track-certificates-of-insurance",
    title: "How to track certificates of insurance from suppliers",
    metaTitle: "How to Track Certificates of Insurance",
    metaDescription:
      "Collect a certificate of insurance from each contractor before work starts, record its expiry date, and ask for a new one before it runs out.",
    topic: "Business records",
    keyword: "certificate of insurance tracking",
    datePublished: "2026-11-30",
    cover: cover("track-certificates-of-insurance", "A certificate of insurance from a contractor with its expiry date highlighted"),
    answer:
      "Ask every contractor and supplier for a certificate of insurance before work starts, record the policy expiry date for each, and request a new certificate about 30 days before it runs out. A certificate only proves coverage up to the date printed on it.",
    intro:
      "When you hire a contractor, their insurance protects you too. If someone is hurt or something is damaged and their policy has lapsed, the claim can land on your business. A certificate of insurance is how you check, and it goes out of date every year.",
    sections: [
      {
        heading: "What a certificate of insurance is",
        paragraphs: [
          "It is a one-page summary from an insurer or broker showing that a business holds certain policies, with their limits and dates. It is evidence of coverage on the day it was issued. It is not the policy itself, and it does not promise the policy will stay in force.",
        ],
      },
      {
        heading: "What to check when one arrives",
        bullets: [
          "The name on it matches the business you are hiring.",
          "The types of coverage you asked for are there, such as general liability.",
          "The limits meet what your contract requires.",
          "The policy dates cover the whole period of the work.",
          "Your business is named where your contract requires it.",
        ],
      },
      {
        heading: "What to record",
        table: {
          head: ["Field", "Example"],
          rows: [
            ["Supplier", "Harlow Electrical"],
            ["Coverage type", "General liability"],
            ["Insurer and policy number", "From the certificate"],
            ["Expiry date", "June 30, 2027"],
            ["Request a new one on", "June 1, 2027"],
            ["Contact for renewals", "Their office manager or broker"],
          ],
        },
        paragraphs: ["One supplier may have several policies with different dates. Give each its own row."],
      },
      {
        heading: "Make it part of how you hire",
        steps: [
          "Ask for the certificate before the first day of work, not after.",
          "Put the requirement in your contract or purchase order.",
          "Thirty days before a certificate expires, ask for the renewed one.",
          "If none arrives, decide whether work continues. Write that rule down in advance.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save each certificate in NeuVault and organize it with AI. It reads the expiry date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "The month's notice gives you time to ask for a new one. Put a supplier's contract and certificates on one Vault Map to see what you hold for them at a glance.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "How long is a certificate of insurance valid?",
        answer:
          "It reflects policies that usually run for one year. Treat the policy expiry date printed on it as the end of what it proves.",
      },
      {
        question: "Who should give me the certificate?",
        answer:
          "The contractor asks their insurer or broker, who issues it. Getting it directly from the broker is the most reliable.",
      },
      {
        question: "Does a certificate guarantee the contractor is insured?",
        answer:
          "No. It shows coverage existed when it was issued. A policy can be canceled later, which is why renewals and current dates matter.",
      },
    ],
    related: ["track-business-license-renewals", "contract-renewal-tracker"],
  },
  {
    slug: "track-employee-certifications",
    title: "How to track staff certifications that expire",
    metaTitle: "How to Track Staff Certifications That Expire",
    metaDescription:
      "Keep one list of every staff certification with its expiry date and the lead time to renew it. Book the course before the reminder becomes urgent.",
    topic: "Business records",
    keyword: "employee certification tracker",
    datePublished: "2026-11-30",
    cover: cover("track-employee-certifications", "A list of staff certifications with expiry dates and training status"),
    answer:
      "Keep one list with a row for each person and each certification, showing the expiry date and how long renewal takes. Sort by date, and book refresher training at least two months ahead, because courses fill up and run on fixed days.",
    intro:
      "A first-aid certificate, a forklift license, a food hygiene course, a safety card: each belongs to one person and each has a date. When one lapses, that person may not be allowed to do the job, and you may not find out until an inspector or an insurer asks.",
    sections: [
      {
        heading: "What usually needs tracking",
        bullets: [
          "First aid and CPR.",
          "Equipment and vehicle operation, such as forklifts.",
          "Food safety and hygiene.",
          "Health and safety training required for your trade.",
          "Professional licenses the job depends on.",
          "Background or medical checks that must be repeated.",
        ],
        paragraphs: ["Which of these are legally required, and how often, depends on your country and industry. Your regulator or trade body publishes the rules."],
      },
      {
        heading: "The list",
        table: {
          head: ["Column", "Why"],
          rows: [
            ["Person", "Certifications belong to people, not to roles"],
            ["Certification", "The exact name on the certificate"],
            ["Issued by", "Who to contact to renew"],
            ["Expiry date", "From the certificate"],
            ["Lead time", "How far ahead the course must be booked"],
            ["Status", "Current, booked, or overdue"],
            ["Copy of the certificate", "Proof, when someone asks"],
          ],
        },
      },
      {
        heading: "Plan for the gaps",
        paragraphs: [
          "If only one person on a shift holds a required certificate, a lapse or a sick day leaves you uncovered. The list shows these single points quickly. Train a second person before you need them.",
        ],
      },
      {
        heading: "When people join and leave",
        steps: [
          "Collect copies of certificates on the first day.",
          "Add each to the list with its date.",
          "When someone leaves, remove their rows and check what cover you have lost.",
        ],
        paragraphs: ["Staff certificates are personal information. Keep them somewhere access is limited, and only for as long as you need them."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan each certificate and organize it with AI. NeuVault finds the expiry date and lists them all in Reminders, soonest first, and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Set your own reminder on each for two months before, to book the course. NeuVault is one person's workspace on their own devices, so it suits an owner or office manager keeping the record, not a shared system that every employee logs into.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "How long do first aid certificates last?",
        answer:
          "Commonly two or three years, depending on the country and the course. The certificate states its own expiry date.",
      },
      {
        question: "Who is responsible when a certification lapses?",
        answer:
          "Usually both: the individual holds it, and the employer is responsible for making sure required certifications are current.",
      },
      {
        question: "Should I keep copies of employees' certificates?",
        answer:
          "Yes, where the role requires the certification, and securely. Inspectors and insurers often ask to see them.",
      },
    ],
    related: ["track-professional-license-renewals", "track-business-license-renewals"],
  },
  {
    slug: "small-business-record-keeping",
    title: "What documents does a small business need to keep?",
    metaTitle: "What Documents Must a Small Business Keep?",
    metaDescription:
      "Keep formation papers and licenses permanently, tax and financial records for the years your tax office requires, and contracts until well after they end.",
    topic: "Business records",
    keyword: "small business record keeping",
    datePublished: "2026-11-30",
    cover: cover("small-business-record-keeping", "Business documents sorted into permanent, financial and contract records"),
    answer:
      "Keep formation documents, licenses and ownership records permanently. Keep tax and financial records for as long as your tax authority requires. Keep contracts, employee records and insurance policies for the length of the relationship and some years after.",
    intro:
      "A small business produces paper from its first day, and nobody tells you which of it matters. The answer is less than you fear. Most of what you must keep falls into five groups, and each has a simple rule.",
    sections: [
      {
        heading: "The five groups",
        table: {
          head: ["Group", "Examples", "Keep"],
          rows: [
            ["Formation and ownership", "Registration, articles, shareholder or partnership agreements", "Permanently"],
            ["Licenses and permits", "Business license, tax registrations, trade permits", "While valid, plus past ones for reference"],
            ["Tax and financial", "Returns, invoices, receipts, bank statements, payroll", "The years your tax authority requires"],
            ["Contracts", "Customer, supplier, lease, loan agreements", "The term, plus several years after"],
            ["People", "Employment contracts, pay records, certifications", "As employment law requires"],
          ],
        },
      },
      {
        heading: "How many years?",
        paragraphs: [
          "There is no single answer. Tax authorities set a minimum, commonly several years after the filing, and employment and company law add their own periods. Look up the rules for your country, or ask your accountant once and write the answer down.",
        ],
      },
      {
        heading: "Records people forget to keep",
        bullets: [
          "Proof of what you paid for equipment, for depreciation and resale.",
          "Insurance policies from past years. A claim can arise long after the policy ended.",
          "Emails that changed a contract's terms.",
          "Board or owner decisions, even informal ones.",
          "Proof of where customer data is stored, if privacy law applies to you.",
        ],
      },
      {
        heading: "Make it easy to keep",
        steps: [
          "Scan paper the day it arrives and store the scan by group.",
          "Keep each year's financial records together.",
          "Back up the records, with one copy away from the office.",
          "Once a year, delete or shred what has passed its required period.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Drag documents into NeuVault, import email attachments, or choose a folder for it to watch, and organize them with AI. Each document gets a title, a summary and tags and is filed in a group, and dates such as a renewal or a payment due get reminders.",
        "Files stay on your own devices, and an encrypted backup file gives you the second copy. NeuVault is a personal workspace, so it suits an owner keeping the business's records, not a shared company drive.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "How long should a small business keep records?",
        answer:
          "As long as tax, company and employment law require where you operate, commonly several years. Formation and ownership documents are kept permanently.",
      },
      {
        question: "Can a business keep records digitally?",
        answer:
          "In many countries, yes, if the copies are complete and readable. Some documents may still be needed as originals. Check your local rules.",
      },
      {
        question: "Do I need to keep receipts for small purchases?",
        answer:
          "If you claim the expense, you generally need evidence of it. A clear scan with the date, seller and amount is the usual standard.",
      },
    ],
    related: ["which-paper-documents-to-keep", "organize-receipts-for-tax-time"],
  },
  {
    slug: "track-domain-and-software-renewals",
    title: "How to track domain and software renewals",
    metaTitle: "How to Track Domain and Software Renewals",
    metaDescription:
      "List every domain, hosting plan and software subscription with its renewal date, price and the account that owns it. Losing a domain is hard to undo.",
    topic: "Business records",
    keyword: "domain renewal reminder",
    datePublished: "2026-11-30",
    cover: cover("track-domain-and-software-renewals", "A domain name with its renewal date and a list of software subscriptions"),
    answer:
      "Keep one list of every domain, hosting plan and paid software account, with the renewal date, the price, the login that owns it and the card it charges. Turn on automatic renewal for domains, and still set a reminder, because automatic renewal fails when a card expires.",
    intro:
      "A lapsed domain takes your website and your email down on the same day. A lapsed software plan can lock a team out of its own work. These renewals are small amounts on forgotten cards in accounts set up by someone who may have left.",
    sections: [
      {
        heading: "What to list",
        table: {
          head: ["Column", "Why it matters"],
          rows: [
            ["Service", "Domain, hosting, email, design tools, accounting, and so on"],
            ["Renewal date and price", "So nothing renews unnoticed"],
            ["Renews automatically?", "Yes or no"],
            ["Account owner", "The login email, and who controls it"],
            ["Card on file", "Cards expire and get replaced"],
            ["Who uses it", "So you can ask before canceling"],
          ],
        },
      },
      {
        heading: "Domains deserve extra care",
        bullets: [
          "Turn on automatic renewal at the registrar.",
          "Keep the registrar account in the business's name, with an email address that will outlive any one employee.",
          "Keep contact details current. Expiry warnings go to that address.",
          "Consider renewing for several years at a time.",
        ],
        paragraphs: ["If a domain does lapse, most registrars allow a period to get it back, often at a higher fee. After that, anyone can register it."],
      },
      {
        heading: "Software: review before it renews",
        paragraphs: [
          "Annual software plans are where money leaks. A month before each renewal, check how many people actually use it and whether the plan still fits. Cutting unused seats before the date is easy; getting a refund after it is not.",
        ],
      },
      {
        heading: "The card problem",
        paragraphs: [
          "When a company card is replaced, every automatic renewal tied to it starts failing. Use the list to update the new card everywhere in one sitting, starting with the domains.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save renewal receipts and invoices in NeuVault and organize them with AI. It finds the renewal date on each and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "For a review a month ahead, set your own reminder on the receipt and make it repeat every year. You can also ask ChatGPT or Claude, through the connector, to set a standalone reminder in NeuVault with no document at all.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "What happens if my domain expires?",
        answer:
          "Your website and email stop working. Registrars usually allow a period to renew late, often for a higher fee, before the domain is released.",
      },
      {
        question: "Is automatic renewal enough for a domain?",
        answer:
          "It helps, but it fails if the card has expired or the account email is no longer checked. Keep a reminder as well.",
      },
      {
        question: "How do I find all the software my business pays for?",
        answer:
          "Go through twelve months of card and bank statements and note every recurring charge. Yearly plans only appear once.",
      },
    ],
    related: ["find-and-cancel-forgotten-subscriptions", "which-bills-renew-automatically"],
  },
  {
    slug: "freelancer-contracts-and-invoices",
    title: "How freelancers can keep contracts and invoices in order",
    metaTitle: "Freelancers: Keep Contracts and Invoices in Order",
    metaDescription:
      "Keep one folder per client with the contract, every invoice and proof of payment, and number invoices in order. A simple system for freelancers.",
    topic: "Business records",
    keyword: "freelancer document organization",
    datePublished: "2026-11-30",
    cover: cover("freelancer-contracts-and-invoices", "A client folder holding a contract, invoices and payment records"),
    answer:
      "Keep one folder per client holding the contract, every invoice and proof of each payment. Number your invoices in sequence, record the due date for each, and check once a week for anything unpaid. That is the whole system.",
    intro:
      "Freelancers do not lose track of work. They lose track of paper: the signed version of the contract, which invoices were paid, what the client agreed to in an email in March. It costs real money, in late payments chased too late and in expenses never claimed.",
    sections: [
      {
        heading: "One folder per client",
        bullets: [
          "The signed contract or statement of work, and any later changes.",
          "Every invoice, as the PDF you sent.",
          "Proof of payment, or a note of the date it arrived.",
          "Emails that agreed a price, a deadline or a change in scope.",
          "Final files or a note of where they are.",
        ],
      },
      {
        heading: "Invoices: four things to get right",
        table: {
          head: ["Do this", "Because"],
          rows: [
            ["Number them in sequence", "Tax authorities expect it, and gaps raise questions"],
            ["State the due date as a date", "Net 30 invites confusion; March 30 does not"],
            ["Name the file with number, client and date", "You will search for it later"],
            ["Record when it was paid", "So you know what is still owed"],
          ],
        },
      },
      {
        heading: "A weekly ten minutes",
        steps: [
          "List invoices past their due date.",
          "Send a short, polite reminder for each.",
          "File the week's receipts and expenses.",
          "Note any contract ending in the next 60 days.",
        ],
      },
      {
        heading: "Dates worth a reminder",
        bullets: [
          "Each invoice's due date.",
          "The end date of every contract or retainer.",
          "Tax filing and payment dates.",
          "Renewals for insurance, software and your domain.",
        ],
        paragraphs: ["What you must keep for tax, and for how long, depends on where you are registered. Check with your tax authority or an accountant."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Add contracts and invoices to NeuVault and organize them with AI. Each gets a title, a summary and tags, and payment due dates and contract end dates get reminders, with the document behind each one.",
        "Put a client's contract, invoices and notes on one Vault Map, record client calls on your own device without a bot, and send the action items to your Planner. Files stay on your device.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "How should freelancers number invoices?",
        answer:
          "In one unbroken sequence, such as 2027-001, 2027-002. Never reuse or skip a number.",
      },
      {
        question: "How long should I keep client contracts?",
        answer:
          "For the length of the work and several years after, in case of a dispute or a tax question. The exact period depends on local law.",
      },
      {
        question: "What should I do about a late invoice?",
        answer:
          "Send a brief reminder the day after the due date, with the invoice attached. Most late payments are oversights, and a prompt nudge resolves them.",
      },
    ],
    related: ["small-business-record-keeping", "contract-notice-periods-explained"],
  },
  {
    slug: "auto-renewing-contracts-stay-in-control",
    title: "Auto-renewing contracts: how to stay in control",
    metaTitle: "Auto-Renewing Contracts: Stay in Control",
    metaDescription:
      "An auto-renewal clause extends a contract unless you cancel in time. How to spot one, what to negotiate before signing, and how to cancel properly.",
    topic: "Business records",
    keyword: "auto renewal contract",
    datePublished: "2026-11-30",
    cover: cover("auto-renewing-contracts-stay-in-control", "A contract with a renewal loop and a cancel-by date marked"),
    answer:
      "An auto-renewing contract continues for a new term unless one side cancels before a deadline. To stay in control, find that deadline in every contract you sign, set a reminder well before it, and negotiate the clause before signing rather than after.",
    intro:
      "Automatic renewal is not a trick. It keeps services running without paperwork every year. It becomes a problem only when the cancellation window passes unnoticed and you are tied to another year of something you meant to change or leave.",
    sections: [
      {
        heading: "How to spot the clause",
        paragraphs: [
          "Look in the Term or Renewal section for wording such as: this agreement renews automatically for successive one-year terms unless either party gives notice at least 60 days before the end of the then-current term. Online services often put it in the terms you accept by clicking.",
        ],
      },
      {
        heading: "Three numbers to take from it",
        table: {
          head: ["Number", "What it tells you"],
          rows: [
            ["Length of each renewal term", "How long you are committed if you miss the window"],
            ["Notice period", "How early you must cancel"],
            ["Price change on renewal", "Whether the price can rise, and by how much"],
          ],
        },
      },
      {
        heading: "What to ask for before you sign",
        bullets: [
          "A shorter renewal term, such as month to month after the first year.",
          "A shorter notice period.",
          "A reminder from the supplier before the window closes.",
          "A cap on price increases at renewal.",
          "The right to cancel if the price rises.",
        ],
        paragraphs: ["Suppliers agree to these more often than people expect, but only before the contract is signed."],
      },
      {
        heading: "Canceling properly",
        steps: [
          "Follow the method in the contract: a letter, an email to a named address, or a form.",
          "Send it before the deadline, with a few days to spare.",
          "Ask for written confirmation.",
          "Check that the next charge does not go through.",
        ],
        paragraphs: ["Many countries and states have rules about automatic renewals, especially for consumers and small businesses. If you were renewed without the notice the law requires, it is worth asking for it to be reversed."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save the contract in NeuVault and organize it with AI. It finds the renewal date and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "Because the cancel-by date comes earlier and is rarely written as a date, set your own reminder on the contract for a month before it, repeating each term. Add it to your Planner and the decision becomes a task with the contract attached.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "What is an auto-renewal clause?",
        answer:
          "A term that extends a contract for another period automatically unless one party gives notice by a set deadline.",
      },
      {
        question: "Can I cancel after a contract has auto-renewed?",
        answer:
          "Sometimes. Ask promptly; some suppliers allow it, and local law may give you the right if required notice was not given.",
      },
      {
        question: "Are auto-renewal clauses legal?",
        answer:
          "Generally yes, but many places set conditions, such as clear disclosure and a reminder before renewal. The rules differ by country and state.",
      },
    ],
    related: ["contract-notice-periods-explained", "contract-renewal-tracker"],
  },
  {
    slug: "keep-permits-current-across-locations",
    title: "How to keep permits current across several locations",
    metaTitle: "Keep Permits Current Across Several Locations",
    metaDescription:
      "Each location has its own permits, agencies and dates. Keep one list sorted by date with a column for location, and one owner per site.",
    topic: "Business records",
    keyword: "permit renewal tracking",
    datePublished: "2026-11-30",
    cover: cover("keep-permits-current-across-locations", "Three business locations, each with its own permits and renewal dates"),
    answer:
      "Keep one list for the whole business, with a column for location, sorted by renewal date. Give each site one named person responsible for its permits, and review the list together every month. A separate list for each site is how renewals get missed.",
    intro:
      "Opening a second location roughly doubles your permits, and they do not line up. A different city has different rules, different agencies and different dates, and the manager who knew the first site's routine has never dealt with the second's.",
    sections: [
      {
        heading: "Why multiple sites are harder",
        bullets: [
          "The same permit has a different name and agency in each place.",
          "Renewal dates follow when each site opened, not the calendar.",
          "Inspections are scheduled per site.",
          "Notices are mailed to the site, where nobody is watching for them.",
        ],
      },
      {
        heading: "One list, with a location column",
        table: {
          head: ["Location", "Permit", "Agency", "Renews", "Owner"],
          rows: [
            ["Main Street", "Health permit", "City health department", "March 31", "Dana"],
            ["Main Street", "Fire inspection", "Fire marshal", "June 15", "Dana"],
            ["Riverside", "Health permit", "County health department", "August 1", "Lee"],
            ["Riverside", "Sign permit", "City planning", "October 10", "Lee"],
            ["Both", "Business license", "State registry", "December 31", "Owner"],
          ],
        },
        paragraphs: ["Sorted by the Renews column, the whole business's next deadlines are the top five rows."],
      },
      {
        heading: "Agree who does what",
        steps: [
          "The site owner gathers what the renewal needs and books inspections.",
          "One person centrally checks the list each month and chases anything not started.",
          "Renewal notices from every site are forwarded to that central person.",
          "A copy of each renewed permit is filed and the list updated the same day.",
        ],
      },
      {
        heading: "Before you open the next site",
        paragraphs: [
          "Ask the local authority for the full list of permits a business of your type needs there, and add them to the list with their first renewal dates before opening day. It is far easier than discovering them one at a time.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan each permit and organize it with AI. NeuVault finds the renewal dates and puts every site's permits on one Reminders list, soonest first, reminding you a month, two weeks, two days and a day before, and again on the day.",
        "Group each location's permits on its own Vault Map, and set your own earlier reminders for anything that needs an inspection. NeuVault is one person's workspace, so it fits the person keeping the central list rather than a login for every site manager.",
      ],
      link: BUSINESS_LINK,
    },
    faqs: [
      {
        question: "Do I need separate permits for each location?",
        answer:
          "Usually yes for premises-based permits such as health, fire and signage. Some registrations cover the whole business. Check with each local authority.",
      },
      {
        question: "Who should be responsible for permits at each site?",
        answer:
          "One named person per site, with one person centrally checking that every renewal is on track.",
      },
      {
        question: "How do I find out which permits a new location needs?",
        answer:
          "Ask the city or county business licensing office. Many publish a checklist by business type.",
      },
    ],
    related: ["track-business-license-renewals", "track-business-renewals-spreadsheet-or-app"],
  },
];
