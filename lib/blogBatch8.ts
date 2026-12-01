import type { BlogImage, BlogPost } from "./blog";

/**
 * Posts 66 to 75: AI and your own files. Same rules as lib/blog.ts.
 * What is said about the NeuVault connector matches app/connectors/page.tsx, which was
 * checked against the desktop app and server on 2026-11-30.
 */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

const CONNECTORS = { href: "/connectors", label: "Use NeuVault with ChatGPT and Claude" };
const AI_USE_CASE = { href: "/use-cases/ask-ai-about-your-files", label: "Ask ChatGPT or Claude about your own files" };

/** True of the connector wherever it is described. */
const needsNeuVaultOpen =
  "NeuVault answers while it is open, signed in and unlocked on your computer. Your vault stays on that computer; the AI app asks NeuVault for what it needs, and whatever it reads is shared with the company that runs the AI app, under that company's privacy policy.";

export const blogBatch8: BlogPost[] = [
  {
    slug: "let-chatgpt-read-your-documents",
    title: "How to let ChatGPT read your own documents",
    metaTitle: "How to Let ChatGPT Read Your Own Documents",
    metaDescription:
      "Upload a file into the chat, keep files in a project, or connect an app that holds your documents. Three ways to let ChatGPT read your own files.",
    topic: "AI and your files",
    keyword: "chatgpt read my documents",
    datePublished: "2026-11-30",
    cover: cover("let-chatgpt-read-your-documents", "A chat window with a document attached and an answer drawn from it"),
    answer:
      "There are three ways. Upload a file into the chat for a one-off question. Keep a set of files in a project for ongoing work. Or connect an app that holds your documents, so ChatGPT can look things up without you uploading each file.",
    intro:
      "ChatGPT knows a great deal about the world and nothing about your lease, your insurance policy or last Tuesday's meeting. To get answers about your own documents, it needs to see them. How you show them decides how convenient it is and how much of your material ends up with OpenAI.",
    sections: [
      {
        heading: "The three ways",
        table: {
          head: ["Way", "Good for", "Keep in mind"],
          rows: [
            ["Upload into the chat", "One question about one file", "You upload again in each new chat"],
            ["A project with files", "Ongoing work on the same set of documents", "Files are stored in your ChatGPT account"],
            ["A connector to another app", "Asking across everything you have saved", "The app must be connected and allowed"],
          ],
        },
        paragraphs: ["What is available depends on your ChatGPT plan, and OpenAI changes these features often, so check its help pages for your plan."],
      },
      {
        heading: "Uploading a file",
        steps: [
          "Start a chat and attach the file with the paperclip or plus button.",
          "Ask your question, naming what you want: the notice period, the total, the dates.",
          "Ask it to quote the passage it used, so you can check it.",
        ],
        paragraphs: ["Scanned documents work less well than files with real text. If the answer seems off, the scan may be the reason."],
      },
      {
        heading: "Ask so you can verify",
        bullets: [
          "Ask for the page or section the answer came from.",
          "Ask what the document does not say, to catch guesses.",
          "For numbers and dates, open the document and check.",
          "Do not rely on it for legal, medical or financial decisions without reading the source yourself.",
        ],
      },
      {
        heading: "Think before you upload",
        paragraphs: [
          "A file you upload is sent to OpenAI. Whether it can be used to improve its models depends on your plan and settings, which you can review in ChatGPT's data controls. For anything sensitive, check those settings first, or leave it out.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault can be the app ChatGPT connects to. In NeuVault on your computer, open Connectors and turn on Allow ChatGPT and Claude. In ChatGPT, add NeuVault as a custom connector with the address shown, sign in with your NeuVault email, and choose what ChatGPT may do. ChatGPT offers custom connectors on its paid plans; connecting is free on every NeuVault plan.",
        needsNeuVaultOpen,
      ],
      link: CONNECTORS,
    },
    faqs: [
      {
        question: "Can ChatGPT read a PDF?",
        answer:
          "Yes. Attach it to the chat. PDFs with real text work best; scanned pages depend on how clear the scan is.",
      },
      {
        question: "Does ChatGPT keep the files I upload?",
        answer:
          "Files are stored with the chat or project until you delete them. How they are used depends on your plan and data settings.",
      },
      {
        question: "Can ChatGPT search all my documents at once?",
        answer:
          "Only through a project or a connector. A single chat sees the files attached to it.",
      },
    ],
    related: ["connect-claude-to-your-files", "is-it-safe-to-give-ai-your-documents"],
  },
  {
    slug: "connect-claude-to-your-files",
    title: "How to connect Claude to your files",
    metaTitle: "How to Connect Claude to Your Files",
    metaDescription:
      "Attach files to a chat, add them to a project, or add a connector so Claude can look things up in an app you already use. How each one works.",
    topic: "AI and your files",
    keyword: "connect claude to files",
    datePublished: "2026-11-30",
    cover: cover("connect-claude-to-your-files", "A connector plug linking a chat assistant to a folder of documents"),
    answer:
      "Attach a file to a chat for a quick question, add files to a project to reuse them, or add a connector so Claude can search and read documents kept in another app. Connectors are added in Claude's settings, under Connectors.",
    intro:
      "Claude is good at reading long documents and answering questions about them. The limit is that it only knows what you give it. There are three ways to give it your files, and they differ in how much setup they need and where your documents end up.",
    sections: [
      {
        heading: "Three ways to give Claude your files",
        table: {
          head: ["Way", "How", "Best when"],
          rows: [
            ["Attach to a chat", "Drag a file into the message box", "You have one document and one question"],
            ["Add to a project", "Put files in the project's knowledge", "You return to the same documents often"],
            ["Add a connector", "Settings, then Connectors", "Your documents live in another app"],
          ],
        },
        paragraphs: ["Features and limits depend on your Claude plan. Anthropic's help pages list what yours includes."],
      },
      {
        heading: "Adding a connector",
        steps: [
          "In Claude, open Settings and find Connectors.",
          "Choose one from the list, or add a custom connector with the address its maker gives you.",
          "Sign in to the other app when asked, and choose what Claude may do.",
          "In a chat, ask a question that needs your documents. Claude asks before it uses a connector until you allow it always.",
        ],
        paragraphs: ["A connector added to your Claude account works in Claude Desktop, on the web and in the phone app."],
      },
      {
        heading: "What changes with a connector",
        bullets: [
          "You stop uploading the same files again and again.",
          "Claude can search across everything the connector exposes, then open what it needs.",
          "With permission, it can also save things back: a note, a summary, a reminder.",
          "The other app decides what Claude is allowed to see.",
        ],
      },
      {
        heading: "Keep control",
        paragraphs: [
          "Give a connector only the access a task needs. Most let you allow reading without allowing changes. Review connected apps now and then, and disconnect any you no longer use.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "To connect NeuVault: on your computer, open Connectors in NeuVault and turn on Allow ChatGPT and Claude. In Claude, go to Settings, then Customize, then Connectors, add a custom connector named NeuVault with the address shown, and sign in with your NeuVault email and the code we send. Claude can then search, read and save in your vault, set reminders and add Planner tasks. It cannot delete anything.",
        needsNeuVaultOpen,
      ],
      link: CONNECTORS,
    },
    faqs: [
      {
        question: "Can Claude read files on my computer?",
        answer:
          "Only files you attach, add to a project, or expose through a connector or desktop integration. It cannot browse your computer on its own in a normal chat.",
      },
      {
        question: "What is a custom connector in Claude?",
        answer:
          "A connection to an app that is not in Claude's built-in list. You add it by entering the address the app's maker provides.",
      },
      {
        question: "Does a connector work on my phone?",
        answer:
          "Yes. Once it is added to your Claude account, the phone app can use it too.",
      },
    ],
    related: ["let-chatgpt-read-your-documents", "what-is-an-mcp-connector"],
  },
  {
    slug: "what-is-an-mcp-connector",
    title: "What is an MCP connector, in plain words?",
    metaTitle: "What Is an MCP Connector, in Plain Words?",
    metaDescription:
      "An MCP connector lets an AI app like ChatGPT or Claude use another app's data and actions through one standard plug. What it does and how safe it is.",
    topic: "AI and your files",
    keyword: "what is mcp connector",
    datePublished: "2026-11-30",
    cover: cover("what-is-an-mcp-connector", "A puzzle piece joining an AI assistant to another app"),
    answer:
      "An MCP connector is a standard plug between an AI app and another app. It lets ChatGPT or Claude ask that app questions and, with your permission, do things in it. MCP stands for Model Context Protocol, an open standard introduced by Anthropic in 2024.",
    intro:
      "You will see the letters MCP wherever AI apps talk about connecting to your tools. The name is technical and the idea is not. It is the difference between describing your calendar to an assistant and letting the assistant look at it.",
    sections: [
      {
        heading: "The idea, with an everyday comparison",
        paragraphs: [
          "Think of a wall socket. Any lamp can plug into any socket because both follow the same standard. Before MCP, every AI app needed a separate, custom-built link to every other app. With MCP, an app builds one connector and any AI app that supports the standard can use it.",
        ],
      },
      {
        heading: "What a connector can offer",
        table: {
          head: ["Kind", "Meaning", "Example"],
          rows: [
            ["Reading", "The AI can look something up", "Find my lease and read the notice clause"],
            ["Acting", "The AI can do something for you", "Set a reminder for March 1"],
            ["Saving", "The AI can put something in the app", "Save this summary as a note"],
          ],
        },
        paragraphs: ["Each connector decides which of these it offers. The AI app can only do what the connector allows."],
      },
      {
        heading: "Who is in control",
        bullets: [
          "You choose which connectors to add.",
          "You sign in to the other app yourself, and it decides what to share.",
          "Most AI apps ask before using a connector until you allow it.",
          "You can disconnect at any time, from either side.",
        ],
      },
      {
        heading: "Is it safe?",
        paragraphs: [
          "A connector is as trustworthy as the company that made it and the permissions you grant. Anything the AI reads through a connector is sent to the AI company to be processed. Add connectors only from makers you trust, allow the least access that does the job, and be wary of one that asks for more than it needs.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault has an MCP connector. Add it to ChatGPT or Claude and they can search your vault by title, summary, tags and group, read what is inside notes and documents, save new things, set reminders, add Planner tasks and build Vault Maps. They cannot delete anything, and they cannot open an item you have marked as protected.",
        needsNeuVaultOpen,
      ],
      link: CONNECTORS,
    },
    faqs: [
      {
        question: "What does MCP stand for?",
        answer:
          "Model Context Protocol. It is an open standard for connecting AI apps to other apps and data.",
      },
      {
        question: "Do I need to be technical to use a connector?",
        answer:
          "No. You add it in the AI app's settings and sign in. The standard is technical; using it is not.",
      },
      {
        question: "Which AI apps support MCP connectors?",
        answer:
          "Claude and ChatGPT both support them, with availability depending on your plan, and a growing number of other AI tools do too.",
      },
    ],
    related: ["connect-claude-to-your-files", "what-ai-can-and-cannot-do-with-your-files"],
  },
  {
    slug: "is-it-safe-to-give-ai-your-documents",
    title: "Is it safe to give AI your documents?",
    metaTitle: "Is It Safe to Give AI Your Documents?",
    metaDescription:
      "A document you give an AI app goes to that company's servers. Check three things first: whether it trains on your data, how long it is kept, and who sees it.",
    topic: "AI and your files",
    keyword: "is it safe to upload documents to ai",
    datePublished: "2026-11-30",
    cover: cover("is-it-safe-to-give-ai-your-documents", "A document passing through a shield before reaching an AI assistant"),
    answer:
      "It can be, if you check three things first: whether the company uses your content to train its models, how long it keeps what you send, and who else can see it. Whatever the answers, a document you give an AI app leaves your device and goes to that company's servers.",
    intro:
      "Asking an AI about a contract or a medical letter is useful, and it means handing a copy to a company. That is not a reason never to do it. It is a reason to know what happens to the copy, the same way you would before emailing the document to anyone.",
    sections: [
      {
        heading: "What actually happens to the file",
        steps: [
          "Your document is sent over the internet to the AI company.",
          "It is processed there to produce the answer.",
          "It may be stored: with your chat history, in logs, or both.",
          "Depending on the plan and your settings, it may be used to improve the company's models.",
        ],
      },
      {
        heading: "Three things to check",
        table: {
          head: ["Question", "Where to look"],
          rows: [
            ["Is my content used for training?", "The app's data or privacy settings; business plans often differ from personal ones"],
            ["How long is it kept?", "The privacy policy, and whether deleting a chat deletes the file"],
            ["Who can see it?", "Whether staff can review conversations, and under what conditions"],
          ],
        },
        paragraphs: ["These answers differ between companies and between plans from the same company, and they change. Read the current version, not a summary from last year."],
      },
      {
        heading: "What to keep out, or redact first",
        bullets: [
          "Passwords, PINs and recovery codes. Never.",
          "Full identity document numbers and bank details, unless the task needs them.",
          "Other people's private information, which is not yours to share.",
          "Anything covered by a confidentiality agreement or your employer's policy.",
        ],
        paragraphs: ["Often you can ask about a document after removing the sensitive lines. The clause you are asking about rarely includes your account number."],
      },
      {
        heading: "Lower-risk ways to do it",
        bullets: [
          "Turn off training on your content in the app's settings, where that is offered.",
          "Use a temporary or private chat mode for one-off questions.",
          "Share only the pages you are asking about.",
          "For the most sensitive material, run a model on your own computer, so nothing leaves it.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault keeps your files on your own device. When you use an AI feature, such as organizing a document, that item is sent to NeuVault's servers and our AI provider to be processed. It is not used to train AI models, our server does not keep your files afterwards, and our AI provider may keep processing logs for up to 30 days for safety monitoring.",
        "You choose item by item: saving to your Inbox uses no AI and sends nothing. If you connect ChatGPT or Claude, what they read from your vault is shared with that company under its own policy, and items you mark as protected cannot be opened by them.",
      ],
      link: { href: "/privacy-policy", label: "NeuVault privacy policy" },
    },
    faqs: [
      {
        question: "Do AI companies train on my documents?",
        answer:
          "Some do by default on personal plans, and many let you turn it off. Business plans usually do not. Check the data settings of the app and plan you use.",
      },
      {
        question: "Is deleting the chat enough to remove my file?",
        answer:
          "It removes it from your history. Copies in logs or backups may persist for a period stated in the company's privacy policy.",
      },
      {
        question: "Is there a way to use AI without sending files anywhere?",
        answer:
          "Yes. A model that runs on your own computer keeps everything local. It needs a capable computer and is usually less powerful than the large online models.",
      },
    ],
    related: ["ask-ai-about-a-pdf-what-leaves-your-computer", "let-chatgpt-read-your-documents"],
  },
  {
    slug: "ask-ai-about-a-pdf-what-leaves-your-computer",
    title: "How to ask AI about a PDF, and what leaves your computer",
    metaTitle: "Ask AI About a PDF: What Leaves Your Computer",
    metaDescription:
      "Uploading a PDF sends the whole file. A connector sends what the AI reads. A local model sends nothing. Three ways to ask AI about a PDF, compared.",
    topic: "AI and your files",
    keyword: "ask ai about pdf privately",
    datePublished: "2026-11-30",
    cover: cover("ask-ai-about-a-pdf-what-leaves-your-computer", "A PDF with a magnifying glass and an arrow showing what is sent out"),
    answer:
      "There are three ways, and they differ in what leaves your computer. Uploading the PDF sends the whole file to the AI company. A connector sends the parts the AI reads. A model running on your own computer sends nothing at all.",
    intro:
      "People often ask for a way to question a PDF without uploading it. The honest answer is that an online AI has to receive the text it is answering about. What you can choose is how much it receives, and whether it goes online at all.",
    sections: [
      {
        heading: "The three ways, side by side",
        table: {
          head: ["", "Upload to a chatbot", "A connector", "A local model"],
          rows: [
            ["What is sent", "The whole file", "What the AI opens to answer", "Nothing"],
            ["Where the file stays", "A copy in your chat account", "In the app that holds it", "On your computer"],
            ["Quality of answers", "Best", "Best", "Good, depends on your computer"],
            ["Setup", "None", "A few minutes, once", "More, and a capable computer"],
          ],
        },
      },
      {
        heading: "Uploading: simplest, least private",
        paragraphs: [
          "Attach the PDF and ask. The complete document goes to the AI company and is stored with the chat. Fine for a public report or a manual. Think twice for a contract or a medical record.",
        ],
      },
      {
        heading: "A connector: the file stays where it is",
        paragraphs: [
          "With a connector, the AI app asks the app that holds your documents for what it needs. Your PDF is not copied into the chat account. Be clear about the limit, though: the text the AI reads to answer you is still sent to the AI company. It is less exposure, not none.",
        ],
      },
      {
        heading: "A local model: nothing leaves",
        paragraphs: [
          "Free tools such as Ollama and LM Studio let you run an AI model on your own computer. You load the PDF into a local app and ask. Nothing is sent anywhere. The cost is setup, a reasonably powerful computer, and answers that are usually a step behind the large online models on long or complex documents.",
        ],
      },
      {
        heading: "Whichever you use, check the answer",
        bullets: [
          "Ask for the page and the exact words it relied on.",
          "Open the PDF and read that passage.",
          "Be especially careful with scanned PDFs, where text recognition can misread a figure.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault is the connector option. Your PDFs stay in your vault on your computer, and ChatGPT or Claude ask NeuVault for the document they need. You can limit what they may do, and items you mark as protected cannot be opened by an AI app at all.",
        "What the AI app reads is shared with that company under its privacy policy, so this reduces what you hand over; it does not make the question private. NeuVault's own assistant, Nova, also runs online and uses credits.",
      ],
      link: AI_USE_CASE,
    },
    faqs: [
      {
        question: "Can I ask AI about a PDF without uploading it?",
        answer:
          "Only with a model that runs on your own computer. Any online AI has to receive the text it answers about, whether you upload the file or it reads it through a connector.",
      },
      {
        question: "Is a connector more private than uploading?",
        answer:
          "Somewhat. The file is not stored in your chat account, and the AI reads only what it needs. What it reads is still sent to the AI company.",
      },
      {
        question: "Do local AI models work well on documents?",
        answer:
          "For summaries and simple questions on short documents, yes. For long or complex ones, the large online models are usually more accurate.",
      },
    ],
    related: ["is-it-safe-to-give-ai-your-documents", "what-is-an-mcp-connector"],
  },
  {
    slug: "set-reminders-by-talking-to-chatgpt",
    title: "How to set reminders by talking to ChatGPT",
    metaTitle: "How to Set Reminders by Talking to ChatGPT",
    metaDescription:
      "ChatGPT can remind you itself on some plans, or set the reminder in another app through a connector, where it can stay attached to the document.",
    topic: "AI and your files",
    keyword: "chatgpt set reminders",
    datePublished: "2026-11-30",
    cover: cover("set-reminders-by-talking-to-chatgpt", "A chat message asking for a reminder and a bell confirming it"),
    answer:
      "There are two ways. On some plans ChatGPT can schedule a reminder itself, which arrives as a message from ChatGPT. Or, through a connector, it can set the reminder in an app you already use for reminders, where it sits with your other dates.",
    intro:
      "Saying remind me to renew the car insurance on March 1 is easier than opening an app, finding the right screen and typing a date. The question is where that reminder ends up, because a reminder is only useful if it reaches you in a place you look.",
    sections: [
      {
        heading: "Two places the reminder can live",
        table: {
          head: ["", "Inside ChatGPT", "In your reminders app, through a connector"],
          rows: [
            ["How you get it", "A notification or message from ChatGPT", "Your reminder app's normal alert"],
            ["Seen alongside your other dates", "No", "Yes"],
            ["Attached to a document", "No", "If the app supports it"],
            ["Needs", "A plan that includes scheduled tasks", "A connector to that app"],
          ],
        },
        paragraphs: ["ChatGPT's own scheduling features vary by plan and change over time. Its help pages say what your plan includes."],
      },
      {
        heading: "Say it so it cannot be misread",
        bullets: [
          "Give the full date: March 1, 2027, not next month.",
          "Give a time, or say all day.",
          "Say what to do, not only the topic: renew car insurance and compare two quotes.",
          "Say if it repeats: every year.",
        ],
      },
      {
        heading: "Always read it back",
        paragraphs: [
          "Ask ChatGPT to confirm the reminder it set, with the date and time. Voice input mishears numbers, and fifteenth and fiftieth are easy to confuse. A wrong reminder is worse than none, because you trust it.",
        ],
      },
      {
        heading: "Good uses",
        bullets: [
          "While reading a document: remind me a month before this policy renews.",
          "While planning: remind me every Monday to send the report.",
          "On the move, by voice: remind me to book the inspection tomorrow at nine.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "With the NeuVault connector, ask ChatGPT or Claude to set a reminder in NeuVault. It can attach the reminder to a document, photo, note, web page or Vault Map already in your vault, or set one for anything else with no document at all. Reminders can repeat every week, month or year.",
        "It then appears in NeuVault's Reminders with your other dates. You can also ask what is coming up, or mark a reminder done. NeuVault needs to be open and unlocked on your computer when you ask.",
      ],
      link: CONNECTORS,
    },
    faqs: [
      {
        question: "Can ChatGPT set reminders?",
        answer:
          "On plans that include scheduled tasks, it can remind you itself. Through a connector, it can also set reminders in another app.",
      },
      {
        question: "Will a ChatGPT reminder show in my phone's reminders app?",
        answer:
          "Not on its own. A reminder set inside ChatGPT stays in ChatGPT. To have it in another app, that app needs a connector.",
      },
      {
        question: "Can I set a repeating reminder by voice?",
        answer:
          "Yes. Say how often it repeats, and ask for the reminder to be read back so you can check the date.",
      },
    ],
    related: ["use-voice-to-ask-about-your-documents", "document-expiration-reminders"],
  },
  {
    slug: "what-ai-can-and-cannot-do-with-your-files",
    title: "What AI can and cannot do with your files",
    metaTitle: "What AI Can and Cannot Do With Your Files",
    metaDescription:
      "AI is good at summarizing, finding, extracting and drafting from your documents. It is unreliable with exact figures and cannot know what is missing.",
    topic: "AI and your files",
    keyword: "ai document assistant",
    datePublished: "2026-11-30",
    cover: cover("what-ai-can-and-cannot-do-with-your-files", "Two columns: tasks an AI assistant does well and tasks it does poorly"),
    answer:
      "AI is reliable at summarizing a document, finding the part that answers a question, pulling out names and dates, and drafting from what you give it. It is unreliable with exact figures, with anything the document does not say, and with judgment that depends on your situation.",
    intro:
      "AI document tools are sold as if they understand your paperwork. They do something narrower and still very useful: they read quickly and write fluently. Knowing where that helps and where it misleads is the whole skill of using them.",
    sections: [
      {
        heading: "Where it helps, and where to be careful",
        table: {
          head: ["Good at", "Be careful with"],
          rows: [
            ["Summarizing a long document", "Exact numbers, totals and dates"],
            ["Finding the clause that answers a question", "Saying what a document does not contain"],
            ["Listing names, dates and amounts", "Poor scans and handwriting"],
            ["Comparing two versions", "Legal, medical or financial judgment"],
            ["Drafting a reply or a summary", "Anything outside the documents it was given"],
          ],
        },
      },
      {
        heading: "Why it gets things wrong",
        bullets: [
          "It predicts plausible text. A plausible date is not always the right date.",
          "It may fill a gap with a guess instead of saying the document is silent.",
          "Long documents can exceed what it reads carefully, so details in the middle get lost.",
          "A scan is turned into text first, and mistakes there carry through.",
        ],
      },
      {
        heading: "How to get dependable answers",
        steps: [
          "Ask one clear question at a time.",
          "Ask it to quote the passage it used and give the page.",
          "Tell it to say not stated when the document does not answer.",
          "Check every figure and date against the source.",
        ],
      },
      {
        heading: "What stays your job",
        paragraphs: [
          "Deciding. AI can tell you what the notice clause says. It cannot tell you whether to give notice. Use it to read faster and to find things, and keep the decisions, and the responsibility for them, with you.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, AI does specific jobs. When you organize an item it writes a title, a summary and tags, files it in a group, and finds dates that need action. Nova answers questions from your own vault. Through the connector, ChatGPT and Claude can search, read and save in your vault, set reminders, add Planner tasks and build Vault Maps.",
        "The limits are deliberate: AI apps cannot delete anything, cannot open items you mark as protected, and only work while NeuVault is open on your computer. And the general rule applies here too: check a date or figure the AI found against the document.",
      ],
      link: AI_USE_CASE,
    },
    faqs: [
      {
        question: "Can I trust an AI summary of a document?",
        answer:
          "For the gist, usually. For anything you will act on, read the relevant part of the document yourself.",
      },
      {
        question: "Why does AI sometimes make things up?",
        answer:
          "It generates likely text. When the source does not contain an answer, it may produce one anyway unless you tell it to say so.",
      },
      {
        question: "Can AI read scanned documents?",
        answer:
          "Yes, after text recognition. Clear printed scans work well; faint or handwritten ones produce errors that carry into the answers.",
      },
    ],
    related: ["how-ai-finds-dates-in-documents", "is-it-safe-to-give-ai-your-documents"],
  },
  {
    slug: "how-ai-finds-dates-in-documents",
    title: "How AI finds dates in documents",
    metaTitle: "How AI Finds Dates in Documents",
    metaDescription:
      "AI reads a document's text, picks out its dates and works out which need action, such as an expiry or due date. How it works and where it slips.",
    topic: "AI and your files",
    keyword: "ai extract dates from documents",
    datePublished: "2026-11-30",
    cover: cover("how-ai-finds-dates-in-documents", "A document with one date highlighted and labeled as the expiry date"),
    answer:
      "It works in three steps. First the document is turned into text, using text recognition if it is a scan. Then a language model reads the text and lists the dates in it. Finally it works out what each date means and which ones need you to act.",
    intro:
      "A policy document can contain a dozen dates: when it was printed, when coverage starts, when it ends, when a payment is due. A person skims and knows which one matters. Getting software to do the same is harder than it looks, and it helps to know how it is done.",
    sections: [
      {
        heading: "Step by step",
        steps: [
          "Text. A PDF with real text is read directly. A scan or photo goes through text recognition first.",
          "Dates. The model finds every date, in whatever form it is written.",
          "Meaning. It uses the words around each date to label it: expiry, renewal, payment due, appointment.",
          "Action. It separates dates that need you to do something from dates that are only background.",
        ],
      },
      {
        heading: "Why the label matters more than the date",
        table: {
          head: ["Date in the document", "What it is", "Needs action?"],
          rows: [
            ["Issued: 3 February 2026", "Issue date", "No"],
            ["Period of cover: 3 Feb 2026 to 2 Feb 2027", "Start and end of cover", "The end date, yes"],
            ["Renewal date: 3 February 2027", "Renewal", "Yes"],
            ["Paid in full on 3 February 2026", "A past payment", "No"],
          ],
        },
        paragraphs: ["Finding four dates is easy. Knowing that only one of them should produce a reminder is the useful part."],
      },
      {
        heading: "Where it slips",
        bullets: [
          "Ambiguous formats. 03/04/2027 is March 4 in some countries and April 3 in others.",
          "Relative dates. Within 30 days of the invoice date requires knowing the invoice date.",
          "Scans. A smudged 3 can be read as an 8.",
          "Dates in tables, stamps and handwriting.",
          "Several documents scanned into one file.",
        ],
      },
      {
        heading: "What this means for you",
        paragraphs: [
          "Treat a date found by AI as a very good first draft. Glance at the document once to confirm it, especially on scans and anything written in a format that could be read two ways. After that, the reminder can be trusted.",
        ],
        image: {
          src: "/blog/date-in-document.png",
          alt: "A policy open in NeuVault with the renewal date it found shown beside the document",
          width: 1600,
          height: 1080,
          caption: "The date that was found, next to the page it came from.",
        },
      },
    ],
    inNeuVault: {
      paragraphs: [
        "When you organize a document with AI, NeuVault reads the text and labels the dates it finds: expiry, renewal, deadline, payment due, appointment and others. Dates that need action become reminders; issue dates and past dates are kept as background.",
        "It runs online and uses credits. The date is shown beside the document in the preview and marked as AI detected in Reminders, so you can check it against the source. Reminders arrive a month, two weeks, two days and a day before, and again on the day.",
      ],
      link: { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
    },
    faqs: [
      {
        question: "Can AI read dates from a scanned document?",
        answer:
          "Yes. The scan is converted to text first. Accuracy depends on how clear the scan is, so check the date on poor copies.",
      },
      {
        question: "How does AI know which date is the expiry date?",
        answer:
          "From the words around it, such as expires, valid until or renewal date, and from the kind of document.",
      },
      {
        question: "Can AI get a date wrong?",
        answer:
          "Yes, particularly with ambiguous formats like 03/04/2027 and with unclear scans. Confirm it against the document once.",
      },
    ],
    related: ["what-is-ocr", "what-ai-can-and-cannot-do-with-your-files"],
  },
  {
    slug: "get-ai-to-organize-your-files",
    title: "How to get AI to organize your files",
    metaTitle: "How to Get AI to Organize Your Files",
    metaDescription:
      "AI can name, summarize, tag and group your files by reading them. What it does well, what to decide yourself, and how to start with one folder.",
    topic: "AI and your files",
    keyword: "ai file organizer",
    datePublished: "2026-11-30",
    cover: cover("get-ai-to-organize-your-files", "A messy folder of files being sorted into labeled groups"),
    answer:
      "AI organizes files by reading them: it gives each one a clear name, a short summary and tags, and puts it in a group. Start with one messy folder, review what it did, and keep your originals until you trust the result.",
    intro:
      "Everyone has a Downloads folder full of files called document(4).pdf. Sorting it by hand means opening each one to see what it is, which is exactly the work AI can do. It reads every file and tells you what it found.",
    sections: [
      {
        heading: "What organizing actually means",
        table: {
          head: ["Step", "Before", "After"],
          rows: [
            ["Name", "scan0047.pdf", "Car insurance policy, Harbourline, 2026-27"],
            ["Summary", "None", "Two sentences on what it is and what matters in it"],
            ["Tags", "None", "Insurance, car, renewal"],
            ["Group", "Downloads", "Insurance, vehicle insurance"],
            ["Dates", "Buried on page 2", "Renewal date found and flagged"],
          ],
        },
      },
      {
        heading: "What AI does well here",
        bullets: [
          "Recognizing what a document is, even with a meaningless file name.",
          "Writing a summary good enough to search by.",
          "Grouping similar documents together.",
          "Doing a hundred files in the time you would do three.",
        ],
      },
      {
        heading: "What is still yours to decide",
        bullets: [
          "Which copy of a duplicate to keep.",
          "What can be deleted.",
          "Where something belongs when it fits two groups.",
          "Whether a private document should be sent to an online AI at all.",
        ],
      },
      {
        heading: "How to start",
        steps: [
          "Pick one folder, not your whole computer.",
          "Use a tool that copies or indexes files, not one that moves or renames your originals.",
          "Review the first twenty results and correct what is wrong.",
          "Then let it run on the rest, and spot-check.",
        ],
        paragraphs: ["Organizing with an online AI means the contents of each file are sent to be read. For a folder of tax and identity documents, check how the tool handles what you send before you start."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, choose Organize with AI and each file gets a title, a summary and tags and is filed in a group and subgroup, with reminders for any dates it finds. On a computer you can choose a folder for NeuVault to watch, and new files are brought in automatically.",
        "Your originals stay where they are, untouched; NeuVault works on its own copy in your vault. Organizing runs online and uses credits, the item is processed and not kept on our server afterwards, and you can rename groups or move things whenever you disagree with it.",
      ],
      link: { href: "/document-organization", label: "Document organization app" },
    },
    faqs: [
      {
        question: "Can AI organize files on my computer?",
        answer:
          "Yes. Tools either rename and move the files themselves or build an organized index beside them. The second kind is safer to start with.",
      },
      {
        question: "Will AI rename or move my original files?",
        answer:
          "It depends on the tool. Check before you run it, and keep a backup. NeuVault leaves originals untouched.",
      },
      {
        question: "How accurate is AI at sorting documents?",
        answer:
          "Good for clearly typed documents, weaker for poor scans and unusual items. Review the first batch and correct it.",
      },
    ],
    related: ["how-ai-finds-dates-in-documents", "folder-structure-for-personal-documents"],
  },
  {
    slug: "use-voice-to-ask-about-your-documents",
    title: "How to use voice to ask about your documents",
    metaTitle: "How to Use Voice to Ask About Your Documents",
    metaDescription:
      "Open voice mode in ChatGPT or Claude, connect the app that holds your documents, and ask out loud. What works well by voice, and what to double-check.",
    topic: "AI and your files",
    keyword: "voice assistant for documents",
    datePublished: "2026-11-30",
    cover: cover("use-voice-to-ask-about-your-documents", "A microphone with sound waves leading to a document answer"),
    answer:
      "Use the voice mode in ChatGPT or Claude with a connector to the app that holds your documents. Tap the voice button, say what you want and name the app, for example: check NeuVault for when my lease ends. Voice is best for quick lookups and for setting reminders.",
    intro:
      "Typing a question about a document is fine at a desk. It is less fine while cooking, driving or walking between meetings, which is often when you remember you needed to check something. Voice assistants built into AI apps can now reach your own documents, if you connect them.",
    sections: [
      {
        heading: "What you need",
        bullets: [
          "ChatGPT or Claude, on your phone or computer.",
          "A connector to the app where your documents are kept.",
          "That app running and signed in, if it holds your files on your own computer.",
        ],
      },
      {
        heading: "How to do it",
        steps: [
          "Open a chat and tap the voice button beside the message box.",
          "Say what you want, and name the app so the assistant uses it.",
          "Listen to the answer, and ask a follow-up if you need more.",
          "For anything important, ask it to read the exact wording, then check it on screen later.",
        ],
      },
      {
        heading: "What works well by voice",
        table: {
          head: ["Works well", "Better typed and read"],
          rows: [
            ["When does my car insurance renew?", "Comparing two contracts clause by clause"],
            ["What is on my plan today?", "Reviewing a long list of figures"],
            ["Remind me to call the landlord on Friday", "Anything where one wrong digit matters"],
            ["Save a note with what we just decided", "Editing a document's wording"],
          ],
        },
      },
      {
        heading: "Two cautions",
        paragraphs: [
          "Voice mishears numbers and names, so have dates and amounts read back to you. And remember who can hear: asking about a medical letter in a shared office tells the room as well as the assistant.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "With the NeuVault connector added to ChatGPT or Claude, voice works for everything the connector does: finding and reading items, saving notes, setting reminders, checking your Planner. Mention NeuVault in what you say, for example: what's on my plan today in NeuVault?",
        "Because the connector belongs to your ChatGPT or Claude account, their phone apps can use it. Your vault stays on your computer, so keep NeuVault open and unlocked there. In Claude, voice works in chats, not in Claude Code or Cowork.",
      ],
      link: CONNECTORS,
    },
    faqs: [
      {
        question: "Can I ask ChatGPT about my documents by voice?",
        answer:
          "Yes, if the documents are available to it through a project or a connector. Use voice mode and say which app to check.",
      },
      {
        question: "Does voice mode work on my phone?",
        answer:
          "Yes. Connectors added to your ChatGPT or Claude account are available in their phone apps.",
      },
      {
        question: "Why should I name the app when I ask?",
        answer:
          "It tells the assistant to look in your documents instead of answering from general knowledge.",
      },
    ],
    related: ["set-reminders-by-talking-to-chatgpt", "let-chatgpt-read-your-documents"],
  },
];
