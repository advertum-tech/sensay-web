import type { StorySource } from "./types";

export const handover: StorySource = {
  id: "A197",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Working with a team",
  headline: ["Dictate a handover", "before vacation"],
  summary: "Dictate a note about the first deadline you’ll miss. Name the person covering it, the decision they’ll make and the fallback. Add the links they’ll need, then ask them to try the handover before you leave.",
  cover: {
    type: "mind-map", title: "Who gets Tuesday’s show on the air?", topic: "Tuesday show",
    branches: [
      { label: "Cover", detail: "Jo runs the show this week." },
      { label: "Deadline", detail: "At 10 a.m. Tuesday, queue the interview if the file and approval are both in." },
      { label: "Contact", detail: "Sam in Production confirms approval." },
      { label: "Fallback", detail: "Missing either at 10? Queue Garden Walk 04. Keep it even if the missing item arrives later." },
    ],
  },
  lead: "“Jo knows the drill.” Jo does. What she doesn’t know is which of the three files called Final you promised never to put on the air.",
  chapters: [
    {
      label: "Walk through",
      title: "Talk your way through Tuesday",
      body: [
        "Suppose you run a weekly radio show and will be away all next week. Open the schedule and a blank handover note side by side. Put the cursor in the note. With Sensay, hold your shortcut and talk to Jo as if she were in the next chair.",
        { quote: "On Tuesday I check the folder for Sam’s interview after breakfast. If it’s getting late I go with the garden episode. We’ve already cleared that one." },
        "Read that back as Jo. What time do you eat breakfast? How late is late? What’s the garden episode actually called?",
        "Use the schedule to replace “getting late” with the decision time. Paste the exact filenames and links to both shared folders. Ask Jo to open them from her account. A shortcut to a file on your laptop won’t help her on Tuesday.",
      ],
    },
    {
      label: "The exception",
      title: "Write down the decision you make by habit",
      body: [
        "The interview lands at 9:59. Sam approves it at 10:01. Should Jo pull the episode she just queued? The answer depends on what you mean by “ready.” Here, Jo needs both the file and Sam’s approval by 10.",
        { label: "Tuesday handover", template: "Jo covers Tuesday’s noon show. All times are in [studio time zone].\n\nInterview — [exact filename] in [Tuesday folder link]\nBackup — Garden Walk 04 in [Approved Reruns folder link]\nContact — Sam in Production, [contact details]\nApproval — [link to Sam’s sign-off]\n\nBefore I leave, use your account to open both folders and the approval link. Play the backup. If the interview is already there, try playing it too. Tell me if you can’t get in.\n\n9 a.m. — Open the interview file and check for approval. Ask Sam about anything missing.\n\n10 a.m. — Queue the interview only if you have both the file and Sam’s approval by now. Otherwise queue Garden Walk 04. Tell Sam which episode will air.\n\nAfter 10 a.m. — Keep the queued show. If the file or approval comes in late, save the interview for next week." },
        { intro: "If the backup is covering several dates,", storyId: "A160", label: "double-check each cutoff", outro: " against the schedule. The time the show airs and the time Jo has to make a decision are two separate entries." },
      ],
    },
    {
      label: "Rehearsal",
      title: "Let Jo run the bad morning",
      body: [
        "Ask Jo to open the backup using only the note. Then give her the 10:01 scenario. If she can find Garden Walk 04 and tell Sam why it stays in the queue, the note has done its job.",
        "If she has to ask you which folder to use, add the answer right beside the filename. That’s one fewer message to answer on the beach.",
      ],
    },
  ],
  cta: ["Hand over", "one deadline.", "Ask your backup to show you what they’d open if approval came one minute late."],
  related: ["A028", "A262"],
};
