import type { BlogImage, BlogPost } from "./blog";

/**
 * Posts 56 to 65: choosing and switching notes apps. Same rules as lib/blog.ts.
 * Facts about other apps come from lib/comparisons.ts (checked on vendor sites 2026-11-30)
 * or are general knowledge about long-standing free apps. No competitor prices that could
 * not be confirmed on the vendor's own site.
 */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

export const blogBatch7: BlogPost[] = [
  {
    slug: "evernote-alternatives-how-to-choose",
    title: "Evernote alternatives: how to choose one",
    metaTitle: "Evernote Alternatives: How to Choose One",
    metaDescription:
      "The best Evernote alternative depends on what you used it for: a big archive, web clipping, scans or meetings. Six options and who each one suits.",
    topic: "Switching apps",
    keyword: "evernote alternatives",
    datePublished: "2026-11-30",
    cover: cover("evernote-alternatives-how-to-choose", "A notebook icon with arrows pointing to several other apps"),
    answer:
      "Pick by what you used Evernote for. To move a large archive cheaply, UpNote or Apple Notes import Evernote's files. To build a workspace, Notion. To own plain files, Obsidian. To have documents organized for you and their dates remembered, NeuVault.",
    intro:
      "Evernote now limits its free plan to 50 notes, one notebook and one device, and keeps unlimited notes for its top plan. For many long-time users that was the push to look around. There is no single replacement, because people used Evernote for very different things.",
    sections: [
      {
        heading: "Start with what you actually did in Evernote",
        bullets: [
          "Kept a huge archive of text notes you rarely open.",
          "Clipped web pages and articles.",
          "Scanned receipts, letters and documents.",
          "Wrote and organized daily notes.",
          "Shared notebooks with other people.",
        ],
        paragraphs: ["Your top one or two decide the answer. An app that is perfect for writing can be poor for scans, and the reverse."],
      },
      {
        heading: "Six options",
        table: {
          head: ["App", "Good for", "Keep in mind"],
          rows: [
            ["UpNote", "Moving a text archive cheaply; imports Evernote files", "No AI, no reminders, no web app"],
            ["Apple Notes", "Free, simple notes on iPhone, iPad and Mac; imports Evernote files on a Mac", "Windows and Android only through a browser"],
            ["Notion", "Building your own workspace, and teams", "Lives in Notion's cloud; you design the structure"],
            ["Obsidian", "Owning plain Markdown files on your device", "You set up folders, links and plugins yourself"],
            ["Microsoft OneNote", "Free notebooks across Windows, Mac and phones", "A different layout that takes getting used to"],
            ["NeuVault", "Documents, scans and recordings organized by AI, with date reminders", "Does not read Evernote's export files yet"],
          ],
        },
      },
      {
        heading: "Check how you will get your notes in",
        paragraphs: [
          "Evernote exports notebooks as ENEX files. Some apps read that format directly and some do not. Before you commit, export one small notebook and try importing it. Look at how tags, attachments and formatting survive, because that differs a lot between apps.",
        ],
      },
      {
        heading: "Check how you would get them out again",
        paragraphs: [
          "You are leaving one app because its terms changed. Make sure the next one lets you export everything in an ordinary format, such as Markdown, PDF or HTML, so you are not in the same position in five years.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault keeps your notes and files on your own device, with no limit on how many, and organizes what you save with AI: a title, a summary, tags and a group, plus reminders for dates it finds. It runs on Mac, Windows, iPhone and Android.",
        "It does not read ENEX files yet. To bring things over, export notes from Evernote as PDFs and save them into NeuVault, or paste text into a note. It suits people starting fresh with what they save from now on more than people moving twenty thousand old notes.",
      ],
      link: { href: "/compare/evernote", label: "NeuVault vs Evernote" },
    },
    faqs: [
      {
        question: "What is the closest app to Evernote?",
        answer:
          "For notebooks, tags and a familiar layout, UpNote is the one most people leaving Evernote choose. It imports Evernote's export files directly.",
      },
      {
        question: "Can I move my Evernote notes to another app?",
        answer:
          "Yes. Export notebooks from Evernote as ENEX files, then import them into an app that reads that format, such as UpNote, Apple Notes on a Mac, Notion or Obsidian.",
      },
      {
        question: "Is there a free Evernote alternative?",
        answer:
          "Apple Notes, Microsoft OneNote and Google Keep are free. Obsidian is free for the app itself. Each has limits of its own, so match it to how you take notes.",
      },
    ],
    related: ["how-to-move-notes-out-of-evernote", "how-to-choose-a-notes-app"],
  },
  {
    slug: "how-to-move-notes-out-of-evernote",
    title: "How to move your notes out of Evernote",
    metaTitle: "How to Move Your Notes Out of Evernote",
    metaDescription:
      "Export each notebook from Evernote's desktop app as an ENEX file, check the export, then import it into your new app. What survives and what to check.",
    topic: "Switching apps",
    keyword: "export notes from evernote",
    datePublished: "2026-11-30",
    cover: cover("how-to-move-notes-out-of-evernote", "Notes leaving a notebook as a set of exported files"),
    answer:
      "Use Evernote's desktop app to export your notebooks, one at a time, as ENEX files. Keep those files as your own copy, test one in the app you are moving to, and only then move the rest.",
    intro:
      "Leaving Evernote feels risky when it holds ten years of your notes. It is not, if you do it in the right order: get your own copy first, test the destination with a small batch, and do not delete anything until you have checked the result.",
    sections: [
      {
        heading: "Step 1: export from the desktop app",
        steps: [
          "Open Evernote on a Mac or Windows computer. Export is not available on the phone.",
          "Select a notebook, open its menu and choose Export.",
          "Choose the ENEX format, which keeps formatting, tags and attachments.",
          "Repeat for each notebook, and save the files in one folder.",
        ],
        paragraphs: ["Menu names shift between Evernote versions, and very large notebooks may need exporting in parts. Evernote's help pages describe the current steps."],
      },
      {
        heading: "Step 2: keep the export as your backup",
        paragraphs: [
          "Those ENEX files are a complete copy of your notes that no longer depends on your Evernote account. Copy the folder to a second place before you do anything else. Also consider exporting your most important notes as PDF or HTML, which any device can open in twenty years.",
        ],
      },
      {
        heading: "Step 3: test one notebook",
        bullets: [
          "Do tags come across?",
          "Are images and attached PDFs still inside the notes?",
          "Do checklists, tables and links still work?",
          "Are created and edited dates kept?",
          "Do notebooks become folders, or does everything land in one pile?",
        ],
      },
      {
        heading: "What usually does not survive",
        table: {
          head: ["Usually fine", "Often lost or changed"],
          rows: [
            ["Text and basic formatting", "Notebook stacks"],
            ["Tags", "Shared notebook permissions"],
            ["Images and attachments", "Reminders set on notes"],
            ["Created and updated dates", "Internal links between notes"],
          ],
        },
      },
      {
        heading: "Step 4: do not rush the last step",
        paragraphs: [
          "Use the new app for a few weeks before you cancel or delete anything in Evernote. If you downgrade to the free plan, your notes stay readable, but the plan's limits on new notes and devices apply.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault does not read ENEX files yet, so it is not the tool for moving a whole Evernote archive in one step. What works today: export the notes that matter as PDFs and save them into NeuVault, where AI gives each a title, a summary and tags and files it in a group. Text can also be pasted into a new note.",
        "Markdown files import as notes and stay Markdown. If most of your archive is plain text, an app with a direct Evernote import will be less work, and NeuVault can sit beside it for documents, scans and recordings.",
      ],
      link: { href: "/compare/evernote", label: "NeuVault vs Evernote" },
    },
    faqs: [
      {
        question: "What is an ENEX file?",
        answer:
          "Evernote's export format. One ENEX file can hold a whole notebook, including text, tags, images and attachments.",
      },
      {
        question: "Can I export all my Evernote notes at once?",
        answer:
          "Export works a notebook at a time. Exporting each notebook separately also keeps your organization, since one big file loses the notebook structure.",
      },
      {
        question: "Will I lose my notes if I cancel Evernote?",
        answer:
          "Your notes remain in your account on the free plan, subject to its limits. Export them first anyway, so you hold your own copy.",
      },
    ],
    related: ["evernote-alternatives-how-to-choose", "how-to-export-notes-to-pdf-or-word"],
  },
  {
    slug: "notion-or-a-local-first-notes-app",
    title: "Notion or a local-first notes app?",
    metaTitle: "Notion or a Local-First Notes App?",
    metaDescription:
      "Notion keeps your workspace in its cloud and is built for teams. A local-first app keeps notes on your device. How to choose between the two.",
    topic: "Switching apps",
    keyword: "notion alternative offline",
    datePublished: "2026-11-30",
    cover: cover("notion-or-a-local-first-notes-app", "A cloud on one side and a laptop on the other, with notes between them"),
    answer:
      "Choose Notion if you work with other people in real time or enjoy building your own pages and databases. Choose a local-first app if the notes are yours alone, you want them to open without a connection, and you would rather they lived on your own device.",
    intro:
      "This is less a contest between products than between two ideas about where your notes should live. Both are reasonable. They suit different people, and plenty of people end up using one of each.",
    sections: [
      {
        heading: "The difference in one table",
        table: {
          head: ["", "Notion", "A local-first app"],
          rows: [
            ["Where notes live", "Notion's cloud", "Your device"],
            ["Without internet", "Pages you marked for offline use", "Everything you have saved"],
            ["Working with others", "Real-time editing, comments, permissions", "Usually limited or absent"],
            ["Structure", "You design pages and databases", "Varies: files and folders, or done for you"],
            ["If the company changes its terms", "Your workspace is on its servers", "Your notes are already with you"],
          ],
        },
      },
      {
        heading: "Where Notion is the right call",
        bullets: [
          "A team needs one shared place, edited by several people at once.",
          "You want databases, views and templates you can shape yourself.",
          "You work mostly at a desk with a reliable connection.",
          "You want it in a browser on any computer, with nothing to install.",
        ],
      },
      {
        heading: "Where local-first is the right call",
        bullets: [
          "The notes are personal: documents, health, money, family.",
          "You travel, or work where the connection is poor.",
          "You do not want to design a system before you can save anything.",
          "You want a copy that does not depend on an account staying open.",
        ],
      },
      {
        heading: "The honest trade-off",
        paragraphs: [
          "Cloud apps handle syncing and backup for you. With a local-first app, your device holds the only copy until you back it up, and that job is yours. If you would not keep up a backup, that matters more than any feature.",
        ],
      },
      {
        heading: "Using both",
        paragraphs: [
          "A common split is Notion for shared work and a local-first app for your own notes and important documents. Nothing requires you to keep everything in one place.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault is local-first: your notes and files are stored on your own devices and open without a connection. You do not build a structure. When you organize something with AI, it gets a title, a summary, tags and a group, and dates inside it get reminders.",
        "AI features send the item online to be processed, and Planner tasks and reminders sync through your account. It is built for one person's notes and documents, not for a team editing together, and an encrypted backup is how you protect your copy.",
      ],
      link: { href: "/compare/notion", label: "NeuVault vs Notion" },
    },
    faqs: [
      {
        question: "Does Notion work offline?",
        answer:
          "For pages you have marked as available offline on that device, and on paid plans for recent and favorite pages. Pages you have not downloaded need a connection.",
      },
      {
        question: "What does local-first mean?",
        answer:
          "Your data is stored on your own device first, and the app works without a connection. Syncing or cloud features are added on top, not required.",
      },
      {
        question: "Can I use Notion and a local-first app together?",
        answer:
          "Yes. Many people keep team and project work in Notion and personal notes and documents in a local-first app.",
      },
    ],
    related: ["what-local-first-means", "how-to-choose-a-notes-app"],
  },
  {
    slug: "what-local-first-means",
    title: "What does local-first mean?",
    metaTitle: "What Does Local-First Mean?",
    metaDescription:
      "Local-first software stores your data on your own device first and works without a connection. What that changes, what it costs, and how to spot it.",
    topic: "Switching apps",
    keyword: "what is local first software",
    datePublished: "2026-11-30",
    cover: cover("what-local-first-means", "A laptop holding its own files, with an optional link to the cloud"),
    answer:
      "Local-first means an app keeps your data on your own device as the main copy and keeps working with no internet connection. Any cloud feature, such as syncing or AI, is an addition, not a requirement for opening your own files.",
    intro:
      "Most apps today are cloud-first. Your notes live on the company's servers, and your phone shows you a window onto them. Local-first turns that around: the copy on your device is the real one. The term was popularized by a 2019 essay from the research lab Ink and Switch.",
    sections: [
      {
        heading: "What changes for you",
        table: {
          head: ["", "Cloud-first", "Local-first"],
          rows: [
            ["No connection", "Limited, or nothing", "Everything you saved still opens"],
            ["Speed", "Depends on the network", "As fast as your device"],
            ["If the service shuts down", "You must export in time", "Your data is already with you"],
            ["Who holds your files", "The company", "You"],
            ["Backup", "Done for you", "Your responsibility"],
          ],
        },
      },
      {
        heading: "What local-first does not mean",
        bullets: [
          "It does not mean nothing ever goes online. Syncing between devices, and features such as AI, may still use a server.",
          "It does not mean encrypted. Where data is stored and whether it is encrypted are separate questions.",
          "It does not mean open source, or free.",
          "It does not mean your data is safe from loss. A device can fail, so you still need a backup.",
        ],
      },
      {
        heading: "How to tell if an app really is",
        steps: [
          "Turn on airplane mode and open the app. Can you read and edit what you saved?",
          "Read the privacy page: where is your content stored?",
          "Ask what leaves your device, and when.",
          "Check that you can export everything without the company's help.",
        ],
      },
      {
        heading: "Who it suits",
        paragraphs: [
          "People keeping personal or sensitive material, people who travel or have unreliable internet, and anyone who has lost data when a service changed or closed. It suits teams less well, because editing together in real time is easier when one server holds the shared copy.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault is local-first. Your files and notes are stored on your devices, and you can browse them, edit notes and manage Planner tasks with no connection.",
        "Some things do go online, and the app says so: AI organizing, transcription and Nova send the relevant content to be processed, and Planner tasks and reminders sync through your account. Backups are encrypted files you keep yourself, opened with your Recovery Key.",
      ],
      link: { href: "/digital-personal-document-vault", label: "A local-first vault for important documents" },
    },
    faqs: [
      {
        question: "Is local-first the same as offline?",
        answer:
          "Not quite. An offline mode is a feature of a cloud app. Local-first means the device's copy is the main one, so working offline is the normal case.",
      },
      {
        question: "Does local-first mean my data is private?",
        answer:
          "It means the company does not need to hold your files. Privacy also depends on what the app sends online for features like syncing or AI, so read what it says.",
      },
      {
        question: "What happens if I lose my device?",
        answer:
          "Without a backup, the data on it is gone. Local-first apps make backup your job, so set one up on the first day.",
      },
    ],
    related: ["notion-or-a-local-first-notes-app", "notes-apps-that-work-offline"],
  },
  {
    slug: "obsidian-alternatives-with-less-setup",
    title: "Obsidian alternatives for people who want less setup",
    metaTitle: "Obsidian Alternatives With Less Setup",
    metaDescription:
      "Obsidian is powerful, and it asks you to build the system yourself. Simpler alternatives that still keep notes on your device, and who each suits.",
    topic: "Switching apps",
    keyword: "obsidian alternatives",
    datePublished: "2026-11-30",
    cover: cover("obsidian-alternatives-with-less-setup", "A settings panel with many sliders beside a simple notes list"),
    answer:
      "If you like Obsidian's local files but not the tinkering, look at Octarine for a leaner Markdown app, Apple Notes for zero setup on Apple devices, UpNote for a tidy cloud notebook, or NeuVault if you want your notes and documents organized for you.",
    intro:
      "Obsidian gives you plain Markdown files, links between notes and a plugin for nearly everything. That freedom is the point. It is also why some people spend more time adjusting their system than writing in it, and eventually ask for something that simply works.",
    sections: [
      {
        heading: "Decide what you want to keep",
        bullets: [
          "Notes on your own device, not in someone's cloud.",
          "Plain files you can open with any editor.",
          "Links between notes and a visual map.",
          "Working with no connection.",
        ],
        paragraphs: ["Almost no alternative offers all four. Pick the two you would miss most."],
      },
      {
        heading: "The options",
        table: {
          head: ["App", "What you keep", "What you give up"],
          rows: [
            ["Octarine", "Local Markdown files, a fast and focused app", "Fewer plugins; phone app still in testing"],
            ["Apple Notes", "No setup, free, works offline", "Not plain files; Apple devices only"],
            ["UpNote", "A clean notebook on every platform", "Notes live on its server; no plugins"],
            ["Notion", "Databases and structure without plugins", "Cloud-based, and you still design the workspace"],
            ["NeuVault", "Local storage, a visual map, organizing done for you", "Notes are in a vault, not a folder of files"],
          ],
        },
      },
      {
        heading: "A simpler Obsidian is also an option",
        paragraphs: [
          "Before you move, try turning things off. A vault with no community plugins, three folders and the default theme is a fast, quiet notes app. Much of the weight people feel comes from what they added.",
        ],
      },
      {
        heading: "Moving your notes",
        paragraphs: [
          "Obsidian notes are Markdown files in a folder, so they are already portable. Most apps import Markdown. Links written in Obsidian's double-bracket style and plugin-specific features are what tend to break, so test with a small folder first.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault keeps your notes on your device like Obsidian does, but you do not build the system. Organize an item with AI and it gets a title, a summary, tags and a group. Vault Map gives you a canvas for connecting notes, files, recordings and links, with labeled connections.",
        "Notes are stored in a vault, not as loose files in a folder. Markdown files you import stay Markdown, and any note exports as Markdown, PDF or Word. AI is included and runs online; you do not supply a key.",
      ],
      link: { href: "/compare/obsidian", label: "NeuVault vs Obsidian" },
    },
    faqs: [
      {
        question: "Is there an app like Obsidian but simpler?",
        answer:
          "Octarine is the closest in spirit: local Markdown files with fewer moving parts. For no setup at all, Apple Notes or UpNote.",
      },
      {
        question: "Can I take my Obsidian notes to another app?",
        answer:
          "Yes. They are Markdown files, which most notes apps import. Check how your links and any plugin features carry over.",
      },
      {
        question: "Do I have to use plugins in Obsidian?",
        answer:
          "No. Obsidian works without any community plugins, and removing them is often the easiest way to simplify it.",
      },
    ],
    related: ["what-local-first-means", "how-to-choose-a-notes-app"],
  },
  {
    slug: "apple-notes-alternatives-for-windows-and-android",
    title: "Apple Notes alternatives for Windows and Android",
    metaTitle: "Apple Notes Alternatives: Windows and Android",
    metaDescription:
      "Apple Notes only reaches Windows and Android through a browser. Notes apps that work on every device, and how to move your notes across.",
    topic: "Switching apps",
    keyword: "apple notes alternative windows",
    datePublished: "2026-11-30",
    cover: cover("apple-notes-alternatives-for-windows-and-android", "A phone and a laptop from different makers sharing the same notes"),
    answer:
      "Apple Notes has no Windows or Android app; you can only reach it through iCloud.com in a browser. If you use devices from more than one maker, choose a notes app built for all of them, such as Microsoft OneNote, Google Keep, UpNote, Notion, Obsidian or NeuVault.",
    intro:
      "Apple Notes is excellent while everything you own is made by Apple. The trouble starts with a Windows laptop at work or an Android phone, when your notes are suddenly behind a browser tab, without the app's speed or its offline access.",
    sections: [
      {
        heading: "What you can do without switching",
        paragraphs: [
          "Sign in at iCloud.com on Windows or Android and your notes are there, readable and editable. It is fine for looking something up. It is not a real app: it needs a connection, and features such as scanning and quick capture are missing.",
        ],
      },
      {
        heading: "Apps that run everywhere",
        table: {
          head: ["App", "Runs on", "Suits"],
          rows: [
            ["Microsoft OneNote", "Windows, Mac, iPhone, Android, web", "Free notebooks, especially if you use Microsoft 365"],
            ["Google Keep", "Android, iPhone, web", "Quick notes and lists tied to a Google account"],
            ["UpNote", "Mac, Windows, Linux, iPhone, Android", "A clean notebook close to Apple Notes in feel"],
            ["Notion", "Web, Mac, Windows, iPhone, Android", "Structured pages and working with others"],
            ["Obsidian", "Mac, Windows, Linux, iPhone, Android", "Plain Markdown files you control"],
            ["NeuVault", "Mac, Windows, iPhone, Android", "Notes plus documents, scans and recordings, organized for you"],
          ],
        },
      },
      {
        heading: "Getting your notes out of Apple Notes",
        steps: [
          "On a Mac, open a note and choose File, then Export as PDF, for notes you want to keep exactly as they look.",
          "For text, copy and paste into the new app, or share the note from your iPhone.",
          "For many notes at once, a dedicated export tool on a Mac can save them as files.",
          "Move attachments and scans separately if they do not come across.",
        ],
        paragraphs: ["Apple Notes has no built-in way to export everything at once, which is worth knowing before you choose your next app."],
      },
      {
        heading: "Decide what you will miss",
        bullets: [
          "The speed of opening a note from the lock screen.",
          "Scanning straight into a note.",
          "Sharing a note with family.",
          "Being free.",
        ],
        paragraphs: ["Check the replacement for the one or two you use daily. No app matches Apple Notes on all four outside Apple's own devices."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault has apps for Mac, Windows, iPhone and Android, and keeps your notes and files on the device. Save a note, a scan or a recording and AI can organize it: a title, a summary, tags and a group, with reminders for dates it finds.",
        "It does not import an Apple Notes library directly. Bring notes over by exporting them as PDFs or pasting the text. Planner tasks and reminders sync through your account, and an encrypted backup moves your vault from one device to another.",
      ],
      link: { href: "/compare/apple-notes", label: "NeuVault vs Apple Notes" },
    },
    faqs: [
      {
        question: "Can I use Apple Notes on Windows?",
        answer:
          "Only in a browser, at iCloud.com. There is no Apple Notes app for Windows.",
      },
      {
        question: "Is there an Apple Notes app for Android?",
        answer:
          "No. On Android you can open your notes at iCloud.com in a browser, but there is no app.",
      },
      {
        question: "How do I export all my Apple Notes?",
        answer:
          "Apple Notes has no export-everything button. Export notes one at a time as PDF on a Mac, copy the text, or use a third-party export tool.",
      },
    ],
    related: ["how-to-choose-a-notes-app", "notes-apps-that-work-offline"],
  },
  {
    slug: "otter-alternatives-without-a-bot",
    title: "Otter alternatives that do not join your calls",
    metaTitle: "Otter Alternatives That Do Not Join Your Calls",
    metaDescription:
      "If you want meeting notes without a notetaker appearing in the call, these options record from your own device instead. What each keeps and where.",
    topic: "Switching apps",
    keyword: "otter alternative without bot",
    datePublished: "2026-11-30",
    cover: cover("otter-alternatives-without-a-bot", "A meeting with a microphone on the desk and no extra participant"),
    answer:
      "Look for apps that record from your own computer or phone instead of sending a notetaker into the meeting: Granola, Fathom's bot-free mode on Mac, your meeting app's own Record button, or NeuVault. Otter's own desktop app can also record without its bot.",
    intro:
      "Otter made automatic meeting notes ordinary, mostly by sending a notetaker into the call as a participant. That is exactly what some people, clients and IT departments would rather not have. If that is your reason for looking, you have more choices than you may expect.",
    sections: [
      {
        heading: "First, check the app you have",
        paragraphs: [
          "Otter's Mac and Windows app can record without a bot joining. If the bot is your only complaint, that setting may be all you need. If you also want your recordings kept somewhere other than a company's cloud, keep reading.",
        ],
      },
      {
        heading: "Bot-free options",
        table: {
          head: ["Option", "How it captures", "Where it is kept"],
          rows: [
            ["Otter desktop app", "From your computer, no bot", "Otter's cloud"],
            ["Granola", "Device audio, no bot", "Notes in its cloud; the audio is deleted after transcription"],
            ["Fathom, bot-free mode", "On Mac, in beta; limited testing on Windows", "Fathom's cloud"],
            ["Your meeting app's Record button", "Built into Zoom, Meet or Teams", "The app's cloud or your computer"],
            ["NeuVault", "From your computer or phone, no bot", "On your own device, with the recording"],
          ],
        },
      },
      {
        heading: "Questions that separate them",
        bullets: [
          "Do you want the audio kept, or only the transcript?",
          "Should the notes live on your device or in the company's cloud?",
          "Do you need a live transcript during the call, or notes afterwards?",
          "Do you record in-person meetings as well as calls?",
          "Do you need team sharing and a meeting history for a group?",
        ],
      },
      {
        heading: "No bot means no automatic notice",
        paragraphs: [
          "A bot announces itself by joining. Recording on your own device does not. Whatever you choose, say at the start that you are recording and get agreement. In many places that is the law, and everywhere it is the decent thing to do.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault records a meeting from your own device, so nothing joins the call. On Windows, and on Mac with macOS 14.2 or later, it hears both your microphone and the call's audio. Afterwards you get an overview, key points, action items and the full transcript, with speakers labeled when you record it as a Meeting.",
        "The recording stays with the note on your device, and a recording can run for up to two hours. It does not show a live transcript during the call, and it is built for one person, not for a team's shared meeting history. Transcription runs online and uses credits.",
      ],
      link: { href: "/compare/otter", label: "NeuVault vs Otter" },
    },
    faqs: [
      {
        question: "Can Otter record without joining the meeting?",
        answer:
          "Yes. Otter's Mac and Windows app can record without sending its notetaker into the call.",
      },
      {
        question: "Which meeting note apps keep the audio?",
        answer:
          "It varies. Some keep the recording, and Granola deletes the audio after transcription. Check before relying on one if you need to listen back.",
      },
      {
        question: "Do bot-free recorders tell the other participants?",
        answer:
          "Generally no. Nothing joins or announces itself, so telling people is your responsibility.",
      },
    ],
    related: ["record-zoom-meeting-without-a-bot", "do-you-have-to-tell-people-you-are-recording"],
  },
  {
    slug: "how-to-choose-a-notes-app",
    title: "How to choose a notes app you will not outgrow",
    metaTitle: "How to Choose a Notes App You Won't Outgrow",
    metaDescription:
      "Check six things before choosing a notes app: where notes live, how you get them out, your devices, offline use, search, and how the company is paid.",
    topic: "Switching apps",
    keyword: "how to choose a note taking app",
    datePublished: "2026-11-30",
    cover: cover("how-to-choose-a-notes-app", "A compass over a set of notes app icons"),
    answer:
      "Choose on six questions, in this order: where your notes are stored, how you would export them, whether it runs on every device you use, whether it works offline, how good its search is, and how the company makes money. Features come after those.",
    intro:
      "People choose a notes app for a feature they saw in a video and leave it three years later for a reason nobody mentioned: the price changed, a device was dropped, or their notes turned out to be hard to take with them. The things that decide whether an app lasts are rarely on the feature list.",
    sections: [
      {
        heading: "The six questions",
        table: {
          head: ["Question", "Why it matters"],
          rows: [
            ["Where do my notes live?", "On your device or on the company's servers. It decides who can lose them"],
            ["How do I get them out?", "A full export in an ordinary format is your exit"],
            ["Does it run on all my devices?", "Including the one you may buy next"],
            ["Does it work offline?", "Notes you cannot open on a plane are not much use"],
            ["Can I find things?", "After a year, search matters more than organization"],
            ["How is the company paid?", "Free apps change their terms; know what you are the customer for"],
          ],
        },
      },
      {
        heading: "Run the exit test before you move in",
        steps: [
          "Create ten notes with text, an image, a checklist and a link.",
          "Export them all.",
          "Open the export in a different app.",
          "See what survived.",
        ],
        paragraphs: ["Ten minutes now tells you what leaving would cost in five years. If there is no export, you have your answer."],
      },
      {
        heading: "Match the app to the notes",
        bullets: [
          "Quick lists and thoughts: a simple, fast app matters most.",
          "Long writing and research: structure, links and export.",
          "Documents, scans and recordings: storage, search and reminders.",
          "Shared work: real-time editing and permissions.",
        ],
        paragraphs: ["One app rarely wins at all four. Using two that are each good at their job is not a failure of organization."],
      },
      {
        heading: "Signs you will outgrow it",
        bullets: [
          "A limit on the number of notes or devices on the plan you would use.",
          "No app for one of your devices.",
          "Search that only matches titles.",
          "No export, or export of one note at a time.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Against the six questions: NeuVault stores notes and files on your device, runs on Mac, Windows, iPhone and Android, and works offline for everything you have saved. Search covers titles, summaries, tags and groups. It is paid for by plans that include AI credits, and storing and browsing never use credits.",
        "On export, be clear-eyed: any note exports as PDF, Word or Markdown, a Vault Map exports as one package, and an encrypted backup holds everything. A one-click export of every note as plain files is not offered.",
      ],
      link: { href: "/compare", label: "Compare NeuVault with other apps" },
    },
    faqs: [
      {
        question: "What is the most important thing in a notes app?",
        answer:
          "That you can get your notes out. Every other weakness can be lived with; being locked in cannot.",
      },
      {
        question: "Should I use one notes app or several?",
        answer:
          "One if it does what you need. Two is fine when their jobs are different, such as shared work in one and personal documents in another.",
      },
      {
        question: "Are free notes apps safe to rely on?",
        answer:
          "Many are. Check their limits, how the company earns money, and that export works, because free plans change more often than paid ones.",
      },
    ],
    related: ["evernote-alternatives-how-to-choose", "what-local-first-means"],
  },
  {
    slug: "notes-apps-that-work-offline",
    title: "Notes apps that work offline",
    metaTitle: "Notes Apps That Work Offline",
    metaDescription:
      "Some notes apps store everything on your device and others only cache a few pages. How to tell them apart, and how to test one before you depend on it.",
    topic: "Switching apps",
    keyword: "note taking app offline",
    datePublished: "2026-11-30",
    cover: cover("notes-apps-that-work-offline", "A notes app open on a laptop with the Wi-Fi turned off"),
    answer:
      "Apps that keep your notes on the device work fully offline: Apple Notes, Obsidian and NeuVault are examples. Cloud apps vary: Notion works offline only for pages you marked in advance. The only reliable check is to turn on airplane mode and try.",
    intro:
      "Works offline can mean two very different things. For some apps it means everything you have ever saved opens instantly with no signal. For others it means the three pages you happened to open yesterday. You find out which on a flight, which is the wrong time.",
    sections: [
      {
        heading: "Two kinds of offline",
        table: {
          head: ["", "Stored on your device", "Cloud with an offline mode"],
          rows: [
            ["What opens offline", "Everything", "What was downloaded beforehand"],
            ["Editing offline", "Yes", "Usually, for downloaded pages"],
            ["Search offline", "Yes", "Often limited"],
            ["Risk", "The device holds the only copy until you back up", "You forgot to download the page you need"],
          ],
        },
      },
      {
        heading: "The airplane mode test",
        steps: [
          "Turn on airplane mode.",
          "Open the app and a note you have not looked at for months.",
          "Edit it, and create a new note.",
          "Search for a word.",
          "Turn the connection back on and check that your changes are still there.",
        ],
        paragraphs: ["If all five work, the app is offline in the sense that matters."],
      },
      {
        heading: "What usually still needs a connection",
        bullets: [
          "Syncing changes to your other devices.",
          "AI features, such as summaries and transcription.",
          "Sharing a note with someone.",
          "Attachments that were not downloaded.",
        ],
      },
      {
        heading: "If you travel or have poor internet",
        paragraphs: [
          "Choose an app that stores notes on the device, and before a trip open it once with the connection on so everything is up to date. Then back up, because the price of full offline access is that your device holds the copy.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault stores your notes and files on your device. With no connection you can browse and search what you saved, read documents, edit notes and manage Planner tasks. New scans and uploads you add offline wait in a queue.",
        "What needs a connection: organizing with AI, transcription, Nova, converting a note to PDF or Word, and syncing Planner tasks and reminders. The desktop app also has an Offline mode setting, if you want to stay off the network deliberately.",
      ],
      link: { href: "/digital-personal-document-vault", label: "A local-first vault for important documents" },
    },
    faqs: [
      {
        question: "Does Notion work offline?",
        answer:
          "Partly. Pages you mark as available offline open without a connection, and paid plans also download recent and favorite pages. Other pages do not.",
      },
      {
        question: "Which notes apps keep notes on the device?",
        answer:
          "Apple Notes, Obsidian and NeuVault are examples. Apps like these open everything you have saved without a connection.",
      },
      {
        question: "Will my offline changes be lost?",
        answer:
          "Not in a well-built app. Changes are saved on the device and synced when you reconnect. Test it once before you rely on it.",
      },
    ],
    related: ["what-local-first-means", "notion-or-a-local-first-notes-app"],
  },
  {
    slug: "how-to-export-notes-to-pdf-or-word",
    title: "How to export your notes to PDF or Word",
    metaTitle: "How to Export Your Notes to PDF or Word",
    metaDescription:
      "Use your notes app's Export or Share menu, or Print and Save as PDF, which works in almost every app. When to choose PDF, Word or Markdown.",
    topic: "Switching apps",
    keyword: "export notes to pdf",
    datePublished: "2026-11-30",
    cover: cover("how-to-export-notes-to-pdf-or-word", "A note being saved as a PDF file and a Word file"),
    answer:
      "Look for Export or Share in the note's menu and choose PDF or Word. If the app has no export, use Print and pick Save as PDF, which works almost everywhere. Choose PDF to send a finished note, and Word when someone needs to edit it.",
    intro:
      "A note is only useful to other people in a format they can open. Nobody outside your notes app can read its internal format, so sharing, filing and backing up all come down to the same step: getting the note out as an ordinary file.",
    sections: [
      {
        heading: "Which format to choose",
        table: {
          head: ["Format", "Use it when", "Keep in mind"],
          rows: [
            ["PDF", "Sending a finished note, or filing a record", "Looks the same everywhere; hard to edit"],
            ["Word", "Someone needs to edit or comment", "Layout can shift between programs"],
            ["Markdown", "Moving notes to another notes app", "Plain text with simple formatting marks"],
            ["HTML", "Keeping formatting and images together", "Opens in any browser"],
          ],
        },
      },
      {
        heading: "The export that works in almost every app",
        steps: [
          "Open the note.",
          "Choose Print. On a phone, it is usually under Share.",
          "On a Mac, open the PDF menu and choose Save as PDF. On Windows, choose Microsoft Print to PDF as the printer. On a phone, pinch outward on the print preview and share the result.",
          "Save the file.",
        ],
        paragraphs: ["This gives you a PDF even when the app has no export feature at all."],
      },
      {
        heading: "Before you send it",
        bullets: [
          "Open the exported file and read it. Tables, images and checklists are what break.",
          "Check the page breaks on a long note.",
          "Remove anything private that was fine in your notes and not in a shared document.",
          "Give the file a name that says what it is.",
        ],
      },
      {
        heading: "Exporting many notes",
        paragraphs: [
          "Some apps export one note at a time and some export everything at once. If you are choosing an app, check this before you fill it. If you are leaving one, a batch export in Markdown or HTML keeps the most, and PDF is the safest way to preserve how a note looked.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, open a note and use Share to export it as PDF, Word or Markdown. PDF and Word are made online; Markdown is made on your device, so it works with no connection. A whole Vault Map exports as Markdown, Word or PDF too.",
        "There is no one-click export of every note as separate files. For a complete copy of your vault, use the encrypted backup, which you keep and restore with your Recovery Key.",
      ],
      link: { href: "/notes-export", label: "Export notes to PDF and Word" },
    },
    faqs: [
      {
        question: "How do I save a note as a PDF?",
        answer:
          "Use the app's Export or Share menu if it offers PDF. Otherwise choose Print and then Save as PDF, which works in nearly every app.",
      },
      {
        question: "Should I export notes as PDF or Word?",
        answer:
          "PDF for a finished note that should look the same for everyone. Word when the other person needs to change it.",
      },
      {
        question: "What is Markdown export for?",
        answer:
          "Moving notes between apps. Markdown is plain text with simple marks for headings and lists, and most notes apps can read it.",
      },
    ],
    related: ["how-to-move-notes-out-of-evernote", "how-to-choose-a-notes-app"],
  },
];
