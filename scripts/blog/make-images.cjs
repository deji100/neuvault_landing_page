// Builds the blog's images: one cover per post, the scan-tips graphic, and three pictures of
// the real app taken from the site's own demo bundles (fictional sample data only).
//
//   NODE_PATH=<folder containing playwright-core> node scripts/blog/make-images.cjs
//
// Needs Google Chrome and, for the app pictures, the site running on http://localhost:3000.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const site = path.resolve(__dirname, "../..");
const out = path.join(site, "public/blog");
const font = (name) => "file://" + path.join(site, "app/fonts", name);
const logo = "file://" + path.join(site, "public/logo.png");

/** A lucide icon as inline SVG, read from the installed package so it matches the site's icons. */
function icon(name, size, color) {
  const source = fs.readFileSync(path.join(site, "node_modules/lucide-react/dist/esm/icons", name + ".js"), "utf8");
  const body = source.slice(source.indexOf("__iconNode"), source.indexOf("createLucideIcon(", source.indexOf("__iconNode")));
  const nodes = [...body.matchAll(/\[\s*"(\w+)",\s*\{([^}]*)\}/g)].map(([, tag, attrs]) => {
    const pairs = [...attrs.matchAll(/(\w+):\s*"([^"]*)"/g)].filter(([, key]) => key !== "key").map(([, key, value]) => `${key}="${value}"`).join(" ");
    return `<${tag} ${pairs}/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${nodes.join("")}</svg>`;
}

const base = `
@font-face{font-family:Bricolage;src:url(${font("bricolage-grotesque-latin.woff2")});font-weight:200 800}
@font-face{font-family:Instrument;src:url(${font("instrument-sans-latin.woff2")});font-weight:400 700}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#050507;color:#f5f5f7;font-family:Instrument,system-ui,sans-serif}
.bg{position:absolute;inset:0;background:radial-gradient(46rem 30rem at 86% 20%,rgba(10,132,255,.30),transparent 68%),radial-gradient(34rem 26rem at 8% 100%,rgba(94,92,230,.22),transparent 70%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(60rem 34rem at 70% 40%,#000,transparent 75%)}`;

const covers = [
  { slug: "how-early-to-renew-passport", topic: "Expiry dates", title: "How early should you renew your passport?", icon: "id-card", chip: "Expires 15 Sep 2027", note: "Renew 9 to 12 months before", rows: ["Passport", "Visa", "Driver's license"] },
  { slug: "how-to-track-document-expiry-dates", topic: "Expiry dates", title: "How to keep track of document expiry dates", icon: "calendar-clock", chip: "3 dates coming up", note: "One list, sorted by date", rows: ["Passport · Sep 2027", "Car insurance · Feb 2027", "Lease · Jun 2027"] },
  { slug: "car-insurance-renewal-checklist", topic: "Renewals", title: "Car insurance renewal checklist: 8 things to check first", icon: "car", chip: "Renews 3 Feb 2027", note: "Start 3 to 4 weeks before", rows: ["Price against last year", "Your details", "Deductible and coverage"] },
  { slug: "how-to-scan-documents-with-your-phone", topic: "Paperwork", title: "How to scan documents with your phone", icon: "scan-line", chip: "Saved as one PDF", note: "No scanner needed", rows: ["Flat page", "Even light", "Check the small text"] },
  { slug: "track-business-renewals-spreadsheet-or-app", topic: "Business records", title: "Tracking business renewals: spreadsheet or app?", icon: "briefcase-business", chip: "Notice due 1 Apr 2027", note: "The date that catches people", rows: ["Business license", "Insurance certificate", "Supplier contract"] },
  { slug: "what-happens-if-drivers-license-expires", topic: "Expiry dates", title: "What happens if your driver's license expires?", icon: "id-card", chip: "Expired yesterday", note: "Renew before you drive again", rows: ["Driving", "Insurance", "Using it as ID"] },
  { slug: "six-month-passport-rule", topic: "Expiry dates", title: "The six-month passport rule, explained", icon: "plane", chip: "Valid 6 months after arrival", note: "Checked before you board", rows: ["Arrive June 1", "Valid until Dec 1", "Or renew first"] },
  { slug: "documents-that-expire-checklist", topic: "Expiry dates", title: "Which documents expire? A checklist for adults", icon: "list-checks", chip: "10 documents with dates", note: "And the ones that never expire", rows: ["Passport and ID", "License and registration", "Insurance and warranties"] },
  { slug: "expiry-date-vs-renewal-date", topic: "Expiry dates", title: "Expiry date, renewal date, issue date: what each means", icon: "calendar-days", chip: "Renewal date: act by this day", note: "The one to put in your calendar", rows: ["Issue date", "Effective date", "Expiry date"] },
  { slug: "track-visa-expiry-dates-for-your-family", topic: "Expiry dates", title: "How to track visa expiry dates for your family", icon: "users", chip: "4 visas, 4 dates", note: "One row per person", rows: ["Valid until", "Length of stay", "Passport it is tied to"] },
  { slug: "how-to-keep-track-of-warranties", topic: "Renewals", title: "How to keep track of warranties", icon: "shield-check", chip: "Warranty ends 12 Mar 2028", note: "Test it a month before", rows: ["Receipt", "Serial number", "Warranty terms"] },
  { slug: "find-and-cancel-forgotten-subscriptions", topic: "Renewals", title: "How to find and cancel subscriptions you forgot", icon: "credit-card", chip: "Renews in 7 days", note: "Decide before you are charged", rows: ["Card statements", "Phone subscription list", "Email receipts"] },
  { slug: "home-insurance-renewal-checklist", topic: "Renewals", title: "Home insurance renewal: what to review each year", icon: "house", chip: "Renews 18 May 2027", note: "Review a month before", rows: ["Rebuild cost", "What you own", "What is excluded"] },
  { slug: "track-car-registration-and-inspection-dates", topic: "Renewals", title: "How to track car registration and inspection dates", icon: "car-front", chip: "3 dates for one car", note: "Insurance, inspection, registration", rows: ["Registration", "Inspection", "Insurance"] },
  { slug: "lease-renewal-timeline-for-renters", topic: "Renewals", title: "Lease ending soon? A renewal timeline for renters", icon: "key-round", chip: "Notice due in 60 days", note: "Start 90 days before the end", rows: ["Read the renewal clause", "Decide", "Give notice in writing"] },
  { slug: "childrens-passport-renewal", topic: "Expiry dates", title: "Children's passports: how long they last and when to renew", icon: "baby", chip: "Valid 5 years, not 10", note: "A new application each time", rows: ["New photo", "Parent's consent", "Start 12 months before"] },
  { slug: "expired-id-card-what-to-do", topic: "Expiry dates", title: "What to do when your ID card has already expired", icon: "id-card", chip: "Expired: renew now", note: "Use your passport meanwhile", rows: ["Book the appointment", "New photo", "Old card and proof of address"] },
  { slug: "track-professional-license-renewals", topic: "Expiry dates", title: "How to track professional license renewals", icon: "badge-check", chip: "Education hours due first", note: "The deadline before the deadline", rows: ["Expiry date", "Renewal window", "Hours completed"] },
  { slug: "document-expiration-reminders", topic: "Expiry dates", title: "How to get reminders before documents expire", icon: "bell-ring", chip: "Two reminders per document", note: "One to start, one as a safety net", rows: ["Passport: 9 to 12 months", "Insurance: 4 weeks", "Contract: before notice"] },
  { slug: "track-documents-for-elderly-parents", topic: "Expiry dates", title: "How to track expiry dates for elderly parents", icon: "heart-handshake", chip: "One list, with their permission", note: "Set up in one visit", rows: ["Identity", "Health coverage", "Income and home"] },
  { slug: "which-bills-renew-automatically", topic: "Renewals", title: "Which bills renew automatically, and which do not", icon: "refresh-cw", chip: "Decide before the deadline", note: "Or act before it lapses", rows: ["Subscriptions: automatic", "Insurance: usually", "Passports: never"] },
  { slug: "household-renewal-calendar", topic: "Renewals", title: "A yearly calendar of household renewals", icon: "calendar-range", chip: "15 to 25 renewals a year", note: "Review every three months", rows: ["List everything", "Place it in its start month", "Review each quarter"] },
  { slug: "renewal-reminder-app-what-to-look-for", topic: "Renewals", title: "Renewal reminder apps: what to look for", icon: "app-window", chip: "Six things to check", note: "Before price and looks", rows: ["Finds the date for you", "Reminds you early", "Keeps the document attached"] },
  { slug: "which-paper-documents-to-keep", topic: "Paperwork", title: "Which paper documents should you keep?", icon: "archive", chip: "Keep, keep for now, shred", note: "Scan before you shred", rows: ["Forever: certificates", "While active: policies", "For years: tax records"] },
  { slug: "organize-receipts-for-tax-time", topic: "Paperwork", title: "How to organize receipts for tax time", icon: "receipt", chip: "Captured the same day", note: "Ten minutes a month", rows: ["Photograph it", "Pick a category", "Check monthly"] },
  { slug: "go-paperless-at-home", topic: "Paperwork", title: "How to go paperless at home in a weekend", icon: "inbox", chip: "Saturday sort, Sunday scan", note: "Then stop paper at the source", rows: ["Keep the original", "Scan then shred", "Shred now"] },
  { slug: "how-to-name-scanned-files", topic: "Paperwork", title: "How to name scanned files so you can find them", icon: "tag", chip: "2027-03-14 Electricity bill", note: "Date, what it is, who it is from", rows: ["Year-month-day first", "Plain words", "One document per file"] },
  { slug: "back-up-scanned-documents", topic: "Paperwork", title: "How to back up scanned documents safely", icon: "hard-drive", chip: "3 copies, 2 kinds, 1 away", note: "And encrypt what leaves home", rows: ["The copy you use", "An external drive", "Cloud storage"] },
  { slug: "scan-multiple-pages-into-one-pdf", topic: "Paperwork", title: "How to scan a multi-page document into one PDF", icon: "files", chip: "10 pages, 1 file", note: "Keep scanning, save once", rows: ["Page 1", "Page 2", "Page 3"] },
  { slug: "folder-structure-for-personal-documents", topic: "Paperwork", title: "A folder structure for personal documents that lasts", icon: "folder-tree", chip: "Two levels deep, no more", note: "Plus one Inbox", rows: ["Identity", "Money", "Home and Health"] },
  { slug: "what-is-ocr", topic: "Paperwork", title: "What is OCR, and why does it matter for scans?", icon: "scan-text", chip: "A picture becomes text", note: "Searchable and copyable", rows: ["Printed text: reliable", "Handwriting: check it", "Faded receipts: rescan"] },
  { slug: "organize-medical-records-at-home", topic: "Paperwork", title: "How to organize medical records at home", icon: "heart-pulse", chip: "One set per person", note: "A one-page summary on top", rows: ["Tests and results", "Vaccinations", "Prescriptions"] },
  { slug: "residence-permit-renewal-reminder", topic: "Expiry dates", title: "Residence permit renewal: how to never miss the date", icon: "file-badge", chip: "Apply when the window opens", note: "Not near the expiry date", rows: ["Expiry date", "Renewal window", "Passport expiry"] },
  { slug: "international-driving-permit-validity", topic: "Expiry dates", title: "International driving permit: how long it lasts", icon: "globe", chip: "Usually valid 1 year", note: "Only with your own license", rows: ["Permit expiry", "License expiry", "Get it before you leave"] },
  { slug: "travel-insurance-expiry-what-to-check", topic: "Renewals", title: "Travel insurance: when it ends and what to check", icon: "plane-takeoff", chip: "Trip limit: 45 days", note: "Three dates to check", rows: ["Coverage starts", "Coverage ends", "Longest single trip"] },
  { slug: "track-business-license-renewals", topic: "Business records", title: "How to track business license renewals", icon: "store", chip: "Renews 31 Dec 2027", note: "Remind yourself 60 days before", rows: ["License number", "Issuing agency", "One named owner"] },
  { slug: "contract-renewal-tracker", topic: "Business records", title: "A simple contract renewal tracker", icon: "file-pen-line", chip: "Sorted by notice deadline", note: "Eight columns, one row each", rows: ["Supplier contract", "Office lease", "Software agreement"] },
  { slug: "contract-notice-periods-explained", topic: "Business records", title: "Contract notice periods: the date that catches people", icon: "timer", chip: "Notice due 1 Nov", note: "For a contract ending 31 Dec", rows: ["Find the clause", "Subtract the notice period", "Give notice in writing"] },
  { slug: "track-certificates-of-insurance", topic: "Business records", title: "How to track certificates of insurance from suppliers", icon: "shield", chip: "Expires 30 Jun 2027", note: "Ask for a new one 30 days before", rows: ["Supplier", "Coverage and limits", "Policy dates"] },
  { slug: "track-employee-certifications", topic: "Business records", title: "How to track staff certifications that expire", icon: "award", chip: "First aid: expires in 2 months", note: "Book the course now", rows: ["Person", "Certification", "Expiry date"] },
  { slug: "small-business-record-keeping", topic: "Business records", title: "What documents does a small business need to keep?", icon: "folder-archive", chip: "Five groups of records", note: "Each with one simple rule", rows: ["Formation and licenses", "Tax and financial", "Contracts and people"] },
  { slug: "track-domain-and-software-renewals", topic: "Business records", title: "How to track domain and software renewals", icon: "server", chip: "Domain renews in 30 days", note: "Auto-renew, and a reminder too", rows: ["Domain and hosting", "Software plans", "The card on file"] },
  { slug: "freelancer-contracts-and-invoices", topic: "Business records", title: "How freelancers can keep contracts and invoices in order", icon: "laptop", chip: "Invoice 2027-014 due 30 Mar", note: "One folder per client", rows: ["Signed contract", "Every invoice", "Proof of payment"] },
  { slug: "auto-renewing-contracts-stay-in-control", topic: "Business records", title: "Auto-renewing contracts: how to stay in control", icon: "repeat", chip: "Cancel by 1 Nov", note: "Or it renews for another year", rows: ["Renewal term", "Notice period", "Price change"] },
  { slug: "keep-permits-current-across-locations", topic: "Business records", title: "How to keep permits current across several locations", icon: "map-pin", chip: "One list, every site", note: "Sorted by renewal date", rows: ["Main Street: health permit", "Riverside: sign permit", "Both: business license"] },
  { slug: "record-zoom-meeting-without-a-bot", topic: "Meeting notes", title: "How to record a Zoom meeting without a bot", icon: "video", chip: "No notetaker in the list", note: "Two ways to do it", rows: ["Zoom's Record button", "A notetaker bot", "Recording on your device"] },
  { slug: "record-google-meet-without-a-bot", topic: "Meeting notes", title: "How to record a Google Meet call without a bot", icon: "monitor", chip: "No Record button? Here is why", note: "And what to use instead", rows: ["Workspace plan needed", "Host or co-host only", "Or record on your device"] },
  { slug: "record-teams-meeting-without-a-bot", topic: "Meeting notes", title: "How to record a Teams meeting without a bot", icon: "users-round", chip: "Guests cannot press Record", note: "What works when it is turned off", rows: ["Teams recording", "Ask the organizer", "Record on your device"] },
  { slug: "turn-meeting-notes-into-tasks", topic: "Meeting notes", title: "How to turn meeting notes into tasks", icon: "list-todo", chip: "A verb, an owner, a date", note: "Moved the same day", rows: ["Sam: draft pricing copy by Fri", "Dana: email the quote by Wed", "Lee: budget sign-off by the 15th"] },
  { slug: "do-you-have-to-tell-people-you-are-recording", topic: "Meeting notes", title: "Do you have to tell people you are recording a meeting?", icon: "scale", chip: "Tell everyone, every time", note: "The rule that works everywhere", rows: ["One-party consent", "All-party consent", "Workplace policy"] },
  { slug: "take-notes-while-leading-a-meeting", topic: "Meeting notes", title: "How to take meeting notes when you run the meeting", icon: "pen-line", chip: "Do not try to do both", note: "Three things worth writing down", rows: ["Decisions", "Actions with owners", "Dates and open questions"] },
  { slug: "what-a-meeting-summary-should-include", topic: "Meeting notes", title: "What should a meeting summary include?", icon: "file-text", chip: "Five parts, one screen", note: "Readable by someone who missed it", rows: ["Decisions", "Actions, owners, dates", "Open questions and next"] },
  { slug: "record-in-person-meeting-on-your-phone", topic: "Meeting notes", title: "How to record an in-person meeting on your phone", icon: "smartphone", chip: "Center of the table, mic up", note: "Test for ten seconds first", rows: ["Do Not Disturb on", "Away from fans and vents", "Tell the room"] },
  { slug: "how-to-transcribe-a-voice-memo", topic: "Meeting notes", title: "How to transcribe a voice memo", icon: "audio-lines", chip: "12 minutes of audio, as text", note: "Skim it, search it, keep it", rows: ["Your phone's recorder", "Or upload the audio", "Check names and numbers"] },
  { slug: "how-to-follow-up-after-a-meeting", topic: "Meeting notes", title: "How to follow up after a meeting so things happen", icon: "send", chip: "Send it within 24 hours", note: "Check in halfway", rows: ["Decisions", "Each action, owner and date", "Next meeting"] },
  { slug: "evernote-alternatives-how-to-choose", topic: "Switching apps", title: "Evernote alternatives: how to choose one", icon: "arrow-right-left", chip: "Pick by what you used it for", note: "Six options compared", rows: ["A big text archive", "Clipping and scans", "Documents with dates"] },
  { slug: "how-to-move-notes-out-of-evernote", topic: "Switching apps", title: "How to move your notes out of Evernote", icon: "package-open", chip: "Export, test, then move", note: "Keep your own copy first", rows: ["Export each notebook", "Test one in the new app", "Delete nothing yet"] },
  { slug: "notion-or-a-local-first-notes-app", topic: "Switching apps", title: "Notion or a local-first notes app?", icon: "split", chip: "Cloud or your own device", note: "Two ideas, both reasonable", rows: ["Teams and databases", "Personal and offline", "Or one of each"] },
  { slug: "what-local-first-means", topic: "Switching apps", title: "What does local-first mean?", icon: "cloud-off", chip: "Your device holds the real copy", note: "The cloud is optional", rows: ["Works with no connection", "Your files stay with you", "Backup is your job"] },
  { slug: "obsidian-alternatives-with-less-setup", topic: "Switching apps", title: "Obsidian alternatives for people who want less setup", icon: "sliders-horizontal", chip: "Less tinkering, more notes", note: "What you keep, what you give up", rows: ["Local storage", "A visual map", "No plugins to manage"] },
  { slug: "apple-notes-alternatives-for-windows-and-android", topic: "Switching apps", title: "Apple Notes alternatives for Windows and Android", icon: "monitor-smartphone", chip: "No Windows or Android app", note: "Notes apps that run everywhere", rows: ["Mac and iPhone", "Windows", "Android"] },
  { slug: "otter-alternatives-without-a-bot", topic: "Switching apps", title: "Otter alternatives that do not join your calls", icon: "mic", chip: "Nothing joins the meeting", note: "Recorded from your own device", rows: ["Keeps the audio?", "Cloud or your device?", "Calls and in-person?"] },
  { slug: "how-to-choose-a-notes-app", topic: "Switching apps", title: "How to choose a notes app you will not outgrow", icon: "compass", chip: "Six questions before features", note: "Run the exit test first", rows: ["Where do notes live?", "How do I get them out?", "Does it work offline?"] },
  { slug: "notes-apps-that-work-offline", topic: "Switching apps", title: "Notes apps that work offline", icon: "wifi-off", chip: "Try it in airplane mode", note: "Two very different kinds of offline", rows: ["Open an old note", "Edit and search", "Reconnect and check"] },
  { slug: "how-to-export-notes-to-pdf-or-word", topic: "Switching apps", title: "How to export your notes to PDF or Word", icon: "file-output", chip: "Print, then Save as PDF", note: "Works in almost every app", rows: ["PDF to send", "Word to edit", "Markdown to move"] },
  { slug: "let-chatgpt-read-your-documents", topic: "AI and your files", title: "How to let ChatGPT read your own documents", icon: "message-square-text", chip: "Three ways to show it a file", note: "Upload, project or connector", rows: ["Upload into the chat", "Keep files in a project", "Connect another app"] },
  { slug: "connect-claude-to-your-files", topic: "AI and your files", title: "How to connect Claude to your files", icon: "plug", chip: "Settings, then Connectors", note: "Stop uploading the same files", rows: ["Attach to a chat", "Add to a project", "Add a connector"] },
  { slug: "what-is-an-mcp-connector", topic: "AI and your files", title: "What is an MCP connector, in plain words?", icon: "puzzle", chip: "One plug, any AI app", note: "Model Context Protocol", rows: ["Reading", "Acting", "Saving"] },
  { slug: "is-it-safe-to-give-ai-your-documents", topic: "AI and your files", title: "Is it safe to give AI your documents?", icon: "shield-alert", chip: "Three things to check first", note: "Before you upload", rows: ["Is it used for training?", "How long is it kept?", "Who can see it?"] },
  { slug: "ask-ai-about-a-pdf-what-leaves-your-computer", topic: "AI and your files", title: "How to ask AI about a PDF, and what leaves your computer", icon: "file-search", chip: "Whole file, part, or nothing", note: "Three ways compared", rows: ["Upload: the whole file", "Connector: what it reads", "Local model: nothing"] },
  { slug: "set-reminders-by-talking-to-chatgpt", topic: "AI and your files", title: "How to set reminders by talking to ChatGPT", icon: "bell-plus", chip: "Remind me on March 1", note: "Always have it read back", rows: ["Give the full date", "Say what to do", "Say if it repeats"] },
  { slug: "what-ai-can-and-cannot-do-with-your-files", topic: "AI and your files", title: "What AI can and cannot do with your files", icon: "bot", chip: "Reads fast, guesses sometimes", note: "Check figures and dates", rows: ["Good: summaries", "Good: finding a clause", "Careful: exact numbers"] },
  { slug: "how-ai-finds-dates-in-documents", topic: "AI and your files", title: "How AI finds dates in documents", icon: "calendar-search", chip: "Renewal date: 3 Feb 2027", note: "One date of four needs action", rows: ["Issue date: background", "Cover ends: act", "Past payment: background"] },
  { slug: "get-ai-to-organize-your-files", topic: "AI and your files", title: "How to get AI to organize your files", icon: "folder-sync", chip: "scan0047.pdf gets a real name", note: "Start with one folder", rows: ["A clear title", "A summary and tags", "The right group"] },
  { slug: "use-voice-to-ask-about-your-documents", topic: "AI and your files", title: "How to use voice to ask about your documents", icon: "mic-vocal", chip: "When does my lease end?", note: "Ask out loud, name the app", rows: ["Quick lookups", "Setting reminders", "Have numbers read back"] },
  { slug: "keep-track-of-assignment-deadlines", topic: "Students and research", title: "How to keep track of assignment deadlines", icon: "calendar-check", chip: "Start by Feb 28, due Mar 14", note: "One list for every course", rows: ["Biology: lab report", "History: essay", "Statistics: problem set"] },
  { slug: "how-to-organize-research-papers", topic: "Students and research", title: "How to organize research papers", icon: "library", chip: "Three lines, the day you read it", note: "Grouped by question", rows: ["Year, author, short title", "Claim, evidence, relevance", "Filed under its question"] },
  { slug: "record-a-lecture-and-get-notes", topic: "Students and research", title: "How to record a lecture and get notes from it", icon: "school", chip: "Ask permission first", note: "A second pass at the lecture", rows: ["Sit near the front", "Still take notes", "Transcribe the same day"] },
  { slug: "organize-notes-for-several-courses", topic: "Students and research", title: "How to organize notes for several courses", icon: "notebook-tabs", chip: "One place per course", note: "Tidied ten minutes a week", rows: ["Class notes, dated", "Readings", "Assignments and revision"] },
  { slug: "plan-study-time-around-deadlines", topic: "Students and research", title: "How to plan study time around your deadlines", icon: "clock", chip: "Work backwards from the date", note: "Six sessions, not one long night", rows: ["Outline", "First draft", "Proofread and submit"] },
  { slug: "keep-sources-and-notes-together-for-a-thesis", topic: "Students and research", title: "How to keep sources and notes together for a thesis", icon: "book-marked", chip: "File, note and page numbers", note: "Linked to the chapter", rows: ["Chapter 1 sources", "Chapter 2 sources", "Drafts and versions"] },
  { slug: "save-web-pages-and-videos-for-research", topic: "Students and research", title: "How to save web pages and videos for research", icon: "bookmark-plus", chip: "Save the page, not the link", note: "With the date and a reason", rows: ["The content", "Address and date", "Why it matters"] },
  { slug: "prepare-for-exams-with-your-own-notes", topic: "Students and research", title: "How to prepare for exams with your own notes", icon: "brain", chip: "Test yourself, do not reread", note: "Spread over several days", rows: ["Write the questions", "Answer from memory", "Check and repeat"] },
  { slug: "scholarship-and-application-deadlines", topic: "Students and research", title: "How to keep scholarship and application dates in view", icon: "medal", chip: "Ask for references by Feb 1", note: "For a March 1 deadline", rows: ["Transcript requested", "Essay drafted", "References pending"] },
  { slug: "student-visa-dates-to-track", topic: "Expiry dates", title: "Student visa dates: what to track each term", icon: "ticket", chip: "Five dates to check each term", note: "Start with the earliest", rows: ["Visa expiry", "Passport expiry", "Renewal window"] },
  { slug: "how-to-check-when-your-passport-expires", topic: "Expiry dates", title: "How to check when your passport expires", icon: "search-check", chip: "Date of expiry: 15 SEP 2027", note: "On the photo page", rows: ["Find the photo page", "Read Date of expiry", "Note Date of issue too"] },
  { slug: "reminder-for-a-document-that-expires-in-years", topic: "Expiry dates", title: "How to set a reminder for a document that expires in years", icon: "hourglass", chip: "Due in 10 years", note: "It has to outlive your phone", rows: ["A synced reminder", "The document with it", "A yearly review"] },
  { slug: "work-permit-renewal-timeline", topic: "Expiry dates", title: "Work permit expiry: a timeline for renewing", icon: "briefcase", chip: "Start 6 months before", note: "Your employer has paperwork too", rows: ["Tell your employer", "Gather documents", "File when the window opens"] },
  { slug: "vaccination-and-health-card-dates", topic: "Expiry dates", title: "How to keep track of vaccination and health card dates", icon: "syringe", chip: "Next booster: in 10 years", note: "One record per person", rows: ["Vaccines and dates", "Next dose due", "Health card expiry"] },
  { slug: "health-insurance-renewal-dates", topic: "Renewals", title: "Health insurance renewal: dates you should not miss", icon: "heart", chip: "Enrollment window closes soon", note: "Changes then wait a year", rows: ["Window opens", "Window closes", "New coverage starts"] },
  { slug: "digitize-old-family-papers-and-letters", topic: "Paperwork", title: "How to digitize old family papers and letters", icon: "scroll-text", chip: "1962-06 Letter from Rosa", note: "Scan gently, name it, keep the original", rows: ["Handle with clean hands", "Scan both sides", "Write down who and when"] },
  { slug: "keep-meeting-recordings-private", topic: "Meeting notes", title: "How to keep meeting recordings private", icon: "lock-keyhole", chip: "Who can open it?", note: "Five checks for every recording", rows: ["Where it is stored", "Who has the link", "When it is deleted"] },
];

const coverHtml = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>${base}
.wrap{position:relative;display:grid;grid-template-columns:1fr 380px;gap:56px;height:100%;padding:64px 68px}
.left{display:flex;flex-direction:column}
.topic{color:#409cff;font-size:17px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
h1{margin-top:26px;font-family:Bricolage,system-ui,sans-serif;font-size:${c.title.length > 50 ? 54 : 62}px;font-weight:700;letter-spacing:-.04em;line-height:1.06;text-wrap:balance}
.brand{display:flex;align-items:center;gap:14px;margin-top:auto;color:#d1d1d6;font-size:22px;font-weight:600}
.brand img{width:46px;height:46px;border-radius:12px;background:#fff}
.brand span{color:#98989d;font-weight:500}
.card{align-self:center;border:1px solid #38383a;border-radius:28px;background:linear-gradient(180deg,#1c1c1e,#141416);padding:28px;box-shadow:0 40px 80px -30px rgba(0,60,160,.6)}
.tile{display:grid;width:76px;height:76px;place-items:center;border-radius:20px;background:rgba(10,132,255,.16)}
.rows{display:grid;gap:10px;margin-top:22px}
.row{display:flex;align-items:center;gap:10px;border:1px solid #2c2c2e;border-radius:12px;background:#101012;padding:11px 13px;color:#d1d1d6;font-size:16px;font-weight:500}
.row i{width:8px;height:8px;border-radius:50%;background:#48484a}
.chip{display:flex;align-items:center;gap:10px;margin-top:18px;border:1px solid rgba(255,159,10,.45);border-radius:14px;background:rgba(255,159,10,.12);padding:13px 14px;font-size:18px;font-weight:700}
.note{margin-top:10px;color:#98989d;font-size:15px}
</style></head><body><div class="bg"></div><div class="grid"></div><div class="wrap">
<div class="left"><p class="topic">NeuVault blog · ${c.topic}</p><h1>${c.title}</h1><p class="brand"><img src="${logo}" alt=""/>NeuVault <span>neuvault.app</span></p></div>
<div class="card"><div class="tile">${icon(c.icon, 40, "#409cff")}</div><div class="rows">${c.rows.map((row) => `<div class="row"><i></i>${row}</div>`).join("")}</div><div class="chip">${icon("bell-ring", 22, "#ff9f0a")}${c.chip}</div><p class="note">${c.note}</p></div>
</div></body></html>`;

const tips = [["file-text", "A flat page", "On a darker surface, so the edges show."], ["sun", "Even light", "From above or the side. Watch your shadow."], ["smartphone", "Phone held level", "Straight over the page, not at an angle."], ["zoom-in", "Check the small text", "Zoom in before you put the paper away."]];
const tipsHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
.wrap{position:relative;display:flex;height:100%;flex-direction:column;justify-content:center;padding:56px 60px}
h1{font-family:Bricolage,system-ui,sans-serif;font-size:44px;font-weight:700;letter-spacing:-.035em}
.tips{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:36px}
.tip{border:1px solid #38383a;border-radius:22px;background:#1c1c1e;padding:24px 22px}
.tile{display:grid;width:60px;height:60px;place-items:center;border-radius:16px;background:rgba(10,132,255,.16)}
h2{margin-top:20px;font-family:Bricolage,system-ui,sans-serif;font-size:24px;font-weight:650;letter-spacing:-.02em}
p{margin-top:8px;color:#98989d;font-size:17px;line-height:1.45}
</style></head><body><div class="bg"></div><div class="wrap"><h1>Four things that make a scan readable</h1><div class="tips">${tips.map(([name, title, text]) => `<div class="tip"><div class="tile">${icon(name, 30, "#409cff")}</div><h2>${title}</h2><p>${text}</p></div>`).join("")}</div></div></body></html>`;

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const work = fs.mkdtempSync(path.join(require("os").tmpdir(), "nv-blog-"));
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
  const render = async (name, html) => {
    const file = path.join(work, name + ".html");
    fs.writeFileSync(file, html);
    await page.goto("file://" + file);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, name + ".png") });
    console.log("made", name + ".png");
  };
  for (const cover of covers) await render(cover.slug, coverHtml(cover));
  await render("good-scan", tipsHtml);

  // Pictures of the real app, from the demo bundles this site already ships.
  const app = await (await browser.newContext({ viewport: { width: 1600, height: 1080 }, deviceScaleFactor: 1 })).newPage();
  const shot = async (name, url, message, wait) => {
    try {
      await app.goto("http://localhost:3000" + url, { waitUntil: "networkidle" });
      await app.evaluate((data) => window.postMessage(data, location.origin), message);
      await app.waitForTimeout(wait);
      await app.screenshot({ path: path.join(out, name + ".png") });
      console.log("made", name + ".png");
    } catch (error) { console.log("skipped", name, String(error).slice(0, 120)); }
  };
  await shot("reminders-page", "/desktop-tour/reminders/index.html", { type: "nv-reminder-time", time: 3000, reduced: true, active: false }, 2500);
  await shot("policy-details", "/desktop-tour/capture-doc/index.html", { type: "nv-capture-doc", phase: "details" }, 2500);
  await shot("date-in-document", "/desktop-tour/capture-doc/index.html", { type: "nv-capture-doc", phase: "preview", scroll: 0 }, 4000);
  await browser.close();
})().catch((error) => { console.error(error); process.exit(1); });
