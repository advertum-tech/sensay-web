import type { StorySource } from "./types";

export const story402: StorySource = {
  id: "A402",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Team documentation",
  headline: [
    "Document a dictation setup",
    "someone else can reproduce"
  ],
  summary: "Record the operating system version, app build, input device, recognition service, permissions and exact start and stop actions. Have a teammate follow the steps on a second computer and report where a fixed practice phrase appears.",
  cover: {
    type: "mind-map",
    title: "What belongs in a setup note",
    topic: "Second computer",
    branches: [
      {
        label: "System",
        detail: "OS version, processor and destination app version"
      },
      {
        label: "Installation",
        detail: "Dictation app build, approved installer, microphone and service"
      },
      {
        label: "Access",
        detail: "Required permissions, where to check them and who can grant them"
      },
      {
        label: "Proof",
        detail: "Gesture, test field and expected line “The awning is green.”"
      }
    ]
  },
  lead: "“It worked after I clicked Allow.” A teammate following that instruction might have three windows open and no idea which app asked for permission.",
  chapters: [
    {
      label: "The record",
      title: "Write down who asked",
      body: [
        "Follow your approved installation process once. Record the steps in order, naming the app in each prompt and what it needs to do. Link the approved installer or internal instructions. Omit credentials, private server addresses and real work samples.",
        {
          intro: "For example, on a Mac record the path through System Settings → Privacy & Security → Microphone when you check",
          link: "https://support.apple.com/guide/mac-help/mchla1b1e1fe/mac",
          label: "microphone access",
          outro: ". If the tool also requires permission to control other apps, list that separately. Record a managed restriction as a step for your administrator."
        },
        {
          label: "Setup record for two computers",
          template: "Checked on [date] by [role]\nSystem and processor [OS, version, architecture]\nInstall [approved source, steps and exact build]\nInput [microphone and service or model, if known]\nAccess [app, permission, settings path, who grants it]\nTarget [app version and editable field]\nStart [gesture] and finish [gesture]\nSay “The awning is green.” Expect one copy in the target field.\nComputer 1 [actual result]\nComputer 2 [differences, first blocked step and actual result]"
        }
      ]
    },
    {
      label: "The replay",
      title: "Let the second machine disagree",
      body: [
        "Suppose both teammates can say the line into a blank note. Only the first gets it in the inventory description. Record the second editor’s version and test whether a typed word stays in that field. If it’s read-only, document the required editing access before changing microphone permissions.",
        "Have the second teammate run the corrected instructions again without coaching. Keep an unresolved difference visible. A pass in a blank note proves only that part of the setup."
      ]
    }
  ],
  cta: [
    "Remove one",
    "“Allow.”",
    "Replace it with the requesting app, the permission and the exact place your teammate can verify it."
  ],
  related: [
    "A401",
    "A416"
  ]
};
