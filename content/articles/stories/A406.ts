import type { StorySource } from "./types";

export const story406: StorySource = {
  id: "A406",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Customer help",
  headline: [
    "Turn a spoken reply",
    "into a reliable FAQ answer"
  ],
  summary: "Choose one recurring question, remove customer details and check the rule that applies to everyone in scope. Dictate a direct answer, then edit out guesses and add the exception that changes what a customer should do.",
  cover: {
    type: "before-after",
    title: "Studio rules · One guest at open practice. Classes are for members only.",
    before: {
      label: "Spoken draft",
      text: "Well, yes, people bring friends all the time, so any session should be fine."
    },
    after: {
      label: "Edited by hand",
      text: "Can I bring a guest?\nYes, one guest can join open practice. Classes are for members only."
    }
  },
  lead: "Suppose a pottery studio keeps getting variations of “Can my friend come too?” A member might be asking about a wheel class or an hour of open practice. A cheerful yes can leave somebody standing outside.",
  chapters: [
    {
      label: "The rule",
      title: "Read the booking page first",
      body: [
        "In this example the current booking page allows one guest during open practice and restricts classes to members. Check both kinds of booking before you start. If the pages disagree, get the rule settled before publishing a general answer.",
        "Set aside the customer messages. Speak the question in ordinary words in a fresh draft. Dictate the reply as if someone had called the front desk. Read it back looking for words like “any” or “always.” Here the phrase “any session” contradicts the class rule."
      ]
    },
    {
      label: "The answer",
      title: "Put the limit in the first breath",
      body: [
        {
          label: "FAQ entry · Edited by hand",
          template: "Can I bring a guest?\nYes, one guest can join open practice. Classes are for members only."
        },
        "Read just the first sentence to someone booking open practice for three people. It allows a member and one guest. Read the second to someone booking a class. A nonmember friend can’t come along to that session.",
        "If your inbox also asks what a guest pays, make that a separate entry once you’ve verified the fee. Permission to bring someone says nothing about price."
      ]
    }
  ],
  cta: [
    "Try two",
    "guests.",
    "Does the answer still rule out an extra visitor when you read it without the original customer message?"
  ],
  related: [
    "A405",
    "A179"
  ]
};
