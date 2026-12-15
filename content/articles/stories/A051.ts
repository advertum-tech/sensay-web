import type { StorySource } from "./types";

export const story051: StorySource = {
  id: "A051",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting recordings",
  headline: [
    "Transcribe a recorded meeting",
    "and check the promise"
  ],
  summary: "Use a transcription service approved for the recording. Select the language people spoke, export a working transcript and replay the exchange around the commitment. Confirm who answered and exactly what they agreed to before assigning it.",
  cover: {
    type: "flowchart",
    title: "Checking a sample pickup",
    steps: [
      {
        label: "Import the recording",
        detail: "Use a permitted meeting file and select the spoken language."
      },
      {
        label: "Save the transcript",
        detail: "Keep a copy with speakers and times where available."
      },
      {
        label: "Play from 16:40",
        detail: "After “Can you collect them?” match the voice saying “I’ll check with the driver” to Inez’s introduction."
      },
      {
        label: "Confirm the action",
        detail: "Inez agreed to ask the driver. Pickup still needs confirmation."
      }
    ]
  },
  lead: "A crate of samples is sitting in reception. Someone remembers that Inez promised to collect it. Someone else remembers her promising to make a call. Both can find the word “collect” in the transcript.",
  chapters: [
    {
      label: "Upload",
      title: "Start with the saved meeting file",
      body: [
        {
          intro: "Suppose you have permission to process this English recording in Otter. Check the account’s import allowance, file support and sharing settings first. If you already have a",
          storyId: "A259",
          label: "Teams transcript",
          outro: ", start with that copy and skip the upload."
        },
        {
          intro: "Note your current transcript language first. Choosing a different one for the import changes the default for future conversations. On the Otter web homepage, choose Import → Browse files and select the recording. Under",
          link: "https://help.otter.ai/hc/en-us/articles/26660468516631-Transcribe-conversations-in-different-languages-with-Otter",
          label: "Select transcript language",
          outro: ", choose the English variety spoken in the meeting. After processing, restore your usual language if needed and open the imported conversation."
        },
        {
          intro: "Use the three-dot menu →",
          link: "https://help.otter.ai/hc/en-us/articles/360047733634-Export-conversations",
          label: "Export",
          outro: ". Choose TXT and include speaker names and timestamps if offered. Preview the text and export it to an approved folder. If those details are missing, add the relevant time and verified speaker manually in your working copy."
        }
      ]
    },
    {
      label: "Verification",
      title: "Listen to the question as well as the reply",
      body: [
        "Search for “collect” and play the original from just before 16:40. Identify Inez from her introduction or ask her to confirm the reply. In this example the host asks about the samples and Inez answers three seconds later.",
        {
          label: "Checked excerpt · Edited by hand",
          template: "16:40 Host — Can you collect them?\n16:43 Inez — I’ll check with the driver.\n\nFollow-up — Inez to ask the driver. Pickup and timing unconfirmed."
        },
        "If the voice is unclear, leave the name open and send the relevant question through an approved channel for confirmation. A later agreement to collect the crate belongs in a dated follow-up. Keep the words of the recording intact."
      ]
    }
  ],
  cta: [
    "Underline the",
    "promised verb.",
    "Read only Inez’s line and mark the action you could safely put in the minutes."
  ],
  related: [
    "A269",
    "A263"
  ]
};
