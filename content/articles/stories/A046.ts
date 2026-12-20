import type { StorySource } from "./types";

export const story046: StorySource = {
  id: "A046",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-20T16:30:00Z",
  topic: "Desktop input",
  headline: [
    "What turns Whisper",
    "into a dictation app?"
  ],
  summary: "Whisper turns speech into text. Typing at your cursor also needs software to capture the microphone, request a transcript and insert the result. On Windows, a client like Handy can download a Whisper model and type into Notepad; check that the words land in the field, not only in the client’s history.",
  cover: {
    type: "architecture",
    title: "Server route: a desktop client sends audio to a Whisper server",
    from: {
      label: "Desktop app",
      detail: "Records your words and handles insertion.",
      icon: "desktop"
    },
    to: {
      label: "Whisper server",
      detail: "Runs the model and returns its transcript.",
      icon: "server"
    },
    request: "Recorded speech",
    response: "Recognized text"
  },
  lead: "The recipe is open, your hands are covered in flour and the computer has just produced a perfect transcript in a terminal window. The ingredients list still says nothing about salt.",
  chapters: [
    {
      label: "The missing piece",
      title: "Read the last line of the setup guide",
      body: [
        {
          intro: "If the instructions end with an audio file and a transcript, you have a way to recognize speech. The",
          link: "https://github.com/openai/whisper",
          label: "Whisper project",
          outro: " includes a command-line tool for that job. For dictation, look for a desktop client that can listen on demand and enter the returned words where you’re working."
        },
        {
          figure: {
            type: "flowchart",
            title: "From the model to your recipe",
            steps: [
              {
                label: "Recognize",
                detail: "The model produces words from speech."
              },
              {
                label: "Return",
                detail: "The client receives the transcript."
              },
              {
                label: "Insert",
                detail: "The client tries to enter it in the active field."
              },
              {
                label: "Check",
                detail: "Check that the words arrived without manual pasting and you can edit them."
              }
            ]
          }
        }
      ]
    },
    {
      label: "The client",
      title: "Ask where the model lives",
      body: [
        {
          intro: "A client could run a model on your machine or send audio to a server. For instance,",
          link: "https://www.sensay.app/facts",
          label: "Sensay on macOS and Linux",
          outro: " can point at a compatible speech server you supply. To use Whisper that way, you’d need a server running it and an interface the client understands. Selecting Local in Sensay doesn’t install Whisper. On Windows, the next chapter shows a route that needs no server."
        },
        "Once a client is installed, click on a blank ingredient line. Dictate “a pinch of salt” and finish the take. If the correct words appear in the client’s history but the recipe stays empty, you’ve seen a transcript. Check the target field and insertion permissions before changing models."
      ]
    },
    {
      label: "Windows route",
      title: "Pick a Whisper model in Handy and type into Notepad",
      body: [
        "If you want Whisper by name on a Windows PC, one route is a desktop client that downloads the model and runs it on your computer. Unlike the server route at the top, you don’t install or run a separate server. Handy is a free, open-source example. We checked its documentation on December 20, 2026, and didn’t install it for this article.",
        {
          intro: "Download the Windows x64 installer from",
          link: "https://handy.computer/download",
          label: "Handy’s download page",
          outro: ". Version 0.10.3 is listed there. Under Windows (x64), choose the .exe installer. On a Windows laptop with an ARM processor, use the Windows (ARM) installer instead. Get it from that page rather than a mirror."
        },
        {
          intro: "On first launch, Handy asks you to pick a model to download. Parakeet V3 is its suggestion, so choose a Whisper model instead if Whisper is the point. The",
          link: "https://handy.computer/docs",
          label: "getting started guide",
          outro: " suggests Whisper Medium for a balance of accuracy and speed, and Whisper Small on a less powerful machine. All models run on your device."
        },
        {
          intro: "Open Handy’s settings and check the",
          link: "https://handy.computer/docs/general",
          label: "Microphone",
          outro: " setting. Handy uses your system’s default input unless you pick a specific microphone. The default shortcut on Windows is Ctrl + Space. Push to talk is the default mode: hold the shortcut to record and release it to stop."
        },
        "Open Notepad and type “Ingredients” on the first line. Click on the empty line below it. Hold Ctrl + Space, say “a pinch of salt” and release. Wait for the line to fill in, then put the cursor between “pinch” and “of” and type a letter. If you can, the words landed in Notepad as editable text.",
        {
          intro: "If Notepad stays empty, open the",
          link: "https://handy.computer/docs/history",
          label: "History tab",
          outro: " in Handy’s settings. Each entry shows the transcribed text and lets you copy it. If “a pinch of salt” is there, recognition worked and only the insertion failed. Copy it into Notepad so you don’t lose it."
        },
        {
          intro: "Then check the",
          link: "https://handy.computer/docs/paste-methods",
          label: "paste method",
          outro: " in Settings → Advanced. Clipboard (Ctrl+V) is the default on Windows. Make sure Notepad was the active window when you released the shortcut, and try the line again before you change models."
        },
        {
          intro: "On a Mac, compare free options for daily writing in",
          storyId: "A077",
          label: "free speech-to-text for Mac",
          outro: "."
        },
        {
          intro: "If your target is a terminal on Linux, see",
          storyId: "A107",
          label: "Linux speech to text from the command line",
          outro: " first, because pasted text there can run as a command."
        },
        "If you don’t need Whisper specifically and only want words at your cursor in Notepad, you don’t have to choose a model at all. Press Windows logo key + H for voice typing, which needs an internet connection. Or install Sensay for Windows 10 or 11 x64, hold the recording shortcut, say “a pinch of salt” and release. The text lands at the cursor, and the recording goes to a hosted speech service over the network."
      ]
    }
  ],
  cta: [
    "Find the",
    "last step.",
    "Make sure you can edit “pinch” in the recipe itself. If you had to paste the line, mark that as a manual step."
  ],
  related: [
    "A049",
    "A365"
  ]
};
