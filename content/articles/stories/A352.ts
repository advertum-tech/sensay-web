import type { StorySource } from "./types";

export const story352: StorySource = {
  id: "A352",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Work networks",
  headline: [
    "Use dictation",
    "on a work VPN"
  ],
  summary: "Keep the required VPN connected. Confirm the speech service and data are approved, then try a harmless sentence and check for a transcript. A VPN can change connectivity while recognition still happens on a remote server.",
  cover: {
    type: "decision-tree",
    title: "Testing an approved service over the required VPN",
    question: "Did the service return a new transcript for the test phrase?",
    yes: {
      label: "Check the destination",
      detail: "If the draft stayed blank, check focus and insertion. Confirm the data policy before real use."
    },
    no: {
      label: "Collect the error",
      detail: "Check microphone input and note the time, mode and error for IT. Keep the VPN connected."
    }
  },
  lead: "Suppose the company chat works and dictation times out. Both apps show the same network icon in the corner of your screen. One successful message tells you very little about whether the speech service is reachable.",
  chapters: [
    {
      label: "Policy",
      title: "Name the destination before testing",
      body: [
        "Check the managed account, approved app and speech destination with IT. Ask separately which kinds of work may go there. If testing isn’t authorized, leave the microphone off and ask for an approved route.",
        {
          intro: "A",
          link: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/connect-to-a-vpn-in-windows",
          label: "work VPN connection",
          outro: " can provide access to company resources. It doesn’t relocate a speech model to your laptop."
        },
        {
          intro: "For example,",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s hosted recognition",
          outro: " sends audio over the network. On macOS and Linux its Local option still needs a reachable server at the address you provide."
        }
      ]
    },
    {
      label: "Connection",
      title: "Locate the last successful step",
      body: [
        "In an approved blank note on the VPN, start your tool, say “A postcard arrived at noon” and stop. Check for input activity, any error and a new transcript where the app exposes one. A matching transcript with a blank destination suggests an insertion problem. Refocus the field and check manual typing.",
        "If the microphone shows no input, check its selection and access first. If you see input followed by a timeout and no text, give IT the time with time zone, app version, recognition mode and sanitized error. If there’s no history or status, report what you saw and leave the cause open.",
        {
          label: "Example support note",
          template: "[App and version] · 14:05 UTC · Required VPN connected · Approved hosted mode\nMicrophone meter moved. The app timed out. No new transcript or text in the test note.\nCan you confirm service availability through this VPN profile?"
        },
        "Replace the bracketed field with your actual app and version. Keep recordings, private drafts and credentials out of the ticket. Wait for IT before changing any network settings."
      ]
    }
  ],
  cta: [
    "Separate two",
    "questions.",
    "Write down which destination worked in your test and which types of documents you’re allowed to dictate there."
  ],
  related: [
    "A348",
    "A344"
  ]
};
