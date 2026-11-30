import type { BlogImage, BlogPost } from "./blog";

/** Posts 46 to 55: meeting notes and recordings. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

const BOT_FREE = { href: "/meeting-notes-without-a-bot", label: "AI meeting notes without a bot" };
const MEETINGS = { href: "/use-cases/meeting-notes", label: "Turn meetings into notes and next steps" };

/** The same true description of NeuVault's recording, used by the three per-app posts. */
const recordsOnDevice =
  "NeuVault records from your own computer instead of joining the call, so it works the same way with any meeting app and nothing is added to the participant list. On Windows, and on Mac with macOS 14.2 or later, it records your microphone and the call's audio together; otherwise it records your microphone and tells you so.";
const afterRecording =
  "When the meeting ends you get an overview, key points, action items and the full transcript, with speakers labeled when you record it as a Meeting. The recording stays with the note on your device, and a recording can run for up to two hours. Transcription runs online and uses credits. Because nobody is notified by a bot, telling people you are recording is up to you.";

export const blogBatch6: BlogPost[] = [
  {
    slug: "record-zoom-meeting-without-a-bot",
    title: "How to record a Zoom meeting without a bot",
    metaTitle: "How to Record a Zoom Meeting Without a Bot",
    metaDescription:
      "Use Zoom's own Record button if you are the host, or record the audio on your own computer. Two ways to record a Zoom meeting with no bot in the call.",
    topic: "Meeting notes",
    keyword: "record zoom meeting without bot",
    datePublished: "2026-11-30",
    cover: cover("record-zoom-meeting-without-a-bot", "A video call with four participants and no notetaker bot in the list"),
    answer:
      "There are two ways. If you are the host, use Zoom's built-in Record button, which adds no extra participant. If you are not the host, or want your own copy, record the audio on your computer with an app that listens to your device instead of joining the call.",
    intro:
      "A notetaker bot is a participant. It shows up in the list with a name like Notetaker, announces itself, and some organizations block it at the door. Plenty of people want the notes without the extra guest. Here are the ways to get them.",
    sections: [
      {
        heading: "Option 1: Zoom's own recording",
        steps: [
          "Start or join the meeting in the Zoom desktop app.",
          "Click Record. If you are not the host, ask the host to allow you to record.",
          "Choose to record on this computer, or to the cloud if your plan includes it.",
          "Stop the recording, or end the meeting, and Zoom saves the file.",
        ],
        paragraphs: [
          "Local recording is available on free accounts; cloud recording needs a paid plan. Your organization's administrator can turn either off. Everyone in the meeting sees a recording indicator, and people who join later are told as well.",
        ],
      },
      {
        heading: "Option 2: record on your own device",
        paragraphs: [
          "An app on your computer can capture what your microphone hears and what your speakers play. Nothing joins the meeting, so it works when you are a guest and when bots are not allowed. The trade-off is that Zoom does not announce it, so the responsibility to tell people is entirely yours.",
        ],
      },
      {
        heading: "How the three approaches compare",
        table: {
          head: ["", "Zoom's Record button", "A notetaker bot", "Recording on your device"],
          rows: [
            ["Joins as a participant", "No", "Yes", "No"],
            ["Works if you are a guest", "Only with the host's permission", "Only if the host admits it", "Yes"],
            ["Tells participants", "Yes, automatically", "Yes, by joining", "No, you must"],
            ["Where the recording is kept", "Your computer or Zoom's cloud", "The bot company's cloud", "Your computer"],
          ],
        },
      },
      {
        heading: "Always tell people",
        paragraphs: [
          "Recording laws differ by country and state. Some require only one person's consent and others require everyone's. The simple rule that works everywhere is to say at the start that you are recording and why, and to stop if anyone objects.",
        ],
      },
    ],
    inNeuVault: { paragraphs: [recordsOnDevice, afterRecording], link: BOT_FREE },
    faqs: [
      {
        question: "Can I record a Zoom meeting if I am not the host?",
        answer:
          "With Zoom's own recorder, only if the host allows it. Recording the audio on your own device does not need Zoom's permission, but you should still tell everyone.",
      },
      {
        question: "Does Zoom tell participants when a meeting is recorded?",
        answer:
          "Yes, when Zoom's own recording is used. A recording made by a separate app on your computer is not announced by Zoom.",
      },
      {
        question: "Is recording on a free Zoom account possible?",
        answer:
          "Yes, to your own computer. Recording to Zoom's cloud needs a paid plan.",
      },
    ],
    related: ["record-google-meet-without-a-bot", "do-you-have-to-tell-people-you-are-recording"],
  },
  {
    slug: "record-google-meet-without-a-bot",
    title: "How to record a Google Meet call without a bot",
    metaTitle: "How to Record a Google Meet Call Without a Bot",
    metaDescription:
      "Google Meet's own recording needs a paid Workspace plan and host rights. If you have neither, record the audio on your computer with nothing joining.",
    topic: "Meeting notes",
    keyword: "record google meet without bot",
    datePublished: "2026-11-30",
    cover: cover("record-google-meet-without-a-bot", "A browser video call being recorded from the computer, with no bot in the participant list"),
    answer:
      "Google Meet's built-in recording is only available on certain paid Google Workspace plans, and only to the host or a co-host. If that is not you, the bot-free alternative is to record the audio on your own computer with an app that does not join the call.",
    intro:
      "Many people look for the Record button in Google Meet and cannot find it. It is not hidden. It is simply not included with a personal Google account or with every Workspace plan, and that is why so many notetaker bots exist.",
    sections: [
      {
        heading: "Option 1: Meet's own recording",
        steps: [
          "Join the meeting on a computer.",
          "Open the Activities or meeting tools menu and choose Recording.",
          "Start recording. Participants are notified.",
          "Stop it, and the file is saved to the meeting organizer's Google Drive.",
        ],
        paragraphs: [
          "If you do not see Recording, your plan may not include it, your administrator may have turned it off, or you may not be the host or a co-host. Google's help page lists which editions can record.",
        ],
      },
      {
        heading: "Option 2: record on your own device",
        paragraphs: [
          "Because Meet runs in a browser, an app on your computer can record your microphone and the sound the call plays. Nothing joins the meeting and no Workspace plan is needed. Meet will not announce it, so you have to.",
        ],
      },
      {
        heading: "Which one fits",
        table: {
          head: ["Your situation", "Use"],
          rows: [
            ["You host on a Workspace plan that includes recording", "Meet's own recording"],
            ["You are a guest in someone else's meeting", "Recording on your device, with permission"],
            ["You use a personal Google account", "Recording on your device"],
            ["The organization blocks third-party bots", "Recording on your device, if their policy allows it"],
          ],
        },
      },
      {
        heading: "Check the rules first",
        paragraphs: [
          "Tell everyone at the start that you are recording. If the meeting belongs to another organization, check whether its policy allows recordings at all. A blocked bot is often a sign that recording is restricted, not merely that bots are disliked.",
        ],
      },
    ],
    inNeuVault: { paragraphs: [recordsOnDevice, afterRecording], link: BOT_FREE },
    faqs: [
      {
        question: "Why is there no Record button in my Google Meet?",
        answer:
          "Recording is limited to certain paid Workspace editions and to the host or a co-host, and an administrator can disable it.",
      },
      {
        question: "Where does Google Meet save recordings?",
        answer:
          "In the meeting organizer's Google Drive, in a Meet Recordings folder.",
      },
      {
        question: "Can I record Google Meet with a free account?",
        answer:
          "Not with Meet's built-in recorder. You can record the audio on your own computer with a separate app, after telling the participants.",
      },
    ],
    related: ["record-zoom-meeting-without-a-bot", "record-teams-meeting-without-a-bot"],
  },
  {
    slug: "record-teams-meeting-without-a-bot",
    title: "How to record a Teams meeting without a bot",
    metaTitle: "How to Record a Teams Meeting Without a Bot",
    metaDescription:
      "Teams can record without a bot if your organization allows it and you are not a guest. Otherwise, record the audio on your own computer, with permission.",
    topic: "Meeting notes",
    keyword: "record teams meeting without bot",
    datePublished: "2026-11-30",
    cover: cover("record-teams-meeting-without-a-bot", "A work video meeting being recorded with no extra notetaker attending"),
    answer:
      "Microsoft Teams has its own recording, with no bot, but it only works if your organization has enabled it for you, and guests cannot use it. If you are a guest or it is turned off, the bot-free option is recording the audio on your own computer.",
    intro:
      "Teams is the meeting app most tightly controlled by IT departments. Whether you can record, where the file goes and who can see it are all decided by your organization's settings, which is why the answer differs from one company to the next.",
    sections: [
      {
        heading: "Option 1: Teams' own recording",
        steps: [
          "In the meeting, open More actions.",
          "Choose Record and transcribe, then Start recording.",
          "Everyone is notified that recording has started.",
          "Stop the recording. It is saved to OneDrive, or to SharePoint for a channel meeting.",
        ],
        paragraphs: [
          "The option is missing if your administrator has not allowed it for your account, or if you are attending as a guest from outside the organization. In that case, ask the organizer to record.",
        ],
      },
      {
        heading: "Option 2: record on your own device",
        paragraphs: [
          "An app on your computer can record your microphone together with the audio the meeting plays, without joining it. This works for guests. Teams does not announce it, so tell the participants yourself.",
        ],
      },
      {
        heading: "Before you record at work",
        bullets: [
          "Read your employer's policy on recording meetings. Many have one.",
          "For a meeting hosted by another company, their policy applies as well.",
          "Do not record meetings marked confidential unless you are told you may.",
          "Store the recording where your employer expects work material to be kept.",
        ],
      },
      {
        heading: "What you get from each",
        table: {
          head: ["", "Teams recording", "Recording on your device"],
          rows: [
            ["Video and shared screen", "Yes", "Audio only"],
            ["Available to guests", "No", "Yes"],
            ["Participants notified by Teams", "Yes", "No"],
            ["Stored", "Organization's OneDrive or SharePoint", "Your computer"],
          ],
        },
      },
    ],
    inNeuVault: { paragraphs: [recordsOnDevice, afterRecording], link: BOT_FREE },
    faqs: [
      {
        question: "Why can't I record a Teams meeting?",
        answer:
          "Your organization may not have enabled recording for your account, or you may be a guest. Guests cannot start a Teams recording.",
      },
      {
        question: "Where are Teams recordings saved?",
        answer:
          "In the organizer's OneDrive for most meetings, and in the channel's SharePoint site for channel meetings.",
      },
      {
        question: "Does Teams notify people when recording starts?",
        answer:
          "Yes. Everyone in the meeting is notified automatically when a Teams recording begins.",
      },
    ],
    related: ["record-zoom-meeting-without-a-bot", "do-you-have-to-tell-people-you-are-recording"],
  },
  {
    slug: "turn-meeting-notes-into-tasks",
    title: "How to turn meeting notes into tasks",
    metaTitle: "How to Turn Meeting Notes Into Tasks",
    metaDescription:
      "Write each action as a verb, an owner and a date, then move it into your task list the same day. How to turn meeting notes into tasks that get done.",
    topic: "Meeting notes",
    keyword: "meeting notes to tasks",
    datePublished: "2026-11-30",
    cover: cover("turn-meeting-notes-into-tasks", "Meeting notes on the left turning into a checklist of tasks on the right"),
    answer:
      "Write every action item as three things: a verb, an owner and a date. Then move those items out of the notes and into the place you actually track work, on the same day. Actions that stay in the notes do not get done.",
    intro:
      "Most meeting notes are a record of what was said. That is rarely what anyone needs afterwards. What they need is the short list of who is doing what by when, and notes that bury that list in three pages of discussion have failed at their one job.",
    sections: [
      {
        heading: "What a real action item looks like",
        table: {
          head: ["In the notes", "As a task"],
          rows: [
            ["We should look at the pricing page", "Sam: draft new pricing page copy by Friday"],
            ["Follow up with the client", "Dana: email the client the revised quote by Wednesday"],
            ["Budget needs approval", "Lee: get budget sign-off from finance by the 15th"],
            ["Someone to check the contract", "Ana: confirm the notice period in the supplier contract by Monday"],
          ],
        },
        paragraphs: ["If an item has no owner, it belongs to nobody. If it has no date, it belongs to next month."],
      },
      {
        heading: "Capture them during the meeting",
        bullets: [
          "Keep a separate Actions list from the first minute.",
          "When someone says they will do something, write it down in those words and say it back.",
          "Ask for the date out loud: by when?",
          "Read the list aloud in the last two minutes.",
        ],
      },
      {
        heading: "Move them the same day",
        steps: [
          "Copy each action into your task list or planner.",
          "Keep a link back to the meeting notes, for the context.",
          "Send the list to everyone who has one.",
          "Put any hard deadline in the calendar.",
        ],
      },
      {
        heading: "Close the loop",
        paragraphs: [
          "Start the next meeting with the last meeting's actions, not with new business. Three minutes on what was done, what was not and why does more for follow-through than any tool.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Record a meeting in NeuVault and it writes the overview, key points and action items for you. Open the note and choose Plan action items from this note, and each action becomes a Planner task with the meeting note attached.",
        "From there the tasks sit on your Agenda, Week, Month and Board views, and sync to your other devices. Check the action items against what was actually agreed; AI can mishear a name or a date.",
      ],
      link: MEETINGS,
    },
    faqs: [
      {
        question: "What makes a good action item?",
        answer:
          "A verb, one owner and a date. For example: Sam to send the revised quote by Wednesday.",
      },
      {
        question: "Who should write the action items?",
        answer:
          "One person, agreed at the start. If you run the meeting, ask someone else to keep the list or record the meeting.",
      },
      {
        question: "Where should meeting actions be kept?",
        answer:
          "In whatever you already use to track work, not only in the meeting notes. Link back to the notes for context.",
      },
    ],
    related: ["what-a-meeting-summary-should-include", "how-to-follow-up-after-a-meeting"],
  },
  {
    slug: "do-you-have-to-tell-people-you-are-recording",
    title: "Do you have to tell people you are recording a meeting?",
    metaTitle: "Do You Have to Say You Are Recording a Meeting?",
    metaDescription:
      "Recording laws differ: some places need one person's consent, others everyone's. The safe rule everywhere is to tell people before you start.",
    topic: "Meeting notes",
    keyword: "is it legal to record a meeting",
    datePublished: "2026-11-30",
    cover: cover("do-you-have-to-tell-people-you-are-recording", "A scale balancing a microphone on one side and a group of people on the other"),
    answer:
      "It depends on where you and the other people are. Some places allow recording with one participant's consent, and others require everyone's. The rule that keeps you safe everywhere is to tell people before you start, and to get their agreement.",
    intro:
      "This is general information, not legal advice. Recording law is local, it changes, and the details matter. But the practical answer is the same almost everywhere, and it takes ten seconds at the start of a call.",
    sections: [
      {
        heading: "The two kinds of rule",
        table: {
          head: ["Rule", "What it means"],
          rows: [
            ["One-party consent", "A conversation can be recorded if one person taking part in it agrees, which can be you"],
            ["All-party consent", "Everyone in the conversation must know and agree"],
          ],
        },
        paragraphs: [
          "Which applies depends on the country, and in some countries on the state or province. Privacy and data protection laws can add further duties, such as explaining why you are recording and how long you will keep it.",
        ],
      },
      {
        heading: "When people are in different places",
        paragraphs: [
          "A video call can include people in several jurisdictions at once. A common and cautious approach is to follow the strictest rule among them, which means telling everyone and getting their agreement.",
        ],
      },
      {
        heading: "What to say",
        bullets: [
          "Before starting: I would like to record this so I can take accurate notes. Is everyone okay with that?",
          "Say what it is for and who will see it.",
          "If someone objects, do not record, and take notes by hand.",
          "Tell anyone who joins late.",
        ],
      },
      {
        heading: "Work has its own rules",
        paragraphs: [
          "Your employer's policy can be stricter than the law, and so can a client's. Some organizations forbid recordings of certain meetings entirely. If you are unsure, ask before the meeting, not after.",
        ],
      },
      {
        heading: "Why the tool matters",
        paragraphs: [
          "A meeting app's own Record button notifies everyone for you. So does a bot, by appearing in the list. An app that records on your own device notifies nobody, which means nothing tells the other people unless you do.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "NeuVault records from your own device, so no notetaker joins the call and nothing announces the recording. That makes telling people your job, every time.",
        "The recording and transcript stay with the note on your device. When you use AI transcription, the audio is sent online to be processed and is not kept on our server afterwards.",
      ],
      link: BOT_FREE,
    },
    faqs: [
      {
        question: "Is it illegal to record a meeting without telling anyone?",
        answer:
          "In places that require everyone's consent, yes. In others it may be lawful for a participant to record. Because calls cross borders, the safe practice is always to tell people.",
      },
      {
        question: "Is a recording notice from the meeting app enough?",
        answer:
          "It gives notice, which is often what the law asks for. Saying it aloud as well removes doubt and is simply good manners.",
      },
      {
        question: "Can my employer stop me from recording meetings?",
        answer:
          "Yes. Workplace policies can restrict or forbid recording, whatever the law allows.",
      },
    ],
    related: ["record-zoom-meeting-without-a-bot", "record-in-person-meeting-on-your-phone"],
  },
  {
    slug: "take-notes-while-leading-a-meeting",
    title: "How to take meeting notes when you run the meeting",
    metaTitle: "How to Take Notes When You Run the Meeting",
    metaDescription:
      "You cannot lead a meeting and write everything down. Ask someone else to keep the notes, or record it, and capture only decisions, actions and dates.",
    topic: "Meeting notes",
    keyword: "take notes while leading a meeting",
    datePublished: "2026-11-30",
    cover: cover("take-notes-while-leading-a-meeting", "A person leading a meeting while a short list of decisions and actions is captured"),
    answer:
      "Do not try to do both. Either ask someone else to keep the notes, or record the meeting and write the summary afterwards. If you must do it yourself, write down only three things: decisions, actions with owners, and dates.",
    intro:
      "Leading a meeting means listening, steering and watching the clock. Taking notes means looking down and typing. Each one is done worse when you do them together, and the notes are the part that usually suffers.",
    sections: [
      {
        heading: "Option 1: hand off the notes",
        paragraphs: [
          "Ask one person at the start, by name. Tell them what you want captured: decisions, actions and dates, not a transcript. Rotate the job between meetings so it is not always the same person.",
        ],
      },
      {
        heading: "Option 2: record it",
        paragraphs: [
          "A recording frees you to lead. Tell everyone first and get their agreement. Afterwards, a transcript or an AI summary gives you the raw material, and you spend ten minutes checking it rather than an hour reconstructing it.",
        ],
      },
      {
        heading: "Option 3: the three-line method",
        table: {
          head: ["Write down", "Example"],
          rows: [
            ["Decisions", "We will launch on the 14th, not the 7th"],
            ["Actions, with an owner", "Sam: update the launch plan by Friday"],
            ["Dates and open questions", "Pricing still undecided; decide at Thursday's meeting"],
          ],
        },
        paragraphs: ["Leave out who said what. Nobody reads it, and it is what makes note-taking impossible while leading."],
      },
      {
        heading: "Structure makes notes easier",
        bullets: [
          "Share an agenda, and take notes under its headings.",
          "At the end of each item, say the decision aloud before moving on.",
          "Keep the last five minutes for reading back the actions.",
          "Send the summary the same day, while you remember what the shorthand meant.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Start a recording in NeuVault before the meeting and lead it without typing. It records on your device, with no bot joining, and writes an overview, key points, action items and a transcript when you finish.",
        "You can type your own notes beside the recording as you go, and the transcript follows the audio when you play it back, so checking a detail takes seconds. Tell the participants you are recording.",
      ],
      link: MEETINGS,
    },
    faqs: [
      {
        question: "Should the person running the meeting take the notes?",
        answer:
          "Preferably not. Leading and note-taking compete for the same attention. Delegate the notes or record the meeting.",
      },
      {
        question: "What is the minimum worth writing down?",
        answer:
          "Decisions, actions with an owner and a date, and any question left open.",
      },
      {
        question: "How soon should I send the notes?",
        answer:
          "The same day if you can, and within 24 hours at the latest.",
      },
    ],
    related: ["what-a-meeting-summary-should-include", "turn-meeting-notes-into-tasks"],
  },
  {
    slug: "what-a-meeting-summary-should-include",
    title: "What should a meeting summary include?",
    metaTitle: "What Should a Meeting Summary Include?",
    metaDescription:
      "A meeting summary needs five parts: the purpose, the decisions, the action items with owners and dates, open questions, and what happens next.",
    topic: "Meeting notes",
    keyword: "meeting summary template",
    datePublished: "2026-11-30",
    cover: cover("what-a-meeting-summary-should-include", "A one-page meeting summary with decisions and action items listed"),
    answer:
      "Five parts: why the meeting was held, what was decided, the action items with an owner and a date for each, the questions left open, and when the group meets next. It should fit on one screen and make sense to someone who was not there.",
    intro:
      "A meeting summary is not minutes. Minutes record a meeting. A summary tells people what changed because of it and what they now need to do. The test is simple: could a colleague who missed the meeting act on it?",
    sections: [
      {
        heading: "The template",
        table: {
          head: ["Part", "What goes in it"],
          rows: [
            ["Meeting and date", "Name, date, who attended"],
            ["Purpose", "One sentence on why you met"],
            ["Decisions", "What was agreed, stated plainly"],
            ["Action items", "Task, owner, due date"],
            ["Open questions", "What was not settled, and who will settle it"],
            ["Next", "The next meeting or checkpoint"],
          ],
        },
      },
      {
        heading: "A short example",
        bullets: [
          "Website launch review, March 3. Attended: Dana, Sam, Lee.",
          "Purpose: agree the launch date and what is still missing.",
          "Decided: launch moves from March 7 to March 14.",
          "Actions: Sam updates the launch plan by Friday. Lee confirms the budget with finance by the 10th.",
          "Open: pricing page wording. Dana proposes a version by Thursday.",
          "Next: Thursday, 10:00.",
        ],
      },
      {
        heading: "What to leave out",
        bullets: [
          "A record of who said what.",
          "Discussion that led nowhere.",
          "Anything you would not want forwarded.",
          "Jargon and shorthand that only attendees understand.",
        ],
      },
      {
        heading: "Send it well",
        steps: [
          "Send it within a day, to everyone invited, including those who missed it.",
          "Put the decisions and actions at the top, not below a paragraph of thanks.",
          "Ask for corrections within a day or two.",
          "Keep it somewhere it can be found again.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "When you record a meeting in NeuVault, it writes the first draft for you: an overview, key points and action items, above the full transcript. Read it against what was agreed, correct anything it got wrong, and it is ready to send.",
        "You can export the note as PDF, Word or Markdown to share it, and send the action items to your Planner. The recording stays with the note if anyone questions a detail.",
      ],
      link: MEETINGS,
    },
    faqs: [
      {
        question: "How long should a meeting summary be?",
        answer:
          "Short enough to read on one screen. If it runs longer, the decisions and actions should still be at the top.",
      },
      {
        question: "What is the difference between minutes and a summary?",
        answer:
          "Minutes are a formal record of what happened. A summary gives the outcomes: decisions, actions and what comes next.",
      },
      {
        question: "Who should receive the summary?",
        answer:
          "Everyone who was invited, and anyone who has an action or is affected by a decision.",
      },
    ],
    related: ["turn-meeting-notes-into-tasks", "how-to-follow-up-after-a-meeting"],
  },
  {
    slug: "record-in-person-meeting-on-your-phone",
    title: "How to record an in-person meeting on your phone",
    metaTitle: "How to Record an In-Person Meeting on a Phone",
    metaDescription:
      "Put the phone in the middle of the table, microphone up, away from noise, and do a ten-second test first. How to get a clear recording in a room.",
    topic: "Meeting notes",
    keyword: "record in person meeting",
    datePublished: "2026-11-30",
    cover: cover("record-in-person-meeting-on-your-phone", "A phone on a meeting table recording the conversation around it"),
    answer:
      "Place the phone in the middle of the table with its microphone facing up, away from laptops and air vents, and record ten seconds as a test before you start. Tell everyone you are recording. A phone's microphone is good enough for a room of six to eight people.",
    intro:
      "The phone in your pocket is a capable recorder. What ruins recordings is not the microphone. It is where the phone was put, what was next to it, and discovering at the end that it stopped at minute four.",
    sections: [
      {
        heading: "Before the meeting",
        steps: [
          "Check you have free storage and enough battery, or plug the phone in.",
          "Turn on Do Not Disturb, so calls and alerts do not interrupt the recording.",
          "Open your recording app and record ten seconds. Play it back.",
          "Tell the people in the room and get their agreement.",
        ],
      },
      {
        heading: "Where to put the phone",
        table: {
          head: ["Do", "Avoid"],
          rows: [
            ["The center of the table", "Your pocket or bag"],
            ["Microphone end up, on something soft", "Flat on a hard table next to a laptop fan"],
            ["Close to the quietest speaker", "Beside a projector, vent or window"],
            ["Screen locked, recording still running", "Picking it up to check during the meeting"],
          ],
        },
        paragraphs: ["A folded cloth or a notebook under the phone cuts the thumps of cups and elbows on the table."],
      },
      {
        heading: "In a bigger room",
        paragraphs: [
          "Beyond eight people or so, voices at the far end get faint. Move the phone toward the middle of the group, ask people to speak up, or use a second phone at the other end and keep both recordings.",
        ],
      },
      {
        heading: "Afterwards",
        bullets: [
          "Stop the recording and check its length before people leave.",
          "Name it with the date and the meeting.",
          "Move it off your phone if it holds anything sensitive.",
          "Transcribe it while you still remember who was speaking.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault on your phone, start a recording and choose Meeting. It records the room through the phone's microphone, for up to two hours, and when you stop it writes an overview, key points, action items and a transcript with speakers labeled.",
        "Transcription runs online and uses credits. The recording stays with the note on your phone. Tell the people in the room before you start.",
      ],
      link: BOT_FREE,
    },
    faqs: [
      {
        question: "Is a phone good enough to record a meeting?",
        answer:
          "Yes, for a small room. Placement matters more than the microphone: center of the table, away from noise.",
      },
      {
        question: "How much storage does a recording use?",
        answer:
          "Roughly half a megabyte to a megabyte per minute for voice, depending on the app's quality setting. An hour is usually well under 100 MB.",
      },
      {
        question: "Do I need permission to record an in-person meeting?",
        answer:
          "Laws vary, and many places require everyone's consent. Always tell people and get their agreement first.",
      },
    ],
    related: ["do-you-have-to-tell-people-you-are-recording", "how-to-transcribe-a-voice-memo"],
  },
  {
    slug: "how-to-transcribe-a-voice-memo",
    title: "How to transcribe a voice memo",
    metaTitle: "How to Transcribe a Voice Memo",
    metaDescription:
      "Recent phones can transcribe a voice memo on their own. For older recordings or better structure, upload the audio to a transcription app. Step by step.",
    topic: "Meeting notes",
    keyword: "transcribe voice memo",
    datePublished: "2026-11-30",
    cover: cover("how-to-transcribe-a-voice-memo", "A sound wave turning into lines of text"),
    answer:
      "Check your phone's own recorder first: recent iPhones and Pixel phones can show a transcript inside the recording app. If yours cannot, or you want a summary as well as the words, upload the audio file to a transcription app.",
    intro:
      "A voice memo is the fastest way to capture a thought and the slowest way to find it again. Nobody scrubs through twelve minutes of audio looking for one sentence. Text can be skimmed and searched, which is why transcribing is what makes a recording useful.",
    sections: [
      {
        heading: "On your phone",
        bullets: [
          "iPhone: on recent models and software versions, open the recording in Voice Memos and look for the transcript option.",
          "Pixel: the Recorder app transcribes as it records and lets you search the text.",
          "Other Android phones: many built-in recorders now offer transcription. Look in the recording's menu.",
        ],
        paragraphs: ["What is available depends on your phone, its software version and your language, so the option may not be there on older devices."],
      },
      {
        heading: "With a transcription app",
        steps: [
          "Find the audio file and share or export it from your recorder.",
          "Upload it to the transcription app.",
          "Wait for the transcript, then read it against the audio for names and numbers.",
          "Save the text with the recording.",
        ],
      },
      {
        heading: "What affects accuracy",
        table: {
          head: ["Helps", "Hurts"],
          rows: [
            ["A quiet room", "Wind, traffic and background music"],
            ["The phone close to the speaker", "The phone in a pocket"],
            ["One person talking at a time", "People talking over each other"],
            ["Ordinary words", "Names, jargon and product codes"],
          ],
        },
        paragraphs: ["Always check names, figures and dates. They are where transcripts go wrong, and where mistakes matter most."],
      },
      {
        heading: "Privacy",
        paragraphs: [
          "Some transcription happens on your device and some sends the audio to a server. If the recording is sensitive, check which your app does, and what it keeps afterwards.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, record a voice note or choose Upload audio for a recording you already have. It transcribes it and writes an overview and key points above the full text, and the transcript follows the audio as it plays.",
        "Transcription runs online and uses credits, and it works in many languages. The recording stays with the note on your device, and the processed result is not kept on our server afterwards.",
      ],
      link: { href: "/voice-note-transcription", label: "Voice note transcription" },
    },
    faqs: [
      {
        question: "Can my phone transcribe a voice memo for free?",
        answer:
          "Many recent phones can, inside their own recorder app. Availability depends on the model, software version and language.",
      },
      {
        question: "How accurate is automatic transcription?",
        answer:
          "Very good for clear speech in a quiet room, and noticeably worse with noise, accents it handles poorly, or people talking at once. Check names and numbers.",
      },
      {
        question: "Can I transcribe an old recording?",
        answer:
          "Yes. Export the audio file from wherever it is stored and upload it to a transcription app.",
      },
    ],
    related: ["record-in-person-meeting-on-your-phone", "what-a-meeting-summary-should-include"],
  },
  {
    slug: "how-to-follow-up-after-a-meeting",
    title: "How to follow up after a meeting so things happen",
    metaTitle: "How to Follow Up After a Meeting",
    metaDescription:
      "Send the decisions and actions within a day, put the dates in calendars, check in midway, and open the next meeting with the last one's actions.",
    topic: "Meeting notes",
    keyword: "meeting follow up",
    datePublished: "2026-11-30",
    cover: cover("how-to-follow-up-after-a-meeting", "A follow-up message with a checklist of actions and their owners"),
    answer:
      "Send a short message within 24 hours listing the decisions and each action with its owner and date. Put the dates in calendars, check in halfway to the deadline, and begin the next meeting by going through the last one's actions.",
    intro:
      "Most meetings end with agreement and energy. A week later, half of what was agreed has not started. The meeting was not the problem. Nothing happened afterwards to turn what was said into what was done.",
    sections: [
      {
        heading: "The follow-up message",
        bullets: [
          "Subject: the meeting name and the word actions.",
          "First: the decisions, in a few plain lines.",
          "Second: each action, with one owner and a date.",
          "Last: anything still open, and when you meet next.",
        ],
        paragraphs: ["Keep it short enough to read on a phone. People act on what they can take in at a glance."],
      },
      {
        heading: "A timeline that works",
        table: {
          head: ["When", "What"],
          rows: [
            ["Last five minutes of the meeting", "Read the actions aloud and confirm owners and dates"],
            ["Within 24 hours", "Send the follow-up message"],
            ["The same day", "Put each deadline in the calendar or task list"],
            ["Halfway to the deadline", "A short check-in: anything blocking you?"],
            ["Next meeting", "Start with the last meeting's actions"],
          ],
        },
      },
      {
        heading: "Make it easy to say something is stuck",
        paragraphs: [
          "The midway check-in is not chasing. It is the moment someone can say they are waiting on a decision or do not have what they need. Problems raised at the halfway point can be fixed; problems discovered on the deadline cannot.",
        ],
      },
      {
        heading: "When an action slips",
        steps: [
          "Ask what is in the way, not why it is late.",
          "Agree a new date, or give the action to someone else.",
          "If it no longer matters, cancel it out loud. Lists full of dead actions get ignored.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Record the meeting in NeuVault and it lists the action items for you. Choose Plan action items from this note and each one becomes a Planner task with the meeting attached, so the follow-up list writes itself.",
        "Set a reminder on the meeting note for the midway check-in, and export the summary as PDF or Word to send. Before the next meeting, open the note and its tasks to see what is done.",
      ],
      link: MEETINGS,
    },
    faqs: [
      {
        question: "How soon should I follow up after a meeting?",
        answer:
          "Within 24 hours, while people remember what they agreed to.",
      },
      {
        question: "What should a follow-up email say?",
        answer:
          "The decisions, each action with an owner and a date, open questions, and the next meeting. Nothing else is needed.",
      },
      {
        question: "How do I follow up without nagging?",
        answer:
          "Agree the check-in date in the meeting itself. Then a midway message is expected, not a surprise.",
      },
    ],
    related: ["turn-meeting-notes-into-tasks", "what-a-meeting-summary-should-include"],
  },
];
