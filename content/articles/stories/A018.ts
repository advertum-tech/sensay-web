import type { StorySource } from "./types";

export const story018: StorySource = {
  id: "A018",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Teams chat",
  headline: [
    "Dictate a group chat message",
    "in Microsoft Teams"
  ],
  summary: "Check who is in the Teams chat, then click in the message box. People on a live call may hear your draft, so type privately or wait until the call ends. On a connected Windows 11 PC, press Windows + H, wait for listening and speak. Stop voice typing with its microphone button. Review the text and the people in the chat before you select Send.",
  cover: {
    type: "flowchart",
    title: "Who needs the update?",
    steps: [
      {
        label: "Chat",
        detail: "Open the conversation and check its members."
      },
      {
        label: "Draft",
        detail: "Off the call, dictate in the message box and stop listening."
      },
      {
        label: "Review",
        detail: "Check the wording and reopen the member list if needed."
      },
      {
        label: "Send",
        detail: "Proceed only if the audience still matches."
      }
    ]
  },
  lead: "The rehearsal moved to the small hall. Four people need to move the piano. Forty people need to know where to sit. One announcement could easily send an audience backstage.",
  chapters: [
    {
      label: "Before speaking",
      title: "Name the people who need to act",
      body: [
        {
          intro: "In Teams, open Chat and choose the existing conversation for the stage crew. Select",
          link: "https://support.microsoft.com/en-gb/teams/chat/chat-with-others-in-microsoft-teams",
          label: "View and add participants",
          outro: " at the top right to inspect the group. A short chat name like “Concert” doesn’t tell you whether guests are included."
        },
        {
          intro: "If the group is larger than expected, keep the draft out of it. Open the intended smaller chat or start a new one and verify every recipient using the",
          link: "https://support.microsoft.com/en-us/teams/chat/send-and-read-messages-in-microsoft-teams",
          label: "Teams chat controls",
          outro: " before entering the message."
        }
      ]
    },
    {
      label: "Two drafts",
      title: "Give each group one instruction",
      body: [
        {
          intro: "Click in the empty compose box. Use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " to dictate “Please move the piano to the small hall before rehearsal.” Stop listening. Confirm that the room and the action are correct. Leave the message unsent until you’ve checked the crew list again."
        },
        "In the audience chat the useful sentence is “Tonight’s rehearsal is in the small hall.” If a guest joined the crew chat while you were writing, save your draft in an approved note, clear the unsent text and find the correct conversation."
      ]
    },
    {
      label: "During a call",
      title: "Find the editable line",
      body: [
        "With your meeting mic on, others can hear a draft meant for a different group. Type it or wait for the call to end before speaking. Meeting captions display speech. A transcript records what was said. Neither gives you the editable chat draft in this example. If you see words under a speaker’s name, find the actual chat box and check who has access to that chat before continuing."
      ]
    }
  ],
  cta: [
    "Who’s moving",
    "the piano?",
    "Compare the verb in your draft with the people in the chat. The audience only needs the new room."
  ],
  related: [
    "A006",
    "A317"
  ]
};
