import type { StorySource } from "./types";

export const story424: StorySource = {
  id: "A424",
  status: "published",
  publishedAt: "2026-12-19T20:10:00Z",
  topic: "Choosing an app",
  headline: ["Typeless or Wispr Flow?", "Test one corrected sentence first"],
  summary: "Both apps clean up your speech by default. Choose Wispr Flow if you sometimes need to set how much it edits, down to a raw transcript; its Linux app runs on x86_64 only. Typeless’s help pages describe no raw setting. Before you switch, dictate one sentence with a corrected amount and a “can’t”, and check that only the final amount and the refusal remain.",
  cover: {
    type: "comparison", title: "Typeless and Wispr Flow, checked December 19, 2026",
    criterion: "What you need to know",
    options: [{ label: "Typeless" }, { label: "Wispr Flow" }],
    rows: [
      {
        label: "Desktop apps",
        values: [
          "macOS on Apple silicon or Intel, Windows, Linux. The pages we read name no Linux processor types.",
          "macOS 12 or later, Windows 10/11 on x64, Linux on x86_64 only.",
        ],
      },
      {
        label: "How much it edits",
        values: [
          "Returns polished text and keeps your final intended message. The help pages we read describe no raw-transcript setting.",
          "Auto Cleanup: None pastes the raw transcript. Light, the default, removes fillers and fixes grammar. Medium also rewords.",
        ],
      },
      {
        label: "Your word list",
        values: [
          "Add words or import a CSV on desktop. Words you correct after dictating are added automatically.",
          "Add words and misspelling fixes. Import a CSV of up to 1,000 items on Mac and Windows.",
        ],
      },
      {
        label: "Free use",
        values: [
          "2,000 words a week. New users get a 3-day Pro trial.",
          "A weekly allowance shown in the app. Flow slows down near it and blocks new dictations past it until the reset.",
        ],
      },
      {
        label: "Pro price",
        values: [
          "$12 a month billed yearly, $30 billed monthly.",
          "$15 a month or $144 a year.",
        ],
      },
      {
        label: "Where speech goes",
        values: [
          "Transcribed in the cloud. Voice audio isn’t stored. History stays on your device unless you turn on sync.",
          "Transcription always happens in the cloud.",
        ],
      },
    ],
  },
  coverPlacement: "afterFirstChapter",
  lead: "Imagine you lead billing support and dictate quick notes to the colleague who handles Priya’s account. Halfway through a sentence you catch a wrong refund amount and correct yourself out loud. An app that cleans up speech should keep the second amount, drop the first and leave “can’t” alone.",
  chapters: [
    {
      label: "Two kinds of cleanup",
      title: "What happens to a correction you say out loud?",
      body: [
        { intro: "Typeless’s", link: "https://www.typeless.com/", label: "feature list", outro: " says it recognizes when you correct yourself mid-sentence and keeps only your final intended message." },
        { intro: "Its", link: "https://www.typeless.com/help/quickstart/dictate", label: "Dictate mode", outro: " puts polished writing where you began dictating. You don’t get a separate unedited version in the field." },
        { intro: "You can turn off", link: "https://www.typeless.com/help/quickstart/personalization", label: "Typeless Personalization", outro: ". Typeless then stops learning your writing style and switches to non-personalized phrasing. The help pages we read don’t describe a setting that inserts your words unedited." },
        { intro: "Wispr Flow lets you choose a level in", link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation", label: "Auto Cleanup", outro: " on Mac and Windows. None pastes the raw transcript, false starts included. Light, used when no level is set, removes filler words and fixes grammar. Medium also rewords for clarity." },
        "Neither publisher says what happens to a number you correct mid-sentence. The test below checks that on your own computer. We read publisher documentation and plan pages on December 19, 2026. We didn’t install or run either app, so the table shows published features, not test results.",
      ],
    },
    {
      label: "The refund test",
      title: "Do $108 and “can’t” survive?",
      body: [
        "Open a new email draft with no recipient, or a blank note. Click in the body. Start dictation in the app you’re trying and say this line at your normal pace, correction included.",
        { quote: "Tell Priya the refund is one hundred eighty dollars, no, one hundred eight dollars, and we can’t waive the late fee." },
        { figure: {
          type: "before-after", title: "Keep $108 and “can’t”",
          before: {
            label: "Said out loud",
            text: "Tell Priya the refund is one hundred eighty dollars, no, one hundred eight dollars, and we can’t waive the late fee.",
            highlight: "one hundred eighty dollars, no,",
          },
          after: {
            label: "Edited by hand",
            text: "Tell Priya the refund is $108, and we can’t waive the late fee.",
            highlight: "$108",
          },
        } },
        "Read the result before you do anything else. It passes only if both checks hold.",
        "One amount. You should see $108 or “one hundred eight dollars” and nothing else. If $180 is still there, or both numbers are, the cleanup missed your correction.",
        "The refusal. You should see “can’t” or “cannot” before “waive”. “We can waive the late fee” reads cleanly and promises Priya the opposite.",
        "Run the line once in Typeless and once in Flow at Light. A tidier sentence that lost “can’t” is a fail, however good it sounds.",
        "If Flow fails at Light, you can try Medium, but Medium also rewords. Run both orders of the line at Medium and reread every word that changed, not just the amount. If one order fails, Medium isn’t the fix.",
        "Now swap the order: say “one hundred eight dollars, no, one hundred eighty dollars”. The right answer becomes $180. An app that passes both orders follows your correction. It isn’t just keeping the first or the larger number.",
        "If both apps pass, the test doesn’t decide for you. Choose on the table: whether every computer you use is supported, the price, and whether you’ll ever want the raw transcript. Only Flow documents a raw setting. If both fail, use a raw setting and delete the false start yourself.",
        { intro: "If a result looks wrong and you aren’t sure what you said, open", link: "https://www.typeless.com/help/quickstart/history-and-dictionary", label: "Typeless History", outro: ". On desktop you can download the original audio, or retry the dictation with the same audio." },
        { intro: "For other changes cleanup can make to a sentence, see", storyId: "A238", label: "what AI dictation can change", outro: "." },
      ],
    },
    {
      label: "Your word list",
      title: "Can you bring your dictionary along?",
      body: [
        "Flow’s dictionary help page describes import but not export. Before you switch, open Dictionary in Flow and copy your entries into a spreadsheet by hand. Put one per row in a single column, with no header, and save it as CSV. For a misspelling fix, keep only the correct spelling.",
        { intro: "Flow’s", link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary", label: "dictionary import", outro: " on Mac and Windows takes one .csv file of up to 1,000 items. One column holds a word. Two columns hold a misspelling and its correction." },
        { intro: "The", link: "https://www.typeless.com/help/quickstart/history-and-dictionary", label: "Typeless Dictionary", outro: " has Import CSV on desktop. The help page doesn’t describe the columns. Import three rows first and check that they appear under Manually-added. When you correct a word after dictating, Typeless adds your spelling under Auto-added." },
        "Then dictate a sentence that uses one of the imported names and check the spelling in the draft. If it comes out wrong in one app, that app needs more setup before it replaces your current one.",
      ],
    },
    {
      label: "Computers and plans",
      title: "Which app fits your computer and your week?",
      body: [
        { intro: "Flow lists", link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements", label: "Linux on x86_64 PCs only", outro: ", plus macOS 12 or later and Windows 10 or 11 on x64. On an ARM64 Linux machine its install script stops." },
        { intro: "Typeless lists", link: "https://www.typeless.com/help/faqs", label: "macOS on Apple silicon or Intel, Windows and Linux", outro: ". The pages we read don’t name Linux processor types or versions. Check the download for your machine before you plan around it." },
        { intro: "On Free,", link: "https://www.typeless.com/pricing", label: "Typeless", outro: " lists 2,000 words a week and gives new users a 3-day Pro trial. Pro costs $12 a month billed yearly or $30 billed monthly." },
        { intro: "Flow Free has a", link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment", label: "weekly dictation limit", outro: ". Near it, Flow slows down. Past it, new dictations are blocked until the weekly reset." },
        { intro: "Your current", link: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included", label: "Flow limit and words remaining", outro: " appear in the app. Flow Pro costs $15 a month or $144 a year." },
        { intro: "Both send speech to the cloud. Typeless’s", link: "https://www.typeless.com/data-controls", label: "data controls", outro: " say it transcribes in the cloud and doesn’t store your voice audio. History text stays on your device unless you turn on cloud sync." },
        { intro: "Wispr’s", link: "https://wisprflow.ai/data-controls", label: "data controls page", outro: " says Flow’s transcription always happens in the cloud." },
        { figure: {
          type: "decision-tree", title: "Polished by default or your exact words?",
          question: "Do you need to see every word you said before anything is removed?",
          yes: { label: "Use a raw setting", detail: "Set Flow’s Auto Cleanup to None, or use an app that doesn’t rewrite. Delete the false start by hand." },
          no: { label: "Run the refund test", detail: "Say the line in both orders in Typeless and in Flow at Light. Keep the app that passes. If both pass, choose by your computers and price." },
        } },
        { intro: "If you want your exact words in front of you,", link: "https://www.sensay.app/download", label: "Sensay", outro: " runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux on x86_64 and ARM64. Click in the draft, hold the recording shortcut, say the Priya line and release. Sensay inserts the recognized text at the cursor and doesn’t rewrite your style." },
        "Check that both amounts are there as you said them. Then delete “one hundred eighty dollars, no,” yourself. You do the cleanup, so the decision about $108 stays with you.",
        { intro: "Sensay’s", link: "https://www.sensay.app/facts", label: "hosted recognition", outro: " sends the recording to a speech service over the network. The plan list shows 7,000 words a week on Free, and all plans are free during the private beta." },
        { intro: "For more apps beyond these two, see", storyId: "A034", label: "Wispr Flow alternatives", outro: "." },
      ],
    },
  ],
  cta: ["Find the", "$108.", "Dictate the Priya line into a blank draft in the app you’re trying. Pass it only if you see one amount and “can’t”."],
  related: ["A238", "A037"],
};
