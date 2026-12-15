import type { StorySource } from "./types";

export const story045: StorySource = {
  id: "A045",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Missing words",
  headline: [
    "Why dictation misses",
    "the first word"
  ],
  summary: "Start recording and wait for the listening indicator before speaking. Repeat the same short sentence in a blank note. If the first word still disappears, record a separate microphone test and compare the audio with what you expected to hear.",
  cover: {
    type: "decision-tree",
    title: "Is the first word still missing after you wait?",
    question: "With the same mic and sentence, does the first word still disappear after the tool is ready?",
    yes: {
      label: "Yes",
      detail: "Check a separate audio sample and compare inputs. Look for a missing sound before blaming recognition."
    },
    no: {
      label: "No",
      detail: "Repeat with the same timing. An improvement suggests a timing issue without proving its cause."
    }
  },
  lead: "“Don’t pack the green crate” becomes “Pack the green crate.” Even a perfect transcript of the last five words would send the wrong box out the door.",
  chapters: [
    {
      label: "The onset",
      title: "Use a sentence where the start matters",
      body: [
        {
          intro: "Keep the packing instructions unsent. On a Windows 11 PC with online recognition allowed, put the cursor on a clean line in Notepad. With English input and a connected microphone, press Win + H. Wait for",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "the Listening alert",
          outro: " before you say the crate sentence. Stop with the panel microphone."
        },
        "Repeat on a separate line with the same device, distance and wording. Compare with the failed take. Check that the instruction still says not to pack the crate. “Do not” and “don’t” carry the same instruction."
      ]
    },
    {
      label: "The sound",
      title: "Can you hear the opening syllable?",
      body: [
        {
          intro: "If the problem persists, open Settings → System → Sound → Input, select the same device and use",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "the microphone test",
          outro: ". Start the test, say the line, stop and play it back. Listen for the opening sound."
        },
        "If the sound is missing there too, repeat with another input if available. If only one device clips the beginning, investigate that device. If the sample is complete, check language selection and compare another first word such as “Please.” A separate test can’t tell you exactly what the original dictation service received."
      ]
    },
    {
      label: "The result",
      title: "Make the instruction unambiguous",
      body: [
        "If the missing word changes the meaning, correct it by hand. “Leave the green crate here” is a useful rewrite when the team must leave it behind. Check that this matches the actual instruction before sharing."
      ]
    }
  ],
  cta: [
    "Listen for",
    "the first word.",
    "Repeat a harmless practice line with a different opening. Keep any instruction that changes meaning out of the packing list until you’ve checked it."
  ],
  related: [
    "A148",
    "A081"
  ]
};
