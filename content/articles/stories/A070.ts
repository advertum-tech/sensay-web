import type { StorySource } from "./types";

export const story070: StorySource = {
  id: "A070",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac sign-in",
  headline: [
    "Can you dictate into",
    "a Mac password field?"
  ],
  summary: "Don’t rely on voice input for a Mac password field. Support can differ across apps and input methods, and masking the characters on screen won’t protect speech. Stop dictation and use your password manager or enter the password privately by hand.",
  cover: {
    type: "decision-tree",
    title: "Choosing the input method",
    question: "Does the field take a password or another secret?",
    yes: {
      label: "Use a private method",
      detail: "Stop voice input. Verify the destination and use a password manager or the keyboard."
    },
    no: {
      label: "Test ordinary text separately",
      detail: "In a blank note, try Mac Dictation with a harmless phrase."
    }
  },
  lead: "Your Mac just took a paragraph of dictation. Now there’s a blinking cursor beside “Password” and nothing happens when you try the shortcut. That’s a poor place to test a microphone.",
  chapters: [
    {
      label: "Secure fields",
      title: "What the dots tell you",
      body: [
        {
          intro: "Apple’s description of",
          link: "https://developer.apple.com/library/archive/documentation/TextFonts/Conceptual/CocoaTextArchitecture/TextFieldsAndViews/TextFieldsAndViews.html",
          label: "native secure text fields",
          outro: " explains that they display bullets and restrict copying and cutting. Those protections concern the field. They say little about whether a particular voice tool can start listening."
        },
        {
          intro: "Apple describes",
          link: "https://support.apple.com/en-us/guide/mac-help/mh40584/mac",
          label: "Mac Dictation",
          outro: " in general terms. A website’s custom box, a native password field and the Mac login screen can present different conditions. You don’t need to discover which accepts spoken text to finish signing in."
        }
      ]
    },
    {
      label: "Safari",
      title: "Use the saved credential",
      body: [
        "Stop voice input before opening the sign-in page. Check the website address and select the saved account offered by your password manager. Complete any local verification privately. If the account looks wrong, stop and check the site and saved entry.",
        {
          intro: "For Safari, check Safari → Settings → AutoFill → User names and passwords.",
          link: "https://support.apple.com/guide/safari/if-autofill-doesnt-work-ibrw1100/mac",
          label: "Apple’s AutoFill guide",
          outro: " also notes that some forms may be hard for Safari to identify. Use your normal private sign-in method if no suggestion appears."
        }
      ]
    },
    {
      label: "Ordinary text",
      title: "Check the microphone elsewhere",
      body: [
        "In a blank note, start your configured Dictation shortcut, say “Lunch is at noon” and press Escape to finish. If the sentence appears, ordinary input works there. Leave the password field out of further troubleshooting. If the note stays blank, investigate Dictation in that note."
      ]
    }
  ],
  cta: [
    "Find the",
    "saved account.",
    "With voice input off, check that the sign-in suggestion belongs to the site and account you intended to use."
  ],
  related: [
    "A345",
    "A041"
  ]
};
