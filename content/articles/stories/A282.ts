import type { StorySource } from "./types";

export const story282: StorySource = {
  id: "A282",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Voice notes",
  headline: [
    "Get a voice note",
    "onto your computer as text"
  ],
  summary: "Save the original voice note as an audio file. Transfer it to the computer, check that it plays to the end and import it into a transcription tool that accepts the format. Check any names against another source before using them.",
  cover: {
    type: "flowchart",
    title: "From a phone to a searchable name",
    steps: [
      {
        label: "Export",
        detail: "Save the audio itself from the recorder or message."
      },
      {
        label: "Transfer",
        detail: "Use an approved folder or direct transfer. Play the copy."
      },
      {
        label: "Import",
        detail: "Choose a transcriber that accepts the file and storage location."
      },
      {
        label: "Confirm",
        detail: "Find the name and check the matching passage."
      }
    ]
  },
  lead: "The note says to leave a parcel with someone whose name sounds like Riley. The building directory has two entries, Riley and Reilly. Search may take you straight to the wrong desk.",
  chapters: [
    {
      label: "The attachment",
      title: "Find the actual recording",
      body: [
        {
          intro: "On iPhone, select the recording in",
          link: "https://support.apple.com/en-ae/guide/iphone/iph831c37815/ios",
          label: "Voice Memos",
          outro: ", tap More → Share and choose Save to Files. The default export is M4A. Save to an approved folder you can also open on your computer. Download the file there."
        },
        "For a message, look for Download or Save audio in the sender’s chat on your computer. If you have only a link back to the conversation, ask for a permitted audio attachment. Check the real extension. A messenger can use a different format from the phone recorder."
      ]
    },
    {
      label: "A working draft",
      title: "Check before you upload",
      body: [
        {
          intro: "Compare the first phrase and last few seconds with the phone. For an M4A you’re allowed to store on OneDrive, open Word for the web in current Edge or Chrome with an eligible Microsoft 365 account. Under Home → Dictate choose",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Transcribe → Upload audio",
          outro: ". Select the recording and leave the pane open. Add the transcript to the document."
        },
        "If the format is rejected or uploads are off limits, use a compatible local transcriber with a separate copy. A live dictation shortcut captures a new utterance. It won’t recover the original message from a link."
      ]
    },
    {
      label: "The directory",
      title: "Find the useful clue",
      body: [
        "Search the draft for “parcel” if the surname is uncertain. Replay the surrounding sentence. Suppose the speaker adds “in the bindery”. The directory lists Reilly there. Keep that clue beside the corrected name. Without it, ask the sender to spell the name."
      ]
    }
  ],
  cta: [
    "Find the",
    "right desk.",
    "Close the audio player. Can you find both Reilly and the bindery in the text you saved?"
  ],
  related: [
    "A280",
    "A050"
  ]
};
