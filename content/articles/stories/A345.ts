import type { StorySource } from "./types";

export const story345: StorySource = {
  id: "A345",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Working with credentials",
  headline: [
    "Keep passwords and API keys",
    "out of dictation"
  ],
  summary: "Dictate the instruction with a harmless placeholder and stop recording. Use a password manager directly on the intended sign-in page or supply an API key through an approved secret store. A shared guide should keep only the reference.",
  cover: {
    type: "flowchart",
    title: "Connecting a sample app",
    steps: [
      {
        label: "Leave a gap",
        detail: "Say “Use the saved credential for the demo account.”"
      },
      {
        label: "Stop dictation",
        detail: "Check that recording and any voice input are off before opening the credential tool."
      },
      {
        label: "Fill privately",
        detail: "Use AutoFill at sign-in or connect the app to a stored API key."
      },
      {
        label: "Check the draft",
        detail: "The guide should contain only the instruction or reference."
      }
    ]
  },
  lead: "A teammate asks how to connect a demo app. You’re narrating the setup and the next line on screen is a long string you’re used to reading one character at a time. This is a good place for silence.",
  chapters: [
    {
      label: "While speaking",
      title: "Describe what the reader needs",
      body: [
        "Close any windows showing secrets before dictating. In a separate note, say “Sign in with the saved demo account. Choose the demo service credential for the connection.” Stop recording and wait for the words. Check for any other active screen or voice capture before proceeding.",
        "If you need a label, add a fictional one by hand. Keep real internal identifiers out of public instructions unless cleared for publication.",
        {
          label: "Setup note · Edited by hand",
          template: "Sign in with the saved demo account.\nFor the connection, choose the credential labeled DEMO_SERVICE in the approved secret store.\nCheck that the demo workspace opens."
        }
      ]
    },
    {
      label: "With voice off",
      title: "Put the value only where it belongs",
      body: [
        "For a password, verify the site and account before using your password manager’s fill action. For an API key, follow the application’s documented integration with your secret store. In this example the app lets you choose a credential by label. The setup note stays unchanged.",
        {
          intro: "If the integration needs configuration, use the platform’s supported method for",
          link: "https://docs.github.com/en/get-started/learning-to-code/storing-your-secrets-safely",
          label: "storing secrets safely",
          outro: ". Never add the actual value to an example, a chat or a ticket. If you already spoke a real secret into a service, follow the issuer’s or your organization’s exposure procedure promptly. Editing the sentence cannot recall the recording."
        }
      ]
    }
  ],
  cta: [
    "Review the",
    "shared copy.",
    "Read your setup note as a new teammate. It should tell you where to get authorized access without giving you the credential itself."
  ],
  related: [
    "A070",
    "A090"
  ]
};
