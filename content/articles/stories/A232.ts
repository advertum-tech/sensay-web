import type { StorySource } from "./types";

export const story232: StorySource = {
  id: "A232",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Runbooks",
  headline: [
    "Dictate a runbook",
    "someone else can follow"
  ],
  summary: "Start with the symptom and a check the next person can actually perform. Dictate a separate action for each result, a condition for stopping and a way to confirm recovery. Have a teammate try both branches on paper.",
  cover: {
    type: "decision-tree",
    title: "Yesterday’s menu is still online",
    question: "Does the approved menu file show today’s service date?",
    yes: {
      label: "Check delivery",
      detail: "Compare the public menu with that file. Send a mismatch to the web editor."
    },
    no: {
      label: "Stop here",
      detail: "If the file is missing, unreadable or dated differently, ask the kitchen lead for today’s approved file."
    }
  },
  lead: "At 10 a.m. the dining room calls about yesterday’s soup on the website. “Just upload the menu again” sounds useful until the person on duty opens a folder with five versions of the menu.",
  chapters: [
    {
      label: "Before the fork",
      title: "Give the reader a starting place",
      body: [
        "For this sample runbook, the kitchen lead puts one approved file in the shared Daily Menu folder. The person on duty can read it and view the public page. Only the web editor can replace the public menu.",
        "Open a blank note and speak the symptom. Name the folder and the printed service date to check. A file saved this morning might still list yesterday’s meals."
      ]
    },
    {
      label: "At the fork",
      title: "Finish each route aloud",
      body: [
        "If there is no readable file for today, stop. Ask the kitchen lead to supply one and start the date check again when it arrives.",
        "If the date matches, compare the live page with the file. Send any difference to the web editor with the page address and the two versions of the disputed line. After a correction, reopen the page and compare the date and every dish. Close the issue only when they agree.",
        "If your own runbook needs a command, paste it from the maintained procedure. Have its owner verify the target and expected output before anyone uses it.",
        "If the shift ends first, leave the page address, the mismatch and the name of the person you contacted for the next shift."
      ]
    }
  ],
  cta: [
    "Swap the",
    "two menus.",
    "Give a colleague today’s approved file and yesterday’s web page. Ask who should receive the discrepancy and what would let them close it."
  ],
  related: [
    "A185",
    "A233"
  ]
};
