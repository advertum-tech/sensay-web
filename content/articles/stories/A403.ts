import type { StorySource } from "./types";

export const story403: StorySource = {
  id: "A403",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Word for the web",
  headline: [
    "Dictate in Word Online",
    "and keep your edit"
  ],
  summary: "Open the document in Editing mode, click in the paragraph and choose Home → Dictate if it’s available for your Microsoft 365 account. Allow microphone access and stop after the change. Check that the document has saved to OneDrive, then reopen the same file.",
  cover: {
    type: "flowchart",
    title: "A browser edit that lasts",
    steps: [
      {
        label: "Access",
        detail: "Confirm the account and Editing mode."
      },
      {
        label: "Microphone",
        detail: "Use Home → Dictate if available. Allow the correct site."
      },
      {
        label: "Revision",
        detail: "Stop, read the line and fix the wording."
      },
      {
        label: "Save",
        detail: "Wait for saved status. Reopen the same OneDrive file."
      }
    ]
  },
  lead: "You’ve changed the pickup point from the station to the pier. Your colleague still sees the station. Before dictating the message again, find out whether you both opened the same copy.",
  chapters: [
    {
      label: "The right file",
      title: "Follow the shared link first",
      body: [
        "Use an authorized document in OneDrive. Check the title, folder and account. Try the mode selector near the top. In Viewing, switch to Editing if available. If you can only view the file, request permission. A newly downloaded copy won’t update the shared original."
      ]
    },
    {
      label: "One change",
      title: "Put the new location in the paragraph",
      body: [
        {
          intro: "In an editable practice file, place the caret after the old sentence. With a supported subscription and an internet connection, choose",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Home → Dictate",
          outro: ". Allow the browser to use your mic for this site. When it starts listening say “Meet at the pier.” Stop with the mic control."
        },
        "Check the new line, then remove the obsolete station instruction by hand. If both locations are still present, your edit is incomplete even if the document has saved.",
        "If Dictate is missing, check your signed-in subscription and ribbon. On Windows 11, try Win + H online in the editable paragraph. If the site mic was denied, check its browser permission before retrying Word Dictate."
      ]
    },
    {
      label: "Afterward",
      title: "Verify the shared copy",
      body: [
        {
          intro: "Check the save indicator near the filename.",
          link: "https://support.microsoft.com/en-us/excel/using-office-for-the-web-in-onedrive",
          label: "Word for the web and OneDrive",
          outro: " keep changes in the online file. If you see a sync error, keep an approved copy of the new wording and resolve the error before closing the tab."
        },
        "Reopen the original link. If the edit is there but your colleague still sees the station, compare the links and refresh the view after any unsaved work is safe."
      ]
    }
  ],
  cta: [
    "Search for",
    "the old stop.",
    "Find “station” in the reopened document and check whether any directions still send people there."
  ],
  related: [
    "A192",
    "A400"
  ]
};
