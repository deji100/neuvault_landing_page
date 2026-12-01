/**
 * The words of each voiceover part, as written. The recordings are timed by a
 * speech tool that sometimes mishears a word ("NuVault"), so captions take their
 * text from here and only their timing from the recording, word for word in order.
 */
export const SCRIPT: Record<number, string> = {
  1: "You saved the file. Months later, you can't find it. And the renewal date inside it passed last week.",
  2: "NeuVault is a smarter Finder for macOS, and File Explorer for Windows, that organizes itself.",
  3: "Add a file, or point it at a folder. AI names it, summarizes it, and files it where it belongs. Your original stays untouched.",
  4: "It finds the dates inside, like a renewal or an expiry, and sets the reminders for you automatically. You can also set your own reminder on any document. You're reminded a month, two weeks, two days, and a day before, and again on the due date.",
  5: "Record a meeting on your own device. No bot joins the call. You get a structured note, with an overview, key points, action items, and the full transcript. And when people say their names, NeuVault labels each speaker by name.",
  6: "Link related files on a Vault Map, and turn them into tasks in your Planner. You can also share the whole map, with its files and notes inside.",
  7: "Or just ask ChatGPT or Claude, by voice or text. Find a file, set a reminder, add a task, or build a Vault Map from related files in your vault.",
  8: "Your files stay on your devices, with encrypted backups that only you control. NeuVault. Free to start on Mac, Windows, iPhone and Android.",
};
