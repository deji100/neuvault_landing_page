/**
 * Use cases: what people come to NeuVault to get done.
 *
 * Chosen from demand, not from features: the searches that already bring people to the
 * site (document expiry reminders, renewal reminders, scanning and organizing paperwork),
 * the dates surveys say people forget most (car registration, insurance, passports), and
 * what small offices track in spreadsheets (licenses, certificates, contracts).
 *
 * Every line here describes what the apps do today. Dates are found by AI online and use
 * credits; automatic notices arrive a month, two weeks, two days and a day before, and again on the day; your
 * own reminders can be any date.
 */

/** Kept for analytics events recorded by the earlier step-by-step section. */
export const workflowStages = ["Capture", "Organize", "Connect", "Plan", "Act"] as const;
export type WorkflowStage = (typeof workflowStages)[number];

export type WorkflowIcon = "passport" | "car" | "paper" | "business" | "meeting" | "study" | "ai" | "research";

export type Workflow = {
  id: string;
  /** Short name on the chooser. */
  label: string;
  /** Link text and card title: says what the page is about in the words people search for. */
  linkLabel: string;
  audience: string;
  icon: WorkflowIcon;
  /** What search results show: the title (the site name is added after it) and the snippet. */
  metaTitle: string;
  metaDescription: string;
  headline: string;
  description: string;
  /** Three things you put in. */
  saves: [string, string, string];
  /** What happens in the middle. `heading` defaults to "NeuVault AI finds". */
  finds: { heading?: string; label: string; value: string; source: string };
  /** What you get back. */
  gets: { kind: "reminder" | "task" | "search" | "answer"; title: string; note: string };
  steps: { title: string; copy: string }[];
  links: { href: string; label: string }[];
  /** The feature video that shows this use case (an id from lib/youtube-videos.ts). */
  videoId: string;
};

