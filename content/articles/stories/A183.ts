import type { StorySource } from "./types";

export const story183: StorySource = {
  id: "A183",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Difficult emails",
  headline: [
    "Dictate a difficult email",
    "and check the tone before sending"
  ],
  summary: "Leave the recipient blank. Say the decision, one practical reason and a request the other person can act on. Pause, reread the draft for blame and check the address manually before sending.",
  cover: {
    type: "flowchart",
    title: "A reply to an extension request",
    steps: [
      {
        label: "Draft",
        detail: "State the decision and what you still need."
      },
      {
        label: "Pause",
        detail: "Stop recording and leave the address blank."
      },
      {
        label: "Reread",
        detail: "Check the date, tone and remaining action."
      },
      {
        label: "Send",
        detail: "Verify the full address and thread before sending."
      }
    ]
  },
  lead: "The request arrives just as you’re about to send a file to print. “Could we have until Friday?” You already moved the deadline once. Your first instinct is to list the dates of every reminder you sent.",
  chapters: [
    {
      label: "The decision",
      title: "Say it in one breath",
      body: [
        {
          intro: "Open a new blank message outside the group thread. If the content is suitable for your dictation tool, use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " to enter the decision and release the shortcut. Add the reason in a second take. You can leave the rest for later."
        },
        "Write down the one thing the recipient can still do. The printer needs the file on Thursday afternoon. You need approved copy by noon. Include a time zone if your teams work in different places.",
        {
          figure: {
            type: "before-after",
            title: "Keep the refusal, remove the accusation",
            before: {
              label: "First impulse",
              text: "I can’t extend this to Friday. You’ve ignored every reminder.",
              highlight: "You’ve ignored every reminder."
            },
            after: {
              label: "After a pause",
              text: "I can’t extend this to Friday. The file goes to print on Thursday afternoon. Please send approved copy by noon London time on Thursday.",
              highlight: "Please send approved copy by noon London time on Thursday."
            }
          }
        }
      ]
    },
    {
      label: "The pause",
      title: "Read the message as the recipient",
      body: [
        "Step away long enough to do something else. Return and underline any sentence that tries to explain why the other person was late. Delete it if the decision still makes sense without it. Check the weekday and cutoff against the actual booking."
      ]
    },
    {
      label: "The address",
      title: "Decide who needs the reply",
      body: [
        "Open the original request and compare the sender’s full address with the person you intend to contact. Check the subject and the CC line. A new draft needs a subject. A reply in the group thread may expose a private scheduling issue."
      ]
    }
  ],
  cta: [
    "Read the",
    "last line first.",
    "It should tell the recipient what to deliver and when. If it only tells them what went wrong, rewrite it before adding their address."
  ],
  related: [
    "A180",
    "A179"
  ]
};
