import type { StorySource } from "./types";

export const story386: StorySource = {
  id: "A386",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Names across scripts",
  headline: [
    "Dictate an English introduction",
    "with a name in another script"
  ],
  summary: "Ask which form of the name the person wants in the English text. Keep that spelling beside your draft. Dictate the introduction, then insert the approved name in the requested script and order. A phonetic guess can’t settle those choices.",
  cover: {
    type: "before-after",
    title: "The speaker requested “Yuliia Koval (Юлія Коваль)”",
    before: {
      label: "Illustrative voice draft",
      text: "Please welcome Julia Koval to the stage.",
      highlight: "Julia Koval"
    },
    after: {
      label: "Edited by hand from the speaker’s reply",
      text: "Please welcome Yuliia Koval (Юлія Коваль) to the stage.",
      highlight: "Yuliia Koval (Юлія Коваль)"
    }
  },
  lead: "A conference program has room for a name in two scripts. The host needs to know how to pronounce it. The person preparing the screen needs to know which form comes first. Those are two separate questions for the speaker.",
  chapters: [
    {
      label: "The request",
      title: "Ask for the actual display line",
      body: [
        "Imagine a speaker replies, “For the English slide, please use Yuliia Koval (Юлія Коваль).” Save the full line together. Treat “Julia” in an older program as a reason to check which version is current.",
        {
          label: "Name check for a speaker",
          template: "How would you like your name to appear on the English introduction slide? Please send the exact text, including any second script and the order you prefer. Is there a pronunciation note you’d like me to give the host separately?"
        }
      ]
    },
    {
      label: "The introduction",
      title: "Keep the pronunciation note off the slide",
      body: [
        "Dictate “Please welcome our speaker to the stage” into the draft. Stop. Select “our speaker” and paste the confirmed line. If you tried the name aloud and got “Julia Koval,” replace that entire span instead.",
        "Compare the first name letter by letter, including both i’s in Yuliia. Check the closing parenthesis and the last character of Коваль in the slide preview. If the second script is unreadable, try a font that displays it or ask for an approved single-script version.",
        "If you have only an audio introduction, leave a placeholder in the working copy until you have a confirmed display form."
      ]
    }
  ],
  cta: [
    "Read the",
    "speaker’s reply.",
    "Cover the slide and reconstruct the requested order from the reply. Compare it with the actual preview before the event."
  ],
  related: [
    "A379",
    "A161"
  ]
};
