import type { StorySource } from "./types";

export const story036: StorySource = {
  id: "A036",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-20T16:25:00Z",
  topic: "Desktop comparisons",
  headline: [
    "Superwhisper alternatives",
    "on Windows, Mac and Linux"
  ],
  summary: "First check whether Superwhisper itself fits: it needs macOS 14 or later, Windows 10 or 11, or Linux under Wayland with systemd. For a free, open-source app with on-device models on all three systems, try Handy 0.10.3. On Windows 11 without installing anything, try Win + H. Then dictate the same conditional sentence in your editor and check that the condition survives.",
  cover: {
    type: "comparison",
    title: "Superwhisper and Handy, checked December 19, 2026",
    criterion: "Check",
    options: [
      {
        label: "Superwhisper"
      },
      {
        label: "Handy 0.10.3"
      }
    ],
    rows: [
      {
        label: "Systems",
        values: [
          "macOS 14 or later. Windows 10/11 on x64 and ARM64. Linux on x86-64 and ARM under Wayland with systemd.",
          "Mac on Apple silicon and Intel. Windows on x64 and ARM. Linux on x64 and ARM: AppImage, DEB, RPM."
        ]
      },
      {
        label: "Local model",
        values: [
          "Free includes unlimited Whisper models. The first mode it sets up uses cloud models.",
          "Every model runs on your device. Parakeet V3 for English and European languages, Whisper for others."
        ]
      },
      {
        label: "Shortcut",
        values: [
          "Mac: hold Right ⌘, or press Option + Space to start and stop. Windows: hold or tap a hotkey.",
          "Option + Space in the guide. Set your own key in settings. Press again to stop, or release in push-to-talk."
        ]
      },
      {
        label: "Insertion",
        values: [
          "Pastes your words at the cursor.",
          "Pastes at the cursor. Pick clipboard paste, direct input or another method per editor."
        ]
      },
      {
        label: "Rewriting",
        values: [
          "The first mode is Message, which applies AI processing. Voice to text has none.",
          "Plain transcription. AI post-processing is a separate setting that needs a provider and a prompt."
        ]
      }
    ]
  },
  coverPlacement: "afterFirstChapter",
  lead: "“We could waive delivery if they order six.” A customer service rep dictates that as a private suggestion to a manager. Turning it into “We will waive delivery” would make a promise nobody approved. Whatever replaces Superwhisper has to keep “could” and the condition.",
  chapters: [
    {
      label: "Your system",
      title: "Does Superwhisper already run where you work?",
      body: [
        {
          intro: "Superwhisper runs on more than the Mac. Its",
          link: "https://superwhisper.com/docs/get-started/quickstart",
          label: "quickstart",
          outro: " asks for macOS 14 or later or Windows 10 or 11. On Windows it runs on x64 and ARM64 and doesn’t need a GPU."
        },
        {
          intro: "The",
          link: "https://superwhisper.com/linux",
          label: "Linux app",
          outro: " has x86-64 and ARM builds and lists Ubuntu 24.04 or later, Linux Mint 22 or later, Debian 13 or later and Fedora 40 or later. It needs Wayland (Hyprland, KDE Plasma or GNOME) and systemd. On Linux, offline use is free with no word limit, and cloud use is free for 10,000 words every 30 days."
        },
        "Look for an alternative if your Mac runs macOS 13 or earlier, your Linux desktop runs an X11 session, or you want an open-source app. The same applies if you only need plain transcription and would rather not set up modes.",
        "We read publisher documentation and download pages on December 19, 2026. We didn’t install or run these apps. The table lists published features and versions, not test results."
      ]
    },
    {
      label: "Windows 11",
      title: "Try one sentence with Win + H, then Handy",
      body: [
        "For a short internal note on Windows 11, place the cursor in a blank document, press Win + H and wait for Listening. Say the suggestion and stop with the microphone button. This test needs a working mic and permission to use online recognition.",
        {
          intro: "If the note has to stay on this PC, install",
          link: "https://handy.computer/download",
          label: "Handy 0.10.3",
          outro: " for Windows x64 or ARM. On first launch it asks you to pick a model to download, and every model runs on your device."
        },
        {
          intro: "In",
          link: "https://handy.computer/docs",
          label: "Handy’s getting started guide",
          outro: ", Parakeet V3 is recommended for English and European languages, Whisper for wider language support. The guide lists Option + Space for Transcribe. On Windows or Linux, open Handy’s settings, check the Transcribe shortcut and click it to set your own key combination. Then click into the document, press the shortcut, speak and press it again. In push-to-talk mode you release it instead."
        },
        {
          intro: "If you stay with Superwhisper on Windows, its",
          link: "https://superwhisper.com/voice-to-text-windows",
          label: "Windows page",
          outro: " says Parakeet Multilanguage runs on your machine when there’s no Vulkan-capable GPU. You hold or tap a hotkey to dictate."
        },
        {
          intro: "If the main question is how to start and stop a note, compare",
          storyId: "A040",
          label: "Windows voice typing and held shortcuts",
          outro: "."
        }
      ]
    },
    {
      label: "Mac and Linux",
      title: "Pick an option for your Mac or Linux desktop",
      body: [
        {
          intro: "On a Mac, Handy has separate downloads for Apple silicon and Intel. The pages we read don’t state a minimum macOS version, so on macOS 13 open the app once before you plan around it. Its default shortcut is Option + Space, which",
          link: "https://superwhisper.com/docs/get-started/quickstart",
          label: "Superwhisper also uses",
          outro: " to start and stop. If you keep both apps while you compare them, change one shortcut first."
        },
        {
          intro: "For short notes on a Mac with nothing to install, start with Apple Dictation. Compare it with other",
          storyId: "A077",
          label: "free Mac options",
          outro: " if you dictate every day."
        },
        {
          intro: "If you’re leaving MacWhisper and also transcribe recordings, compare",
          storyId: "A425",
          label: "MacWhisper alternatives for dictation and audio files",
          outro: ". Superwhisper needs Pro to transcribe a file."
        },
        {
          intro: "On Linux, Handy offers AppImage, DEB and RPM packages for x64 and ARM. Its",
          link: "https://github.com/cjpais/Handy",
          label: "README",
          outro: " names the typing tool for each display server: xdotool for X11 and wtype for Wayland. Run echo $XDG_SESSION_TYPE in a terminal to see which one you have, then install the matching tool before the first test."
        },
        {
          intro: "If text appears in some editors but not others, change Handy’s",
          link: "https://handy.computer/docs/paste-methods",
          label: "paste method",
          outro: ". The options include clipboard paste, Ctrl+Shift+V, Shift+Insert and direct input."
        },
        {
          intro: "If you want to bind your own start and stop commands on Linux, read about nerd-dictation and other",
          storyId: "A112",
          label: "open-source dictation apps",
          outro: ". Check each app’s license and model terms separately."
        },
        {
          intro: "If a hosted speech service is acceptable,",
          link: "https://www.sensay.app/download",
          label: "Sensay",
          outro: " runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux on x86_64 and ARM64. Hold the recording shortcut, speak and release. The text is inserted at the cursor without a style rewrite. Insertion depends on the active field and system permissions."
        },
        {
          intro: "Sensay doesn’t include a local model. Its",
          link: "https://www.sensay.app/facts",
          label: "hosted recognition",
          outro: " sends the recording to a speech service over the network, so it doesn’t meet a requirement for on-device recognition. On Mac and Linux, the Local setting takes the address of a speech server you run yourself."
        },
        {
          intro: "On Linux, whichever app you pick, check",
          storyId: "A035",
          label: "insertion under your desktop session",
          outro: " before you rely on it."
        }
      ]
    },
    {
      label: "The test",
      title: "Does “could” survive in every app?",
      body: [
        "Open the editor you actually use and make a blank document. Say the suggestion once in each app you’re considering. Keep the outputs side by side.",
        { quote: "We could waive delivery if they order six." },
        "Underline “could” and “if they order six” in each copy. A polished sentence that loses either fails this task. Record the app version, the model and the mode next to each result.",
        {
          intro: "In Superwhisper, run the same line in a",
          link: "https://superwhisper.com/docs/modes/built-in",
          label: "Voice to text mode",
          outro: " as well as your usual mode. Voice to text has no AI processing, so a change that appears only in the other mode came from the rewriting step."
        },
        {
          intro: "Handy’s",
          link: "https://handy.computer/docs/post-processing",
          label: "post-processing",
          outro: " has to be enabled with a provider, an API key, a model and a prompt. Test plain transcription first. A local speech model answers where recognition runs. A cloud provider for rewriting sends the text elsewhere."
        },
        "When the note goes to a colleague for a decision, preserving the condition can be the whole job. If you also expect a formatted customer reply, test that as a second deliverable."
      ]
    }
  ],
  cta: [
    "Keep the",
    "condition.",
    "Read each draft as the customer. Could any of them be mistaken for an unconditional offer? Keep it out of the outbox until the wording is clear."
  ],
  related: [
    "A355",
    "A360"
  ]
};
