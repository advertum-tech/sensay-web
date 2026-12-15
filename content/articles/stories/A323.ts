import type { StorySource } from "./types";

export const story323: StorySource = {
  id: "A323",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Proofreading by ear",
  headline: [
    "Have your Mac read back",
    "a dictated paragraph"
  ],
  summary: "Stop dictation, select the paragraph and use Speak selection in macOS. Listen for missing words, edit the draft and select it again for a second reading. The Mac handles playback separately from the tool that entered the text.",
  cover: {
    type: "flowchart",
    title: "A missing word in a recipe",
    steps: [
      {
        label: "Select",
        detail: "Highlight “Stir the sauce. Add the pasta draining it.” with the mic off."
      },
      {
        label: "Listen",
        detail: "Use Speak selection on the Mac. Which action comes first in the second sentence?"
      },
      {
        label: "Repair",
        detail: "Insert “after” before “draining.” Play the corrected instruction again."
      }
    ]
  },
  lead: "If you know a recipe by heart, you might supply the missing word every time you skim it. A voice reading the actual draft gives you a chance to hear the gap.",
  chapters: [
    {
      label: "Playback",
      title: "Tell the Mac which words to read",
      body: [
        "Dictate a short paragraph into an editable note. Stop recording. In this example the cook wants to drain the pasta first. Use the sample line with “after” missing if your own draft came out correctly.",
        {
          intro: "In System Settings → Accessibility → Read & Speak, turn on",
          link: "https://support.apple.com/guide/mac-help/mh27448/mac",
          label: "Speak selection",
          outro: ". Select the two sentences and press the configured shortcut, Option + Esc by default. Press it again to stop. If your Mac uses different settings labels, look for Edit → Speech → Start Speaking in an app that offers it."
        },
        "If you hear unrelated parts of the window, stop playback and check the selection. You may need to copy the paragraph to an ordinary text editor."
      ]
    },
    {
      label: "The second reading",
      title: "Check the order of the actions",
      body: [
        "Click immediately before “draining” to clear the selection. Insert “after” followed by a space. Reselect both sentences. Listen for “Stir the sauce. Add the pasta after draining it.”",
        "If the order still sounds awkward, split the instruction. “Stir the sauce. Drain the pasta. Add it to the sauce.” Use the version you can follow on the first hearing. For spellings that sound identical, compare the written words too."
      ]
    }
  ],
  cta: [
    "Turn away",
    "from the recipe.",
    "Play the final version once. Can you name the action that comes immediately before adding the pasta?"
  ],
  related: [
    "A322",
    "A324"
  ]
};
