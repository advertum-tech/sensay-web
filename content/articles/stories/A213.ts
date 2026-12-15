import type { StorySource } from "./types";

export const story213: StorySource = {
  id: "A213",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Markdown",
  headline: [
    "Dictate the paragraph,",
    "then add the Markdown"
  ],
  summary: "Speak the prose in a plain text editor. Add heading markers, line breaks and list syntax by hand. Compare the source with the preview in the app that will display it.",
  cover: {
    type: "before-after",
    title: "Turn a sentence into a heading",
    before: {
      label: "Spoken draft",
      text: "Packing the kiln. Leave a gap between the bowls."
    },
    after: {
      label: "Markdown source",
      text: "## Packing the kiln",
      highlight: "## Packing the kiln"
    }
  },
  lead: "That illustration shows only the heading line. If you leave the rest of the sentence on that line, you’ll have a very long heading and no paragraph.",
  chapters: [
    {
      label: "The source",
      title: "Make the line break visible",
      body: [
        "In a Markdown document with an existing page title, dictate “Packing the kiln. Leave a gap between the bowls.” Stop the microphone. Replace the first period and the following space with two line breaks.",
        "Type two hash marks and a space at the beginning of the first line. Keep the final period on the second sentence. Compare your source with this fragment.",
        {
          label: "Heading and body",
          template: "## Packing the kiln\n\nLeave a gap between the bowls."
        }
      ]
    },
    {
      label: "The preview",
      title: "Look for two different jobs",
      body: [
        {
          intro: "In a GitHub preview you should see a second-level heading followed by a separate paragraph. If you see literal hashes, look at the space after them and check whether you’re viewing the source or a code block. The",
          link: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax",
          label: "GitHub formatting guide",
          outro: " shows heading and list syntax."
        },
        "For several packing reminders, leave the blank line below the heading. Put each reminder on its own line with a hyphen and a space in front. Preview again and count the items. If two reminders share one bullet, inspect where the second line starts."
      ]
    }
  ],
  cta: [
    "Add a second",
    "reminder.",
    "Try “Check the shelf number.” Turn both reminders into a list. The heading should look exactly as it did before."
  ],
  related: [
    "A021",
    "A033"
  ]
};
