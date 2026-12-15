import type { StorySource } from "./types";

export const story314: StorySource = {
  id: "A314",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "LinkedIn",
  headline: [
    "Dictate a LinkedIn post",
    "before you open the composer"
  ],
  summary: "Draft the story in a separate note, break it into paragraphs and transfer the text to the desktop composer. Add any mentions from LinkedIn’s suggestions and check the audience, names and spacing before posting.",
  cover: {
    type: "before-after",
    title: "An opening for the repair café",
    before: {
      label: "Spoken draft",
      text: "Well, what I wanted to say was, I nearly bought a desk lamp and then Bea showed me the old one just needed a new bulb.",
      highlight: "Well, what I wanted to say was,"
    },
    after: {
      label: "After checking the repair",
      text: "I nearly bought a new desk lamp.\n\nAt the repair café, Bea showed me it only needed a new bulb.\n\nWhat was the last thing you fixed?",
      highlight: "only needed a new bulb"
    }
  },
  lead: "Say “at Bea” to a microphone and you might get a location, two words or a stray symbol. Even a perfectly spelled name in a text draft leaves one decision for you. Do you want to notify Bea?",
  chapters: [
    {
      label: "The opening",
      title: "Tell the story before naming the people",
      body: [
        {
          intro: "Open a blank note. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, tell the story and release. Keep the surprising detail close to the top. In this example the whole repair cost one light bulb. Make sure that detail is true before you use it."
        },
        "Stop recording and insert the breaks by hand. Keep the question on its own line. Copy the three paragraphs into Start a post in desktop LinkedIn. Look for an empty line after “lamp” and another after “bulb”."
      ]
    },
    {
      label: "The name",
      title: "Choose whether it should link",
      body: [
        {
          intro: "For a real",
          link: "https://www.linkedin.com/help/linkedin/answer/a525082/mention-people-in-your-posts",
          label: "LinkedIn mention",
          outro: ", replace the plain name with @ followed by the name and select the correct person from the list. Check the profile details first. If you’re unsure, leave plain text or omit the name. A mention can send a notification."
        },
        "Review the selected audience while the post is still unsent. If you changed the name, check the spaces around it and confirm the question is still separate."
      ]
    }
  ],
  cta: [
    "Read it",
    "without the tag.",
    "Does the opening make sense to a reader who has never met Bea? Keep the story clear before you press Post."
  ],
  related: [
    "A161",
    "A159"
  ]
};
