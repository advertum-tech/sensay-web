import type { StorySource } from "./types";

export const story099: StorySource = {
  id: "A099",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Linux downloads",
  headline: [
    "Run a dictation AppImage",
    "on Linux"
  ],
  summary: "Verify the source and architecture, keep the AppImage in a stable folder and allow that file to run. Launch it from a terminal to see any errors. Sensay 0.2.1 also has a setup step for device access. An executable file can still lack permission to use a recording key.",
  cover: {
    type: "flowchart",
    title: "Getting a verified Sensay AppImage ready",
    steps: [
      {
        label: "File",
        detail: "Match the installed architecture. Keep the approved file in its final location."
      },
      {
        label: "Permission",
        detail: "Make that file executable as your normal user."
      },
      {
        label: "Setup",
        detail: "Use Sensay’s setup command. A missing device rule needs administrator approval."
      },
      {
        label: "Launch",
        detail: "Check the startup message in Terminal. A window needn’t open. Resolve FUSE or library errors first."
      }
    ]
  },
  lead: "You double-click a download and nothing appears. The most useful thing you can do next is give the program somewhere to explain what happened.",
  chapters: [
    {
      label: "One file",
      title: "Keep the path stable",
      body: [
        {
          intro: "These examples use the x86_64 file from the",
          link: "https://www.sensay.app/download",
          label: "Sensay Linux downloads",
          outro: ". Confirm the file with the publisher or your administrator first. If you have a compatible ARM64 system, substitute Sensay-0.2.1-aarch64.AppImage in every command below. For an unknown architecture, check the package guide before going further."
        },
        "Keep the verified file in its own permanent folder. Setup can create a menu entry pointing there. Open a terminal in that folder and run ls to check the exact name."
      ]
    },
    {
      label: "Two commands",
      title: "Allow execution and run setup",
      body: [
        "For this x86_64 example, run chmod u+x Sensay-0.2.1-x86_64.AppImage",
        {
          intro: "This gives the owner permission to execute that file. See the",
          link: "https://docs.appimage.org/introduction/quickstart.html",
          label: "AppImage quickstart",
          outro: ". If the location forbids execution, ask for an approved location."
        },
        "Run ./Sensay-0.2.1-x86_64.AppImage setup as your own user. Sensay needs access to keyboard devices for shortcuts and uses virtual input on some desktops. A missing device rule requires administrator approval. Stop if that access is inappropriate or you can’t verify a prompt."
      ]
    },
    {
      label: "The launch",
      title: "Read the first error",
      body: [
        {
          intro: "Once setup succeeds, run ./Sensay-0.2.1-x86_64.AppImage in the same folder. If either invocation reports a FUSE problem, consult the",
          link: "https://docs.appimage.org/user-guide/troubleshooting/fuse.html",
          label: "AppImage FUSE guide",
          outro: " for your distribution. For a missing library, save its exact name and check the distribution’s supported packages. Avoid guessing from another distribution’s command."
        },
        "On a first launch without arguments, Sensay runs in the background without opening a window. Look for “Sensay 0.2.1 started, pid” followed by a number in Terminal and check that the process stays running. If a copy is already running, another launch can open History instead.",
        "To open Settings, use another terminal in the same folder and run ./Sensay-0.2.1-x86_64.AppImage settings with your matching filename. Follow any desktop login instructions. Check the microphone, shortcut and service, then hold the activation key in a plain editor and say “Menu entry works.” Release and look for the line. A running process with a silent shortcut has already passed the launch test."
      ]
    }
  ],
  cta: [
    "Try the",
    "saved path.",
    "Closing Settings leaves Sensay running. To repeat the launch, press Ctrl + C in the terminal running the Sensay process, wait for the prompt and run the same file again."
  ],
  related: [
    "A098",
    "A110"
  ]
};
