import type { StorySource } from "./types";

export const recovery: StorySource = {
  id: "A139",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Troubleshooting",
  headline: ["Dictation worked.", "Where’s the text?"],
  summary: "Open History and find the entry that matches your missing words. Copy it into a blank note, then check the original draft before pasting it there.",
  cover: {
    type: "decision-tree", title: "Can you recover the text?",
    question: "Can you see your words in History?",
    no: { label: "Check the status", detail: "Is the recording still processing, or did it fail?" },
    yes: { label: "Save the words", detail: "Copy the matching entry into a blank note." },
  },
  lead: "You remember the perfect last line. Before you try to say it again, see whether you can get the whole paragraph back.",
  chapters: [
    {
      label: "Recovery",
      title: "Look for the right sentence",
      body: [
        "Leave your draft open. If there’s something important on the clipboard, save it before copying anything else.",
        "On macOS, open the Sensay menu in the menu bar. On Linux, use the tray menu. Choose History and find a few words you remember saying. If you’ve already tried twice, the newest entry might be the one that starts with “Is this thing working?”",
        "Hover over the matching row and choose “Copy the text.” Paste it into a blank note and check the first and last sentences.",
        { figure: {
          type: "flowchart", title: "Move the saved paragraph back into your draft",
          steps: [
            { icon: "text", label: "Copy", detail: "Copy the paragraph from your note." },
            { icon: "field", label: "Check", detail: "Look for a late insertion in the original draft." },
            { icon: "key", label: "Paste", detail: "If it’s still missing, click where it belongs and paste." },
          ],
        } },
        "Click once to clear any selection first. Otherwise you could replace a paragraph you wanted to keep.",
      ],
    },
    {
      label: "Late results",
      title: "Why a good transcript can stay in History",
      body: [
        "In Sensay for macOS 0.3.1 and Linux 0.2.1, the app checks how long it’s been since you released the key. If more than 15 seconds have passed by the time the result is ready for insertion, Sensay keeps the text in History and skips the automatic paste.",
        "Think of the message you were drafting and the search box you clicked while you waited. Fifteen seconds is plenty of time to move the cursor somewhere you’d never want that message to appear.",
      ],
    },
    {
      label: "Empty rows",
      title: "What if the row has no text?",
      body: [
        "“Queued,” “Sending” and “Transcribing” mean there’s still work in progress. Recognition can finish after the 15-second window closes.",
        { intro: "If the row shows a connection error, check", storyId: "A354", label: "which speech service you’re using", outro: " and reconnect if needed." },
        "For a failed recording, look for “Transcribe again” on the row. If it’s available and the audio is still there, use it. The new result appears in History. Copy it into your draft yourself.",
        "If there’s no matching row at all, keep the draft open and try the short test below.",
      ],
    },
    {
      label: "Field test",
      title: "Try the same five words twice",
      body: [
        "Dictate “The blue mug is mine” into an empty note. Keep the cursor there until the result arrives. Repeat in a fresh draft in the app where the text went missing. Keep both drafts unsent.",
        "If the note works, type a single letter and paste a short line into the second field. If it accepts both, watch where the cursor goes when you press the shortcut. A menu or search box may be taking focus.",
        "If both fields stay empty but both transcripts appear in History, note the app names, your operating system, how long you waited and whether a manual paste worked. That gives support a test they can repeat without seeing your original paragraph.",
      ],
    },
  ],
  cta: ["Try the", "five-word test.", "Already using Sensay? Open a blank note and dictate “The blue mug is mine.”"],
  related: ["A420", "A363"],
};