export const workflows: Workflow[] = [
  {
    id: "track-expiry-dates",
    videoId: "AAUvAH6AlRo",
    label: "Passports & IDs",
    linkLabel: "Track passport, visa and ID expiry dates",
    audience: "Travel and identity",
    icon: "passport",
    metaTitle: "Track Passport, Visa and ID Expiry Dates",
    metaDescription: "Scan your passport, visa or license once. NeuVault's AI reads the expiry date and reminds you before it runs out, with the document attached.",
    headline: "Never get caught by an expired passport.",
    description: "Scan your passport, visa or license once. NeuVault's AI reads the expiry date and reminds you before it runs out, with the document attached.",
    saves: ["Passport", "Visa", "Driver's license"],
    finds: { label: "Expiry date", value: "15 Sep 2027", source: "Passport" },
    gets: { kind: "reminder", title: "Reminder set automatically", note: "Passport expires 15 Sep 2027. Add your own earlier one for the renewal." },
    steps: [
      { title: "Scan it or add the file", copy: "Use the camera scanner on your phone, or add a photo or PDF you already have on any device." },
      { title: "AI finds the expiry date", copy: "Organize the document with AI and NeuVault reads the date from the page. This runs online and uses credits." },
      { title: "Get reminded, or set your own date", copy: "NeuVault reminds you a month, two weeks, two days and a day before, and again on the day. If a renewal takes longer than a month, set your own earlier reminder on the document." },
      { title: "Open the document from the reminder", copy: "The reminder opens the passport or visa it belongs to, so the number and dates are in front of you when you renew." },
    ],
    links: [
      { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
      { href: "/guides/track-passport-visa-and-id-expiry-dates", label: "Guide: track passport, visa and ID dates" },
    ],
  },
  {
    id: "car-and-insurance-renewals",
    videoId: "AAUvAH6AlRo",
    label: "Car & insurance",
    linkLabel: "Stay ahead of car, home and insurance renewals",
    audience: "Household",
    icon: "car",
    metaTitle: "Car, Home and Insurance Renewal Reminders",
    metaDescription: "Registration, inspection, insurance and warranties all end on different dates. Save the papers and NeuVault keeps every renewal date on one list.",
    headline: "Stay ahead of car, home and insurance renewals.",
    description: "Registration, inspection, insurance and warranties all end on different dates. Save the papers and NeuVault keeps every renewal date on one list.",
    saves: ["Car insurance policy", "Vehicle registration", "Appliance warranty"],
    finds: { label: "Renewal date", value: "3 Feb 2027", source: "Car insurance policy" },
    gets: { kind: "reminder", title: "Reminder set automatically", note: "Car insurance renews 3 Feb 2027" },
    steps: [
      { title: "Save each policy and certificate", copy: "Add the PDF your insurer emailed, or scan the paper copy with your phone." },
      { title: "AI finds the renewal dates", copy: "Organize each one with AI and NeuVault picks out renewal, expiry and payment dates. This runs online and uses credits." },
      { title: "See everything due on one list", copy: "The Reminders page sorts dates into Past due, Due today, Due soon and Upcoming." },
      { title: "Repeat the ones that come back", copy: "Set a yearly reminder on a policy, or add the renewal to your Planner or calendar." },
    ],
    links: [
      { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
      { href: "/guides/organize-important-documents-digitally", label: "Guide: organize important documents" },
    ],
  },
  {
    id: "go-paperless",
    videoId: "MxJNm5h2Gls",
    label: "Paperwork",
    linkLabel: "Scan and organize household paperwork",
    audience: "Home paperwork",
    icon: "paper",
    metaTitle: "Go Paperless: Scan and Organize Paperwork",
    metaDescription: "Scan receipts, bills and letters with your phone. NeuVault names, summarizes and files each one, so you find it by what it is, not by its file name.",
    headline: "Turn the paper pile into something you can find.",
    description: "Scan receipts, bills and letters with your phone. NeuVault names, summarizes and files each one, so you find it by what it is, not by its file name.",
    saves: ["Receipt", "Utility bill", "Tax letter"],
    finds: { heading: "NeuVault files it", label: "Named and grouped", value: "Electricity bill, March", source: "Bills" },
    gets: { kind: "search", title: "Found by title, summary or tag", note: "Backed up as an encrypted file you keep" },
    steps: [
      { title: "Scan with your phone", copy: "The scanner finds the edges, lets you adjust the crop and joins several pages into one PDF." },
      { title: "Organize with AI, or save for later", copy: "AI reads the text and writes a title, summary and tags, then files the scan in a group. This runs online and uses credits. Saving to your Inbox is free." },
      { title: "Find it again", copy: "Search matches the title, summary, tags and group, so “electricity March” finds the bill." },
      { title: "Keep a backup", copy: "Export an encrypted backup file and store it wherever you choose. You restore it with your Recovery Key." },
    ],
    links: [
      { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
      { href: "/guides/how-to-scan-and-organize-documents", label: "Guide: scan and organize documents" },
    ],
  },
  {
    id: "run-a-business",
    videoId: "AAUvAH6AlRo",
    label: "Business records",
    linkLabel: "Keep business licenses, permits and contracts current",
    audience: "Small business",
    icon: "business",
    metaTitle: "Track Business License and Contract Renewals",
    metaDescription: "Replace the spreadsheet of expiry dates. Save each license, certificate and contract, and NeuVault shows what is due next with the document behind it.",
    headline: "Keep licenses, permits and contracts current.",
    description: "Replace the spreadsheet of expiry dates. Save each license, certificate and contract, and NeuVault shows what is due next with the document behind it.",
    saves: ["Business license", "Tax certificate", "Supplier contract"],
    finds: { label: "Renewal date", value: "30 Jun 2027", source: "Supplier contract" },
    gets: { kind: "reminder", title: "Reminder set automatically", note: "Supplier contract renews 30 Jun 2027. Add it to your Planner as a task." },
    steps: [
      { title: "Bring the documents in", copy: "Drag files in, import email attachments, or choose a folder for NeuVault to watch on your computer." },
      { title: "AI finds the dates that matter", copy: "Organize with AI and NeuVault picks out renewal, expiry and payment dates. This runs online and uses credits." },
      { title: "Turn a date into work", copy: "Add a reminder to your Planner and it becomes a task with the document attached, on your Agenda, Week, Month or Board." },
      { title: "Keep related records together", copy: "Put a supplier's contract, certificate and emails on one Vault Map." },
    ],
    links: [
      { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
      { href: "/business", label: "NeuVault for organizations" },
    ],
  },
  {
    id: "meeting-notes",
    videoId: "_r7QQmXf6j4",
    label: "Meetings",
    linkLabel: "Turn meetings into notes and next steps",
    audience: "Work",
    icon: "meeting",
    metaTitle: "Turn Meetings Into Notes and Next Steps",
    metaDescription: "Record on your own device, with no bot joining the call. NeuVault writes the overview, key points and action items, and you send them to your Planner.",
    headline: "Leave every meeting with the next steps written down.",
    description: "Record on your own device, with no bot joining the call. NeuVault writes the overview, key points and action items, and you send them to your Planner.",
    saves: ["Client call recording", "Your own notes", "The proposal"],
    finds: { label: "Action items", value: "3 action items", source: "Client call" },
    gets: { kind: "task", title: "Send revised proposal", note: "In your Planner, linked to the meeting note" },
    steps: [
      { title: "Record on your device", copy: "Start a recording in NeuVault on your computer or phone. Nothing joins the call, and a recording can run for up to two hours." },
      { title: "Get the notes", copy: "NeuVault transcribes it online and writes an overview, key points, action items and the full transcript. Record it as a Meeting and each speaker is labeled." },
      { title: "Send actions to your Planner", copy: "Choose Plan action items from this note and each one becomes a task with the meeting attached." },
      { title: "Keep the recording", copy: "The audio stays with the note on your device, and the transcript follows along as it plays." },
    ],
    links: [
      { href: "/meeting-notes-without-a-bot", label: "Meeting notes without a bot" },
      { href: "/voice-note-transcription", label: "Voice note transcription" },
    ],
  },
  {
    id: "study-smarter",
    videoId: "P7r_RgjH5oE",
    label: "Coursework",
    linkLabel: "Keep coursework and assignment deadlines in view",
    audience: "Students",
    icon: "study",
    metaTitle: "Study Smarter: Notes and Assignment Deadlines",
    metaDescription: "Save lecture notes and assignment briefs together. NeuVault finds the due dates, and you plan study time with the brief attached.",
    headline: "Keep every assignment and its deadline in view.",
    description: "Save lecture notes and assignment briefs together. NeuVault finds the due dates, and you plan study time with the brief attached.",
    saves: ["Lecture notes", "Assignment brief", "Recorded lecture"],
    finds: { label: "Due date", value: "12 Mar 2027", source: "Assignment brief" },
    gets: { kind: "reminder", title: "Reminder set automatically", note: "Biology assignment due 12 Mar 2027" },
    steps: [
      { title: "Save what the course gives you", copy: "Add slides, briefs and readings, and record a lecture to get a transcript and key points." },
      { title: "AI finds the due dates", copy: "Organize a brief with AI and NeuVault reads the deadline. This runs online and uses credits." },
      { title: "Plan the work", copy: "Add a study task to your Planner with the brief and your notes attached." },
      { title: "Ask about your own material", copy: "Put the course on a Vault Map and ask Nova which notes help with the assignment." },
    ],
    links: [
      { href: "/guides/plan-tasks-from-notes-and-documents", label: "Guide: plan tasks from notes and documents" },
      { href: "/voice-note-transcription", label: "Voice note transcription" },
    ],
  },
  {
    id: "ask-ai-about-your-files",
    videoId: "l5JrAmLgwcs",
    label: "ChatGPT & Claude",
    linkLabel: "Ask ChatGPT or Claude about your own files",
    audience: "AI apps",
    icon: "ai",
    metaTitle: "Ask ChatGPT or Claude About Your Own Files",
    metaDescription: "Connect NeuVault and your AI app can search, read and save to your vault. Your files stay on your computer; the app asks for what it needs.",
    headline: "Ask ChatGPT or Claude about your own files.",
    description: "Connect NeuVault and your AI app can search, read and save to your vault. Your files stay on your computer; the app asks for what it needs.",
    saves: ["Lease agreement", "Meeting notes", "Saved articles"],
    finds: { heading: "You ask", label: "In ChatGPT or Claude", value: "“When must I give notice on my lease?”", source: "Your vault" },
    gets: { kind: "answer", title: "An answer from your own lease", note: "NeuVault stays open on your computer" },
    steps: [
      { title: "Turn it on", copy: "In NeuVault on your computer, open Connectors and turn on Allow ChatGPT and Claude." },
      { title: "Add NeuVault to your AI app", copy: "Add your NeuVault address in ChatGPT or Claude and sign in with your email. Connecting is free on every plan." },
      { title: "Ask, save and plan by chat", copy: "Your AI app can search and read your items, save new notes and files, set reminders and add Planner tasks." },
      { title: "You stay in control", copy: "Choose what each app may do and disconnect any time. AI apps can never open what is inside a protected item." },
    ],
    links: [
      { href: "/connectors", label: "Use NeuVault with ChatGPT and Claude" },
      { href: "/pricing", label: "Plans and credits" },
    ],
  },
  {
    id: "organize-research",
    videoId: "dyi3jaXQOms",
    label: "Research",
    linkLabel: "Keep research papers, notes and sources connected",
    audience: "Researchers",
    icon: "research",
    metaTitle: "Organize Research Papers, Notes and Sources",
    metaDescription: "Save papers, links and notes in one place. Put them on a Vault Map, ask Nova about the whole set, and keep submission deadlines in view.",
    headline: "Keep papers, notes and sources connected.",
    description: "Save papers, links and notes in one place. Put them on a Vault Map, ask Nova about the whole set, and keep submission deadlines in view.",
    saves: ["Journal paper", "Web article", "Reading notes"],
    finds: { heading: "You connect", label: "On one Vault Map", value: "3 sources, linked", source: "Literature review" },
    gets: { kind: "answer", title: "Ask Nova about the whole map", note: "Answers drawn from your own sources" },
    steps: [
      { title: "Save every source", copy: "Add PDFs, save web pages and YouTube links from your browser, and write notes beside them." },
      { title: "Let AI summarize and sort", copy: "Organize with AI for a title, summary and tags on each source. This runs online and uses credits." },
      { title: "Connect them on a Vault Map", copy: "Arrange papers and notes on one canvas, draw labeled links between them and open two side by side." },
      { title: "Keep the deadline in view", copy: "Set a reminder on the submission guidelines, or add the deadline to your Planner." },
    ],
    links: [
      { href: "/save-from-browser", label: "Save pages from your browser" },
      { href: "/guides/search-old-documents-without-folder-chaos", label: "Guide: find old documents" },
    ],
  },
];

export function getWorkflow(id: string) {
  return workflows.find((workflow) => workflow.id === id);
}
