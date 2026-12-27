import type { StorySource } from "./types";

export const story425: StorySource = {
  id: "A425",
  status: "published",
  publishedAt: "2026-12-20T16:24:00Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Choosing an app",
  headline: ["MacWhisper alternatives", "for dictation and audio files"],
  summary: "First decide which MacWhisper job you need to replace. For a new sentence typed at your cursor, Superwhisper’s free plan dictates with local Whisper models on macOS 14 or later. For a recording you already have, Superwhisper needs Pro, while MacWhisper takes the file by drag and drop and exports subtitles and documents. Plans and limits checked December 20, 2026.",
  cover: {
    type: "comparison",
    title: "MacWhisper and Superwhisper, checked December 20, 2026",
    criterion: "Check",
    options: [{ label: "MacWhisper" }, { label: "Superwhisper" }],
    rows: [
      {
        label: "Mac requirement",
        values: [
          "Mac app. The pages we read don’t state a minimum macOS. Medium and Large models want more than 8 GB of RAM.",
          "macOS 14 or later. Also runs on Windows 10 and 11.",
        ],
      },
      {
        label: "New sentence in a note",
        values: [
          "Dictation with a shortcut into any text field. Direct download only, not the App Store version.",
          "Hold Right ⌘, speak, release. Pastes at the cursor. Included in Free.",
        ],
      },
      {
        label: "A recording you already have",
        values: [
          "Drag and drop mp3, wav, m4a, ogg, opus, mov or mp4.",
          "Transcribe File… in the menu. Pro only; locked on Free.",
        ],
      },
      {
        label: "Where speech is processed",
        values: [
          "Local models on your Mac. Remote models are optional.",
          "Free uses local Whisper models. The first mode set up uses cloud models.",
        ],
      },
      {
        label: "Export from a file",
        values: [
          ".srt, .vtt, .txt, .md, .pdf, .html and .docx.",
          "The file guide doesn’t list export formats.",
        ],
      },
      {
        label: "Price",
        values: [
          "Free list covers dictation and files. Pro, €64 once, adds Parakeet on M-series Macs and AI features.",
          "Free, or Pro at $8.49 a month, $84.99 a year or $249.99 once.",
        ],
      },
    ],
  },
  lead: "Imagine your landlord walked you through the kitchen repairs while your phone recorded a nine-minute voice memo. Ten minutes later you need to jot down “Ask Dmitri to bring the ladder on Tuesday, not Thursday.” One job starts with a file. The other starts with a blinking cursor. MacWhisper does both, and its alternatives often do only one.",
  chapters: [
    {
      label: "Two jobs",
      title: "Which MacWhisper job are you replacing?",
      body: [
        "Look at what you used MacWhisper for last week. If you held a shortcut and spoke into Notes, Mail or a document, you need dictation. If you dropped a recording into the app and read or exported the transcript, you need file transcription. Many people need both, but the two jobs have different plan limits.",
        {
          figure: {
            type: "decision-tree",
            title: "Start from what you have",
            question: "Is the audio already a file, such as a voice memo or an interview recording?",
            yes: {
              label: "Compare file transcription",
              detail: "Check that the app opens your format and exports what you need. Superwhisper needs Pro for files.",
            },
            no: {
              label: "Compare dictation",
              detail: "Check that the words land at your cursor in the app you write in. Superwhisper Free covers this once you pick a local Whisper model; its first mode uses cloud models.",
            },
          },
        },
        "We checked publisher documentation and plan pages on December 20, 2026. We didn’t install either app for this article. The two checks below use your own memo and your own sentence.",
      ],
    },
    {
      label: "The note",
      title: "Dictate a new sentence into a note",
      body: [
        "Open a blank note and click in it. Say the sentence about the ladder in one take. Then check two words: “Tuesday” must be there, and “not Thursday” must still be there. If the app drops “not,” Dmitri brings the ladder on the wrong day.",
        {
          intro: "In MacWhisper, dictation is available only in the",
          link: "https://macwhisper.helpscoutdocs.com/article/14-how-to-use-the-dictation-feature",
          label: "version sold on macwhisper.com",
          outro: ", not in the App Store version. Turn it on from the home screen by clicking Dictation, or in Settings → Dictation, and set a keyboard shortcut there. AI cleanup of dictated text needs an active Pro license and your own AI service key."
        },
        {
          intro: "If you bought MacWhisper on the App Store, it’s called Whisper Transcription. MacWhisper’s",
          link: "https://macwhisper.helpscoutdocs.com/article/40-macwhisper-whisper-transcription-difference",
          label: "version comparison",
          outro: " says the direct download is the one that dictates into any text field on your Mac."
        },
        {
          intro: "In Superwhisper, hold Right ⌘ (the default), speak and let go. The",
          link: "https://superwhisper.com/docs/get-started/quickstart.md",
          label: "quickstart",
          outro: " says Superwhisper pastes your words at the cursor. It also sets up your first mode as a Message mode with cloud models."
        },
        {
          intro: "If you want the sentence to stay on your Mac, choose a local Whisper model before the test. Superwhisper’s",
          link: "https://superwhisper.com/docs/billing/plans.md",
          label: "Free plan",
          outro: " includes unlimited dictation with local Whisper models, custom vocabulary and up to two modes without AI processing. New users also get 3,000 words of Pro features before the app falls back to Free."
        },
        "If you only need dictation and don’t mind a hosted speech service, Sensay is another option on macOS 13 or later. Click in the note, hold the recording shortcut, say the sentence and release. The text lands at the cursor. Sensay sends the recording to a speech service over the network and doesn’t transcribe files, so it replaces only this half of MacWhisper. It’s free for a limited time, with no account to create.",
        {
          intro: "For more Superwhisper replacements across Windows, Mac and Linux, see",
          storyId: "A036",
          label: "Superwhisper alternatives",
          outro: "."
        }
      ]
    },
    {
      label: "The file",
      title: "Transcribe the recording you already have",
      body: [
        "Export the voice memo from your phone to your Mac and note its file type. Before you transcribe it, play it and note one detail to look for, such as the minute where the landlord says when the boiler gets replaced.",
        {
          intro: "In MacWhisper, drag the file into the app. The",
          link: "https://www.macwhisper.com/",
          label: "MacWhisper site",
          outro: " lists mp3, wav, m4a, ogg, opus, mov and mp4, and says sensitive content can be processed locally without leaving your Mac. It exports subtitles as .srt and .vtt, and text as .txt, .md, .pdf, .html and .docx."
        },
        {
          intro: "MacWhisper’s",
          link: "https://goodsnooze.gumroad.com/l/macwhisper",
          label: "feature list",
          outro: " warns that the Medium and Large models need more than 8 GB of RAM, and that the Parakeet models are for Pro users on M-series Macs. On an older Intel Mac, start with a short clip."
        },
        {
          intro: "The site’s FAQ has an entry called",
          link: "https://www.macwhisper.com/",
          label: "Compatibility with older versions of macOS",
          outro: ", but its answer wasn’t in the page text we could read. If your Mac runs an older macOS, install the free version and confirm it opens your memo before you buy Pro."
        },
        {
          intro: "In Superwhisper,",
          link: "https://superwhisper.com/docs/get-started/transcribe-files.md",
          label: "file transcription",
          outro: " is a Pro feature. Without Pro, Transcribe File… in the menu shows a lock icon. With Pro, choose the file from the menu bar icon or right-click it in Finder and choose Open With → Superwhisper."
        },
        "The file runs through your active Superwhisper mode, with that mode’s voice model and AI formatting. Switch to a mode without AI processing first if you want the landlord’s words exactly as spoken. The file guide doesn’t list export formats, so check how you’ll get the text out before you pay for a year.",
        "Find the boiler minute in each transcript. If one app wrote the date wrong or merged two speakers into one line, that’s the transcript you’d have to fix before forwarding it.",
        {
          intro: "If you’d rather not install anything for a single file, see",
          storyId: "A050",
          label: "other ways to transcribe an audio file",
          outro: "."
        }
      ]
    },
    {
      label: "Plans",
      title: "What each plan leaves out",
      body: [
        {
          intro: "MacWhisper has a",
          link: "https://www.macwhisper.com/",
          label: "free version and a Pro license",
          outro: " for €64, paid once with lifetime updates."
        },
        {
          intro: "On the",
          link: "https://goodsnooze.gumroad.com/l/macwhisper",
          label: "Gumroad feature list",
          outro: ", system-wide dictation, drag-and-drop transcription and the subtitle and document exports sit in the main list. Pro is described as “All above features” plus extras such as Parakeet models on M-series Macs. AI cleanup of dictation needs Pro and your own AI key."
        },
        {
          intro: "Its",
          link: "https://macwhisper.helpscoutdocs.com/article/39-licensing",
          label: "licensing page",
          outro: " says the personal license is meant for your own devices, with a soft limit of three."
        },
        {
          intro: "Superwhisper Pro costs $8.49 a month, $84.99 a year or $249.99 once, according to its",
          link: "https://superwhisper.com/docs/billing/plans.md",
          label: "plans page",
          outro: ". One license covers unlimited Macs and Windows PCs. Pro adds file transcription, cloud models and AI modes."
        },
        "So if you only dictate, Superwhisper Free may be enough. If you need both jobs in one app on a Mac, the MacWhisper direct download covers both by its feature list, and Superwhisper covers both only with Pro. Count how many recordings you transcribe in a month before you choose a Superwhisper subscription.",
        {
          intro: "If you’re not sure which job a tool is built for, read",
          storyId: "A365",
          label: "dictation vs. transcription",
          outro: " before you buy."
        }
      ]
    }
  ],
  cta: ["Dictate Tuesday’s", "ladder note.", "Say the ladder sentence into a blank note and check that “not Thursday” survived. The voice memo needs a file transcription app such as MacWhisper."],
  related: ["A036", "A050"],
};
