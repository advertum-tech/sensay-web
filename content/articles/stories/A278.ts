import type { StorySource } from "./types";

export const story278: StorySource = {
  id: "A278",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Audio files",
  headline: [
    "How to transcribe an MP3",
    "and check a muffled word"
  ],
  summary: "With a Microsoft 365 account that includes Word Transcribe, upload the MP3 and use the transcript’s timestamps to replay difficult words. Compare the same moment in the original file. Add the checked text to your document and save it.",
  cover: {
    type: "flowchart",
    title: "An MP3 from a print shop",
    steps: [
      {
        label: "Choose the file",
        detail: "Play the original and confirm you have the right interview and permission to upload it."
      },
      {
        label: "Upload",
        detail: "In Word, open Transcribe from the Dictate menu and select Upload audio."
      },
      {
        label: "Check",
        detail: "Replay the disputed ending in the pane and the original MP3."
      },
      {
        label: "Save",
        detail: "Mark any doubt, add the transcript to the document and save the copy."
      }
    ]
  },
  lead: "The order sounds like “six prints” on the first pass. Word has returned “six print”. You can fix the grammar in a second. Can you actually hear the last consonant?",
  chapters: [
    {
      label: "The upload",
      title: "Start with the file you received",
      body: [
        {
          intro: "Keep the MP3 unchanged. Play the passage in your usual player and note its time.",
          link: "https://support.microsoft.com/en-us/word/transcribe-your-recordings",
          label: "Microsoft’s instructions for Transcribe",
          outro: " list MP3 as a supported input and describe storage in OneDrive. If you cannot store the recording there, use a permitted alternative."
        },
        "In a new document in Word for the web, choose Home, open the Dictate menu and select Transcribe. Choose Upload audio, select the MP3 and leave the pane open. If the option is missing, check account access before spending time converting the file."
      ]
    },
    {
      label: "The ending",
      title: "Use the timestamp as a bookmark",
      body: [
        "Select the time beside the disputed line. Listen through the following word, then compare the same phrase in the original. If the final sound is clear there, edit the section and save the correction. If it’s missing in both places, mark the word as uncertain with its time. Ask for the source recording if one exists.",
        "Choose Add all to document, then save the document. Check the final text for the marker and inspect any recording link before sharing the file."
      ]
    }
  ],
  cta: [
    "Try one",
    "clear ending.",
    "Find another plural spoken by the same person. Does the draft drop an audible ending there too? If so, review the other quantities before sending the transcript."
  ],
  related: [
    "A296",
    "A050"
  ]
};
