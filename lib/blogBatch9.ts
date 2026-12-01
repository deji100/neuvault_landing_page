import type { BlogImage, BlogPost } from "./blog";

/** Posts 76 to 85: students and research. Same rules as lib/blog.ts. */

const cover = (slug: string, alt: string): BlogImage => ({ src: `/blog/${slug}.png`, alt, width: 1200, height: 630 });

const STUDY = { href: "/use-cases/study-smarter", label: "Keep coursework and assignment deadlines in view" };
const RESEARCH = { href: "/use-cases/organize-research", label: "Keep research papers, notes and sources connected" };

export const blogBatch9: BlogPost[] = [
  {
    slug: "keep-track-of-assignment-deadlines",
    title: "How to keep track of assignment deadlines",
    metaTitle: "How to Keep Track of Assignment Deadlines",
    metaDescription:
      "In the first week, copy every due date from every syllabus into one list, sorted by date, and set a reminder for when to start each assignment.",
    topic: "Students and research",
    keyword: "track assignment deadlines",
    datePublished: "2026-11-30",
    cover: cover("keep-track-of-assignment-deadlines", "A list of assignments from several courses sorted by due date"),
    answer:
      "In the first week of term, go through every syllabus and put every due date into one list, sorted by date. Then give each assignment a start date and set your reminder for that, not for the day it is due.",
    intro:
      "Students rarely miss a deadline because they are lazy. They miss it because five courses each announced their dates in a different place, and three of them landed in the same week. The fix takes one hour at the start of term.",
    sections: [
      {
        heading: "One list for every course",
        table: {
          head: ["Due", "Course", "What", "Worth", "Start by"],
          rows: [
            ["Mar 12", "Biology", "Lab report", "15%", "Mar 5"],
            ["Mar 14", "History", "Essay, 2,000 words", "25%", "Feb 28"],
            ["Mar 15", "Statistics", "Problem set 4", "5%", "Mar 12"],
            ["Mar 26", "Biology", "Midterm exam", "30%", "Mar 12"],
          ],
        },
        paragraphs: ["Sorted by date, the list shows you the crowded weeks while there is still time to do something about them."],
      },
      {
        heading: "Where the dates hide",
        bullets: [
          "The syllabus, usually in a schedule near the end.",
          "The course website or learning platform.",
          "Announcements made in class and never written down.",
          "Emails changing a date, which override everything else.",
        ],
        paragraphs: ["When a date changes, update the list the same day. A list you do not trust is a list you stop checking."],
      },
      {
        heading: "The start date is the one that matters",
        paragraphs: [
          "A reminder on the due date tells you that you are out of time. Work backwards instead: a long essay needs two weeks, a problem set needs three days. Write that start date beside each assignment, and set your reminders for those.",
        ],
      },
      {
        heading: "A weekly ten minutes",
        steps: [
          "On Sunday, look at the next two weeks of the list.",
          "Pick what you will start this week.",
          "Block the time in your calendar.",
          "Check for any date that changed.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save each syllabus and assignment brief in NeuVault and organize it with AI. It finds the due dates and lists them all in Reminders, sorted by what is due first, and reminds you a month, two weeks, two days and a day before, and again on the day.",
        "For the start date, set your own reminder on the brief, or add the assignment to your Planner as a task with the brief attached. The Planner's Week and Month views show the crowded weeks.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "What is the best way to track assignments?",
        answer:
          "One list for all courses, sorted by due date, with a start date for each. A paper planner, a spreadsheet or an app all work if you check it weekly.",
      },
      {
        question: "How early should I start an assignment?",
        answer:
          "Early enough to finish a day before it is due. As a guide, two weeks for a long essay and three or four days for a problem set.",
      },
      {
        question: "What should I do when several deadlines fall together?",
        answer:
          "Start the largest one earlier, and ask about an extension well before the date. Instructors respond far better to early requests.",
      },
    ],
    related: ["plan-study-time-around-deadlines", "organize-notes-for-several-courses"],
  },
  {
    slug: "how-to-organize-research-papers",
    title: "How to organize research papers",
    metaTitle: "How to Organize Research Papers",
    metaDescription:
      "Name every paper the same way, write three lines about it the day you read it, and group papers by the question they answer, not by where you found them.",
    topic: "Students and research",
    keyword: "organize research papers",
    datePublished: "2026-11-30",
    cover: cover("how-to-organize-research-papers", "A stack of research papers sorted under three research questions"),
    answer:
      "Do three things for every paper: name the file the same way, write three lines about it on the day you read it, and file it under the question it helps answer. Papers organized by question are the ones you can actually find when you start writing.",
    intro:
      "A folder of two hundred PDFs named after journal codes is not a library. It is a pile. You know you read something relevant, you cannot remember which file, and you end up searching the web for a paper you already have.",
    sections: [
      {
        heading: "Name files so they sort themselves",
        table: {
          head: ["Before", "After"],
          rows: [
            ["1-s2.0-S0092867421.pdf", "2021 Okafor - Sleep and memory consolidation.pdf"],
            ["nature12345.pdf", "2019 Lindqvist - Coral bleaching review.pdf"],
            ["Full text (3).pdf", "2023 Haddad and Rao - Remote work productivity.pdf"],
          ],
        },
        paragraphs: ["Year, first author, short title. It takes ten seconds and makes a folder readable at a glance."],
      },
      {
        heading: "Three lines, the day you read it",
        bullets: [
          "What the paper claims, in one sentence.",
          "How it supports the claim: the method and the size of the study.",
          "Why it matters to your work, or why it does not.",
        ],
        paragraphs: ["Six months later you will not remember the paper. You will remember that you wrote something down. This note is what turns reading into something you can use."],
      },
      {
        heading: "Group by question, not by source",
        paragraphs: [
          "Folders named after journals or the weeks of a course tell you where a paper came from. Folders named after questions, such as Does sleep affect recall, tell you what it is for. A paper that speaks to two questions can be tagged with both.",
        ],
      },
      {
        heading: "Keep a reference manager for citations",
        paragraphs: [
          "A reference manager such as Zotero stores citation details and formats your bibliography. That job is separate from understanding and connecting what you read. Most researchers use one tool for citations and another for notes and thinking.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Add papers to NeuVault and organize them with AI: each gets a clear title, a summary and tags and is filed in a group, so you can find a paper by what it is about. Write your own three lines in a note beside it.",
        "Put the papers and notes for one question on a Vault Map, draw labeled links between them, open two side by side, and ask Nova about the whole map. NeuVault does not format citations, so keep your reference manager for the bibliography.",
      ],
      link: RESEARCH,
    },
    faqs: [
      {
        question: "How should I name research paper files?",
        answer:
          "Year, first author and a short title, for example: 2021 Okafor - Sleep and memory consolidation. Files then sort by date and are readable in a list.",
      },
      {
        question: "Do I need a reference manager?",
        answer:
          "If you write papers with citations, yes. It stores the details and builds your bibliography in the required style.",
      },
      {
        question: "How do I remember what a paper said?",
        answer:
          "Write three lines the day you read it: the claim, the evidence, and why it matters to you.",
      },
    ],
    related: ["keep-sources-and-notes-together-for-a-thesis", "save-web-pages-and-videos-for-research"],
  },
  {
    slug: "record-a-lecture-and-get-notes",
    title: "How to record a lecture and get notes from it",
    metaTitle: "How to Record a Lecture and Get Notes From It",
    metaDescription:
      "Ask permission, sit near the front, record on your phone, then turn the recording into a transcript and a summary you check against your own notes.",
    topic: "Students and research",
    keyword: "record lecture notes",
    datePublished: "2026-11-30",
    cover: cover("record-a-lecture-and-get-notes", "A lecture hall with a phone recording and notes appearing beside it"),
    answer:
      "Get permission first, sit close to the speaker, and record on your phone. Afterwards, transcribe the recording and read the summary alongside the notes you took by hand. The recording is there to fill your gaps, not to replace paying attention.",
    intro:
      "A lecture goes by once, at the lecturer's pace. If you write everything down you stop listening, and if you only listen you remember a third of it. A recording gives you a second pass, and a transcript makes that second pass quick.",
    sections: [
      {
        heading: "Ask before you record",
        paragraphs: [
          "Many universities have a policy on recording lectures, and many lecturers are happy to allow it for personal study if asked. Some forbid it, and some provide their own recordings. Students with a disability often have a right to record as an accommodation. Ask the lecturer or check the policy, and never share a recording without permission.",
        ],
      },
      {
        heading: "Getting a clear recording",
        bullets: [
          "Sit in the first few rows, in line with the speaker.",
          "Put the phone on the desk, microphone toward the front, not in a bag.",
          "Turn on Do Not Disturb so nothing interrupts it.",
          "Check your storage and battery before a long session.",
          "Note the time when something important is said, so you can find it later.",
        ],
      },
      {
        heading: "Still take notes",
        paragraphs: [
          "Write less, not nothing. Jot the main points, questions that occur to you, and anything written on the board, which the recording will not capture. Notes in your own words are what you remember; the recording is the safety net.",
        ],
      },
      {
        heading: "After the lecture",
        steps: [
          "Transcribe the recording the same day.",
          "Read the summary and compare it with your notes.",
          "Fill in what you missed and correct what you misheard.",
          "Write three or four questions you could be asked about it.",
        ],
        paragraphs: ["Check technical terms, names and formulas in any automatic transcript. They are where transcription goes wrong."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault on your phone, start a recording before the lecture begins. A recording can run for up to two hours. When you stop, it writes an overview, key points and a full transcript, and the transcript follows the audio as you play it back.",
        "You can type your own notes beside the recording, and the audio stays with the note on your device. Transcription runs online and uses credits. Record only with permission.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "Am I allowed to record lectures?",
        answer:
          "It depends on your university's policy and the lecturer. Ask first. Students with a disability often have a right to record as an accommodation.",
      },
      {
        question: "Should I still take notes if I am recording?",
        answer:
          "Yes. Writing the main points in your own words is how you learn them. Use the recording to fill gaps afterwards.",
      },
      {
        question: "Can I share a lecture recording with classmates?",
        answer:
          "Only with the lecturer's permission. Recordings are usually allowed for personal study only.",
      },
    ],
    related: ["how-to-transcribe-a-voice-memo", "prepare-for-exams-with-your-own-notes"],
  },
  {
    slug: "organize-notes-for-several-courses",
    title: "How to organize notes for several courses",
    metaTitle: "How to Organize Notes for Several Courses",
    metaDescription:
      "Give each course one place, date every note, keep handouts with the notes they belong to, and review each course's notes once a week.",
    topic: "Students and research",
    keyword: "organize notes for classes",
    datePublished: "2026-11-30",
    cover: cover("organize-notes-for-several-courses", "Tabs for four courses, each holding dated notes and handouts"),
    answer:
      "Give each course exactly one place, title every note with the date and topic, and keep the handouts and slides with the notes from the same class. Then spend ten minutes a week tidying each course while you still remember it.",
    intro:
      "By week six of a term with five courses, most students have notes in three apps, a paper notebook and the margins of printed slides. Nothing is lost, exactly. It is just impossible to revise from. The cure is boring and reliable.",
    sections: [
      {
        heading: "One place per course",
        paragraphs: [
          "A folder, a notebook or a section: it does not matter which, as long as everything for Biology goes there and nothing else does. The test is whether you could hand someone a single thing and say, that is the whole course.",
        ],
      },
      {
        heading: "Inside each course",
        table: {
          head: ["Section", "What goes in it"],
          rows: [
            ["Syllabus and dates", "The course outline, deadlines, exam dates"],
            ["Class notes", "One note per class, titled with date and topic"],
            ["Readings", "Papers and chapters, with your short notes on each"],
            ["Assignments", "The brief, your drafts and the feedback"],
            ["Revision", "Summaries and practice questions you write as you go"],
          ],
        },
      },
      {
        heading: "Title every note the same way",
        paragraphs: [
          "Date first, then the topic: 2027-03-04 Cell respiration. Notes then sort in the order you learned them, and you can find the class by either the week or the subject.",
        ],
      },
      {
        heading: "The weekly tidy",
        steps: [
          "Move anything stray into its course.",
          "Fill gaps in your notes while you remember the class.",
          "Write a three-line summary of the week for each course.",
          "Add any new dates to your deadline list.",
        ],
        paragraphs: ["Those weekly summaries become your revision notes. Students who write them rarely have to start from scratch before exams."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault, save notes, slides, readings and recordings as they come. Organize them with AI and each gets a title, a summary and tags and is filed in a group, so a course's material gathers together without you building folders.",
        "Put a whole course on one Vault Map to see lectures, readings and assignments in one view, and connect a note to the documents it refers to. You can rename groups and move anything the AI placed somewhere you would not.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "Should I use one notebook or one per course?",
        answer:
          "One per course, or one clearly separate section per course. Mixed notes are the main reason revision is hard.",
      },
      {
        question: "Is it better to take notes on paper or on a device?",
        answer:
          "Either works. Paper helps some people remember; digital notes are easier to search and reorganize. Pick one per course and stay with it.",
      },
      {
        question: "How often should I review my notes?",
        answer:
          "Briefly within a day of the class, and once a week per course. Short, regular reviews beat one long session before the exam.",
      },
    ],
    related: ["keep-track-of-assignment-deadlines", "prepare-for-exams-with-your-own-notes"],
  },
  {
    slug: "plan-study-time-around-deadlines",
    title: "How to plan study time around your deadlines",
    metaTitle: "How to Plan Study Time Around Your Deadlines",
    metaDescription:
      "Work backwards from each deadline, break the work into sessions of one to two hours, and put those sessions in your calendar before the week begins.",
    topic: "Students and research",
    keyword: "study planner deadlines",
    datePublished: "2026-11-30",
    cover: cover("plan-study-time-around-deadlines", "A weekly calendar with study sessions placed before each deadline"),
    answer:
      "Start from the due date and work backwards. Break each assignment into sessions of one to two hours, give each session a specific task, and place them in your calendar before the week starts. Leave the last day before every deadline empty.",
    intro:
      "A to-do list tells you what is due. It does not tell you when you will do it, and that is the question that decides whether the week goes well. A plan is simply the list with times attached.",
    sections: [
      {
        heading: "Work backwards from the date",
        table: {
          head: ["Day", "Session"],
          rows: [
            ["Due day", "Nothing. This is your buffer"],
            ["1 day before", "Proofread and submit"],
            ["3 days before", "Second draft"],
            ["6 days before", "First draft"],
            ["9 days before", "Outline and gather sources"],
            ["12 days before", "Read the brief and choose a topic"],
          ],
        },
        paragraphs: ["Six sessions spread over twelve days is far less stressful than the same six hours in the last two nights, and the work is better."],
      },
      {
        heading: "Make each session specific",
        bullets: [
          "Not: work on essay. Instead: write the introduction and first argument.",
          "One to two hours, then a real break.",
          "Decide where you will work, and what you need with you.",
          "Start with the hardest piece while you are fresh.",
        ],
      },
      {
        heading: "Plan the week before it starts",
        steps: [
          "List what is due in the next two weeks.",
          "Mark your fixed commitments: classes, work, sport.",
          "Place study sessions in the gaps, hardest subjects in your best hours.",
          "Leave some gaps empty. Something will overrun.",
        ],
      },
      {
        heading: "When the plan breaks",
        paragraphs: [
          "It will. A session gets missed, or a task takes twice as long. Move the session, do not delete it, and shrink something else if you must. A plan you adjust is working; a plan you abandon was too tight to begin with.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "In NeuVault's Planner, add each assignment as a task with its brief attached, then add the sessions before it. The Week view shows your sessions against the days, the Month view shows the crowded weeks, and the Board view groups your tasks into columns.",
        "Tasks and events save on your device and sync to your other devices. When you organize a brief with AI, NeuVault finds the due date and reminds you a month, two weeks, two days and a day before, and again on the day.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "How long should a study session be?",
        answer:
          "One to two hours of focused work, followed by a break. Shorter, specific sessions get more done than long vague ones.",
      },
      {
        question: "How far ahead should I plan?",
        answer:
          "Plan the coming week in detail and keep an eye on the two after it. Anything further is a list of dates, not a plan.",
      },
      {
        question: "What if I keep falling behind my plan?",
        answer:
          "Your sessions are probably too ambitious. Halve what you expect from each one and leave more empty time.",
      },
    ],
    related: ["keep-track-of-assignment-deadlines", "prepare-for-exams-with-your-own-notes"],
  },
  {
    slug: "keep-sources-and-notes-together-for-a-thesis",
    title: "How to keep sources and notes together for a thesis",
    metaTitle: "Keep Sources and Notes Together for a Thesis",
    metaDescription:
      "For every source, keep the file, a note in your own words and the page numbers of what you used, all linked to the chapter it supports.",
    topic: "Students and research",
    keyword: "organize thesis sources",
    datePublished: "2026-11-30",
    cover: cover("keep-sources-and-notes-together-for-a-thesis", "Thesis chapters with sources and notes linked to each one"),
    answer:
      "For every source, keep three things together: the file, a note in your own words, and the page numbers of anything you plan to use. Link each one to the chapter it supports, so that writing a chapter means opening one set of material.",
    intro:
      "A thesis is written over a year or more, from sources read months apart. The hardest part is rarely the writing. It is finding the passage you remember, in a paper you cannot name, to support a sentence you have already written.",
    sections: [
      {
        heading: "The three things, for every source",
        table: {
          head: ["Keep", "Why"],
          rows: [
            ["The file itself", "Links break and libraries lose access"],
            ["A note in your own words", "It proves you understood it, and guards against accidental copying"],
            ["Page numbers for each point", "You will need them for the citation, months later"],
          ],
        },
      },
      {
        heading: "Organize by chapter, not by source type",
        paragraphs: [
          "Arrange your material the way the thesis is arranged. For each chapter, keep its sources, your notes on them and your draft together. A source used in two chapters can be linked to both.",
        ],
      },
      {
        heading: "Mark quotations as quotations",
        paragraphs: [
          "When you copy a sentence into your notes, put it in quotation marks with the page number, immediately. Unmarked copied text is how honest students end up with plagiarism in a final draft. Your own paraphrase and the author's words must never look the same in your notes.",
        ],
      },
      {
        heading: "Protect a year of work",
        steps: [
          "Keep the thesis and its sources in more than one place.",
          "Back up after every writing session, not every month.",
          "Save dated versions of each chapter, so you can go back.",
          "Test that a backup opens, at least once a term.",
        ],
        paragraphs: ["Every department has a story about a thesis lost to one stolen laptop. Do not be the next one."],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Make a Vault Map for each chapter and place its sources, your notes and your drafts on it, with labeled links such as supports or contradicts. Open a paper and your note side by side, and ask Nova about everything on the map.",
        "Files stay on your device, and an encrypted backup gives you a second copy. NeuVault does not manage citations or format a bibliography, so use a reference manager alongside it for that.",
      ],
      link: RESEARCH,
    },
    faqs: [
      {
        question: "How do I organize sources for a thesis?",
        answer:
          "By chapter. Keep each chapter's sources, your notes on them and your draft together, and record page numbers as you read.",
      },
      {
        question: "How do I avoid accidental plagiarism in my notes?",
        answer:
          "Put any copied wording in quotation marks with its page number at the moment you copy it, and write everything else in your own words.",
      },
      {
        question: "How often should I back up my thesis?",
        answer:
          "After every writing session, to a place other than your laptop. Keep dated versions as well.",
      },
    ],
    related: ["how-to-organize-research-papers", "back-up-scanned-documents"],
  },
  {
    slug: "save-web-pages-and-videos-for-research",
    title: "How to save web pages and videos for research",
    metaTitle: "How to Save Web Pages and Videos for Research",
    metaDescription:
      "Save the page itself, not only the link, with the date and a line on why it matters. Bookmarks rot; a saved copy with a note stays useful.",
    topic: "Students and research",
    keyword: "save web pages for research",
    datePublished: "2026-11-30",
    cover: cover("save-web-pages-and-videos-for-research", "A browser page and a video being saved into a research collection"),
    answer:
      "Save a copy of the page, not just a bookmark, and add two things when you save it: the date, and one line on why it matters. Pages move and disappear, and a bookmark with no note is something you will not recognize in three months.",
    intro:
      "Research on the web leaves a trail of forty open tabs and a bookmarks folder nobody opens. Half the links will be dead within a few years, and most of the rest you will not remember saving. Saving well takes ten seconds more than saving badly.",
    sections: [
      {
        heading: "Why bookmarks are not enough",
        bullets: [
          "Pages are edited, moved behind a paywall, or deleted.",
          "A title in a list tells you nothing about why you saved it.",
          "You cannot search inside a bookmark.",
          "A citation needs the date you accessed the page.",
        ],
      },
      {
        heading: "What to capture each time",
        table: {
          head: ["Capture", "Why"],
          rows: [
            ["The page content", "It may not be there later"],
            ["The address and the date saved", "Both are needed to cite it"],
            ["One line on why it matters", "So you recognize it later"],
            ["A tag or a project", "So it lands with related material"],
          ],
        },
      },
      {
        heading: "Ways to save a page",
        steps: [
          "A save or clip extension in your browser, which keeps the content with one click.",
          "Print, then Save as PDF, for an exact copy of how it looked.",
          "Your phone's share menu, sending the page to your notes app.",
          "A web archive service, for pages you need to cite and may need to prove existed.",
        ],
      },
      {
        heading: "Videos",
        paragraphs: [
          "Save the link with the title, the channel and the date, and write down the time of the part you care about, such as 14:20. A note that says the method is explained from minute 14 saves you from watching forty minutes again.",
        ],
      },
      {
        heading: "Sort once a week",
        paragraphs: [
          "Saving is not reading. Once a week, go through what you saved, read what deserves it, and delete the rest. A small collection you have read is worth more than a large one you have not.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "The Save to NeuVault extension for Chrome, Edge and Firefox saves the page you are reading with one click, and Safari on a Mac can send pages through its Share menu. On a phone, use the share sheet. YouTube links can be saved the same way.",
        "Organize what you save with AI and each page gets a title, a summary and tags and is filed in a group. Put pages, videos and papers for one question on a Vault Map and ask Nova about them together.",
      ],
      link: { href: "/save-from-browser", label: "Save pages from your browser" },
    },
    faqs: [
      {
        question: "What is the best way to save a web page permanently?",
        answer:
          "Save a copy of the content, as a PDF or with a clipping tool. For pages you must cite, also save them to a web archive service.",
      },
      {
        question: "How do I cite a web page I saved?",
        answer:
          "You need the author or organization, the title, the address and the date you accessed it. Record the last two when you save.",
      },
      {
        question: "Why do my old bookmarks not work?",
        answer:
          "Pages are moved, renamed and removed all the time. A bookmark only stores the address, not the page.",
      },
    ],
    related: ["how-to-organize-research-papers", "keep-sources-and-notes-together-for-a-thesis"],
  },
  {
    slug: "prepare-for-exams-with-your-own-notes",
    title: "How to prepare for exams with your own notes",
    metaTitle: "How to Prepare for Exams With Your Own Notes",
    metaDescription:
      "Turn your notes into questions and answer them without looking, spread over several days. Testing yourself beats rereading, and your notes are the source.",
    topic: "Students and research",
    keyword: "study from your own notes",
    datePublished: "2026-11-30",
    cover: cover("prepare-for-exams-with-your-own-notes", "Class notes being turned into a list of practice questions"),
    answer:
      "Do not reread your notes. Turn them into questions and answer the questions from memory, then check. Spread this over several days instead of one long night. Research on learning consistently finds that testing yourself is more effective than rereading.",
    intro:
      "Rereading feels productive because the material looks familiar. Familiar is not the same as known. The exam will ask you to produce an answer from nothing, so that is what you need to practice.",
    sections: [
      {
        heading: "Rereading against recalling",
        table: {
          head: ["", "Rereading", "Testing yourself"],
          rows: [
            ["Feels like", "Easy and reassuring", "Hard and a little uncomfortable"],
            ["Shows you", "What looks familiar", "What you cannot yet produce"],
            ["Matches the exam", "No", "Yes"],
            ["Effect on memory", "Weak", "Strong"],
          ],
        },
      },
      {
        heading: "Turn notes into questions",
        steps: [
          "Take one class's notes.",
          "Write five to ten questions it could be examined on.",
          "Close the notes and answer them, in writing or aloud.",
          "Open the notes, check, and mark what you got wrong.",
          "Come back to the wrong ones two days later.",
        ],
        paragraphs: ["Good questions ask why and how, not only what. Why does this happen is closer to an exam question than what is the definition."],
      },
      {
        heading: "Spread it out",
        paragraphs: [
          "Four sessions of forty-five minutes across a week fix more in memory than three hours in one night. Each time you return to a topic after a gap, recalling it is harder, and that effort is what makes it stick.",
        ],
      },
      {
        heading: "Use the gaps to guide you",
        bullets: [
          "Keep a list of questions you got wrong.",
          "Spend your time there, not on what you already know.",
          "Explain a hard topic aloud as if teaching it. Where you stall is where you do not understand.",
          "Practice with past papers under timed conditions, if they are available.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Keep a course's notes, slides and lecture recordings together in NeuVault, and ask Nova questions about them: it answers from your own material, which makes it quick to check an answer you wrote from memory.",
        "Write your practice questions as a note for each class, and add revision sessions to your Planner, spaced across the weeks before the exam. Nova runs online and uses credits.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "Is rereading notes a good way to study?",
        answer:
          "It is one of the least effective. Recalling the material from memory, then checking, works much better.",
      },
      {
        question: "How many days before an exam should I start?",
        answer:
          "At least a week for a single exam, in short sessions. Spacing the work matters more than the total hours.",
      },
      {
        question: "What if my notes are incomplete?",
        answer:
          "Fill the gaps from the slides, the readings or a classmate first. Testing yourself on wrong or missing notes teaches the wrong thing.",
      },
    ],
    related: ["organize-notes-for-several-courses", "plan-study-time-around-deadlines"],
  },
  {
    slug: "scholarship-and-application-deadlines",
    title: "How to keep scholarship and application dates in view",
    metaTitle: "Keep Scholarship and Application Dates in View",
    metaDescription:
      "List each application with its deadline, what it requires and who must write for you, then work backwards. References need the most notice.",
    topic: "Students and research",
    keyword: "scholarship deadline tracker",
    datePublished: "2026-11-30",
    cover: cover("scholarship-and-application-deadlines", "A list of scholarship applications with deadlines and required documents"),
    answer:
      "Make one list of every application with its deadline, what it requires and who has to provide something for you. Then work backwards from each date. The piece that needs the most notice is rarely your essay. It is the reference letter.",
    intro:
      "Scholarships, university places and grants share one feature: a late application is not read. The deadlines fall across the year, each asks for a slightly different set of documents, and several depend on other people doing something for you on time.",
    sections: [
      {
        heading: "The list",
        table: {
          head: ["Column", "Example"],
          rows: [
            ["Award or program", "Regional science scholarship"],
            ["Deadline, with time zone", "March 1, 17:00 Eastern"],
            ["Documents required", "Transcript, essay, two references"],
            ["From other people", "References from two teachers"],
            ["Ask them by", "February 1"],
            ["Status", "Essay drafted; transcript requested"],
          ],
        },
        paragraphs: ["Note the time and time zone. Midnight in the organization's country may be early evening where you are."],
      },
      {
        heading: "Work backwards from the people",
        steps: [
          "Ask for references at least four weeks ahead, with the deadline and what the award is for.",
          "Request transcripts and certificates early; offices take days or weeks.",
          "Draft essays two weeks ahead, so someone can read them.",
          "Submit a day or two early. Upload systems slow down in the last hours.",
        ],
      },
      {
        heading: "Reuse, do not rewrite",
        paragraphs: [
          "Most applications ask for versions of the same things: a personal statement, a list of activities, a transcript. Keep a master copy of each and adapt it. Keep every submitted version too, so you know what each organization received.",
        ],
      },
      {
        heading: "Keep the documents ready",
        bullets: [
          "Transcripts and certificates, scanned clearly.",
          "Identity documents, checked for their own expiry dates.",
          "A current résumé.",
          "Proof of income or residence, if awards ask for it.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Save each call for applications in NeuVault and organize it with AI. It finds the deadline and lists them all in Reminders by date, reminding you a month, two weeks, two days and a day before, and again on the day.",
        "Set your own earlier reminders for the steps that depend on other people, such as asking for references, and add each application to your Planner with its documents attached. Keep transcripts, essays and certificates in the vault, ready to reuse.",
      ],
      link: STUDY,
    },
    faqs: [
      {
        question: "How early should I ask for a reference letter?",
        answer:
          "At least four weeks before the deadline. Give your referee the date, what the award is for, and your résumé.",
      },
      {
        question: "What happens if I miss a scholarship deadline?",
        answer:
          "Usually the application is not considered. Some organizations run more than one round a year, so check for the next one.",
      },
      {
        question: "Can I reuse the same essay for several applications?",
        answer:
          "You can reuse the core of it, adapted to each question. Do not send an essay that answers a different prompt.",
      },
    ],
    related: ["keep-track-of-assignment-deadlines", "student-visa-dates-to-track"],
  },
  {
    slug: "student-visa-dates-to-track",
    title: "Student visa dates: what to track each term",
    metaTitle: "Student Visa Dates: What to Track Each Term",
    metaDescription:
      "Track your visa and passport expiry, the dates tied to your enrollment, and any reporting or renewal deadlines. Check them at the start of every term.",
    topic: "Expiry dates",
    keyword: "student visa expiry reminder",
    datePublished: "2026-11-30",
    cover: cover("student-visa-dates-to-track", "A student visa with several dates connected to a term calendar"),
    answer:
      "Track five things: your visa or permit expiry date, your passport expiry date, your course end date, any date by which you must report or register, and the earliest date you can apply to renew. Review them at the start of every term.",
    intro:
      "A student visa is tied to more than one date. It depends on your passport, on your enrollment and often on conditions you must keep meeting. Students get into difficulty less often from one big mistake than from a small date that passed while they were busy with exams.",
    sections: [
      {
        heading: "The dates that matter",
        table: {
          head: ["Date", "Why it matters"],
          rows: [
            ["Visa or permit expiry", "The last day you may stay on it"],
            ["Passport expiry", "A visa is tied to a passport, and some cannot outlast it"],
            ["Course end date", "Permission to stay is often linked to it"],
            ["Reporting or registration dates", "Some countries require you to register or check in"],
            ["Renewal window opens", "The first day you can apply to extend"],
          ],
        },
        paragraphs: ["Rules differ between countries. Your university's international student office is the best first source for what applies to you."],
      },
      {
        heading: "Conditions that have no single date",
        bullets: [
          "Staying enrolled, usually full time.",
          "Limits on how many hours you may work.",
          "Keeping health insurance in force.",
          "Telling the authorities when you change address or course.",
        ],
        paragraphs: ["A change of course, a break in studies or dropping below full time can affect your status. Ask the international office before you make the change, not after."],
      },
      {
        heading: "A check at the start of each term",
        steps: [
          "Read the expiry dates on your visa and passport.",
          "Confirm your enrollment matches what your visa requires.",
          "Check whether a renewal window opens this term.",
          "Update your address with the authorities if you moved.",
        ],
      },
      {
        heading: "Before you travel",
        paragraphs: [
          "Check that your visa allows re-entry and will still be valid when you return, and whether your passport meets the validity rules of any country you pass through. Carry proof of enrollment when you travel.",
        ],
      },
    ],
    inNeuVault: {
      paragraphs: [
        "Scan your visa, permit and passport and organize them with AI. NeuVault finds the expiry dates and lists them together in Reminders, reminding you a month, two weeks, two days and a day before, and again on the day.",
        "Those notices are too late for a renewal, so set your own reminder on the visa for the day the renewal window opens. Keep your enrollment letters and insurance documents in the same vault, where they are ready for the application.",
      ],
      link: { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
    },
    faqs: [
      {
        question: "When should I renew my student visa?",
        answer:
          "As soon as the renewal window opens. The immigration authority and your international student office publish the timing.",
      },
      {
        question: "What happens if my passport expires before my visa?",
        answer:
          "You will usually need to renew the passport and then update or transfer the visa. Start the passport renewal early.",
      },
      {
        question: "Does changing my course affect my visa?",
        answer:
          "It can. Speak to your international student office before changing course, study load or institution.",
      },
    ],
    related: ["track-visa-expiry-dates-for-your-family", "residence-permit-renewal-reminder"],
  },
];
