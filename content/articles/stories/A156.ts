import type { StorySource } from "./types";

export const story156: StorySource = {
  id: "A156",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-20T17:14:23Z",
  topic: "Microsoft Word",
  headline: [
    "When Word Dictate is missing",
    "or gives you no text"
  ],
  summary: "First note whether you use Word in a browser or the installed Word app. Then open a new blank document and look for Home → Dictate. A missing button points to your Microsoft 365 sign-in, subscription or editing access. A button that gives no text points to microphone access for the browser or for Word. If Dictate stays unavailable, use Mac Dictation or Win + H in the same document.",
  cover: {
    type: "decision-tree",
    title: "One blank document, either version of Word",
    question: "Can you see Dictate on Home in a new blank document?",
    yes: {
      label: "Button there, no text",
      detail: "Word in a browser: allow the microphone for the site, then for the browser in system settings. Installed Word: allow the microphone for Word in system settings."
    },
    no: {
      label: "No button",
      detail: "Check that you’re signed in with Microsoft 365 and can edit. In installed Word, look for Microsoft 365 in the product name under File → Account or About Word."
    }
  },
  lead: "Two people open the same report. One sees a microphone. The other sees a neat row of tools for reading. Before you blame the microphone, find out which Word you’re in and whether the button is missing or just silent. A new file answers both questions.",
  chapters: [
    {
      label: "Which Word",
      title: "Note your Word and your account first",
      body: [
        "Look at the window. If Word runs in a browser tab and the address bar shows a web address, you’re using Word for the web. If you opened Word from Start, the Dock or Applications and it has its own window, you’re using installed Word. The checks split here.",
        {
          intro: "In installed Word on Windows, select File, then Account or Help. Under Product Information, read the product name. On a Mac, open the Word menu and select About Word. Microsoft shows both routes in",
          link: "https://support.microsoft.com/en-us/office/what-version-of-office-am-i-using-932788b8-a3ce-44bf-bb09-e334518b8b19",
          label: "What version of Office am I using?",
          outro: "."
        },
        {
          intro: "Microsoft’s",
          link: "https://support.microsoft.com/en-gb/word/dictate-your-documents-in-word",
          label: "Word dictation help",
          outro: " says the feature is only available to Microsoft 365 subscribers and starts from Home → Dictate while you’re signed in. It also says Dictate isn’t available in Office 2016 or 2019 for Windows without Microsoft 365, and it needs Windows 10 or later. Checked December 20, 2026."
        },
        { intro: "Once the button works, the", storyId: "A022", label: "guide to dictating in Word on Mac and Windows", outro: " covers starting, stopping and the Mac shortcut." }
      ]
    },
    {
      label: "Missing",
      title: "If Dictate isn’t on Home",
      body: [
        "Create a new blank document in the same Word you normally use. Type “Sample” and undo it, so you know you can edit. Look at Home. In Word for the web, expand the ribbon if it’s collapsed and open any overflow menu at the end of Home.",
        "Suppose the button is missing in the blank document. In Word for the web, check which account the page shows. In installed Word, check the account under File → Account on Windows and the product name from the first chapter. Look for “Microsoft 365” in the product name. Microsoft’s help names Microsoft 365 subscribers only. If the product name doesn’t include Microsoft 365, the help page doesn’t promise Dictate for your copy, so go straight to the system dictation in the last chapter. If it does, sign in with the subscribed account or ask whoever manages your license.",
        "Suppose the blank document shows Dictate and your report doesn’t, or the button is grayed out in the report. Microsoft’s Word help links a grayed-out button to a read-only document. Check whether the report opened in viewing or read-only mode and ask for editing access if you need it."
      ]
    },
    {
      label: "Silent",
      title: "If Dictate is there but no text arrives",
      body: [
        "Click inside the blank document and choose Dictate. Wait for it to start listening. If nothing arrives, the next check depends on which Word you use.",
        {
          intro: "In Word for the web, Microsoft’s",
          link: "https://support.microsoft.com/en-us/office/if-dictation-in-office-isn-t-working",
          label: "dictation troubleshooting page",
          outro: " says to make sure no other application is using the microphone, refresh the page, select Dictate again and give the browser permission to use the microphone. The browser itself also needs microphone access from the operating system. On a Mac, turn it on for the browser under Privacy & Security → Microphone, as described below. On Windows, check the switches in the Windows microphone access guide linked below, including the one for desktop apps."
        },
        {
          intro: "In installed Word on a Mac, choose Apple menu → System Settings → Privacy & Security → Microphone and turn access on for Word. Apple describes this in",
          link: "https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac",
          label: "Control access to the microphone on Mac",
          outro: ". Then check that your microphone is selected as the sound input."
        },
        { intro: "On Windows, both installed Word and your browser count as desktop apps. Check the switches in the", storyId: "A080", label: "Windows microphone access guide", outro: ", including the one for desktop apps." },
        "In both versions, the gear icon in the Dictate toolbar shows the spoken language and the microphone Word is using. Match the language to your speech and pick the microphone you’re talking into."
      ]
    },
    {
      label: "Test paragraph",
      title: "Prove the words land in the document",
      body: [
        "In the blank document, start Dictate. Say “The copper roof is finished” and stop. Change “copper” to “slate” by hand. If you can, the words are in the document body and Word Dictate works for this account.",
        {
          intro: "If Dictate is still missing or silent, use the system dictation in the same paragraph. On a Mac, turn on Dictation under System Settings → Keyboard, click in the document and choose Edit → Start Dictation. On Windows 10 or 11, click in the document and press Win + H. Microsoft describes",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "Windows voice typing",
          outro: " and Apple describes Mac Dictation. Both need microphone access from the operating system, the same switches as in the previous chapter."
        },
        {
          intro: "Apple’s",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation guide",
          outro: " lists the Microphone key, the Dictation shortcut and Edit → Start Dictation as ways to start."
        },
        "A separate dictation app is another route if Word is your main editor and Dictate isn’t part of your plan. Sensay runs on macOS 13 or later and on Windows 10 and 11 on x64. Click in the Word paragraph, hold the recording shortcut, say the copper roof line and release. The text is inserted at the cursor. Hosted recognition needs internet access.",
        "For a support request, give your operating system, the Word version (web with the browser name, or installed with the product name), your subscription type, edit mode, microphone status and which of the two documents failed. Include the exact error text after removing private details."
      ]
    }
  ],
  cta: [
    "Compare the",
    "two roofs.",
    "Try the line in a disposable copy of the report. Record whether the word you can edit is in the document body or somewhere else."
  ],
  related: [
    "A022",
    "A186"
  ]
};
