import type { StorySource } from "./types";

export const story259: StorySource = {
  id: "A259",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting files",
  headline: [
    "Download a Teams transcript",
    "and save an editable copy"
  ],
  summary: "In Teams, open the past meeting chat and choose Recap → Transcript. If you have download rights, use the Download menu and choose DOCX for editing or VTT for timed text. A transcript you can read may still have restricted downloads.",
  cover: {
    type: "decision-tree",
    title: "After the Teams meeting",
    question: "Can you open the transcript and download the format you need?",
    yes: {
      label: "Save a copy",
      detail: "Choose DOCX for Word or VTT for timed text. Check a speaker and time."
    },
    no: {
      label: "Identify the gap",
      detail: "No transcript visible? Ask if one exists and you have access. Can read it? Check download rights and formats."
    }
  },
  lead: "Suppose you can read a colleague’s comment in yesterday’s recap, but the file you need for the minutes never appears on your computer. You’ve already located the words. The missing piece may be permission to take a copy.",
  chapters: [
    {
      label: "Access",
      title: "Open the right occurrence",
      body: [
        "In Teams on your computer, select Chat and open the meeting that ended yesterday. For a recurring meeting, check the date. Choose Recap, then Transcript. If the text is missing, ask the organizer whether transcription ran, the transcript still exists and your account has access.",
        {
          intro: "Under",
          link: "https://support.microsoft.com/en-us/teams/meetings/start-stop-and-download-live-transcripts-in-microsoft-teams-meetings",
          label: "Microsoft’s Teams download rules",
          outro: ", organizers and co-organizers can download by default. Access for others can depend on policy. If you can read the words but lack the download control, ask for permission or an approved copy."
        }
      ]
    },
    {
      label: "Formats",
      title: "Keep the downloaded file intact",
      body: [
        "Open the arrow beside Download and choose DOCX for a Word document. If only VTT is available, keep it for its timing cues and ask for an authorized document copy if needed. Renaming a VTT file won’t turn it into a Word document.",
        "Save the download in an approved folder. Duplicate the DOCX and edit the duplicate. For VTT, work in a plain text editor on a copy and keep the time lines intact."
      ]
    },
    {
      label: "Readback",
      title: "Find a speaker change",
      body: [
        "Imagine the recap shows Pat at 12:18 saying “I’ll bring the samples.” Locate “samples” in the copy and compare the speaker and time with Teams. If the export lacks either detail, save the reference in your working notes. Verify the claim against authorized playback or ask Pat before assigning the task."
      ]
    }
  ],
  cta: [
    "Test the",
    "working copy.",
    "Add a review note to the duplicate, save it and reopen the original to confirm it’s still untouched."
  ],
  related: [
    "A051",
    "A260"
  ]
};
