import type { StorySource } from "./types";

export const story117: StorySource = {
  id: "A117",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux sandboxes",
  headline: [
    "Can you dictate into",
    "a sandboxed Linux editor?"
  ],
  summary: "Often you can, provided the editor accepts the desktop’s input method. Test the same phrase in an ordinary editor and the sandboxed one. A dictation tool running inside a container has its own audio and session access requirements.",
  cover: {
    type: "architecture",
    title: "A host app offering text to a sandboxed editor",
    from: {
      label: "Host dictation app",
      detail: "Has a transcript and offers it through the desktop clipboard.",
      icon: "desktop"
    },
    to: {
      label: "Isolated editor",
      detail: "Uses the permitted desktop channel to request text after Paste.",
      icon: "server"
    },
    request: "Offer a text format through the desktop",
    response: "A request for that format if the editor accepts the paste"
  },
  lead: "Your voice tool runs on the desktop. Your notes app came as a Flatpak. When a sentence goes missing, which of the two would need microphone access?",
  chapters: [
    {
      label: "On the host",
      title: "Keep the listener in one place",
      body: [
        "If the desktop tool records your voice and supplies finished text, the editor only needs a way to receive the words. Giving the editor a microphone won’t fix a failed paste.",
        "Open a regular local text editor and a disposable document in the isolated editor. Confirm that each accepts a typed letter. Use the same host tool to dictate “Stone bridge” once in each, waiting for each result before switching. Check the corresponding transcripts if available."
      ]
    },
    {
      label: "At the boundary",
      title: "Try the editor’s own Paste command",
      body: [
        "Suppose the host editor gets “Stone bridge” and the isolated one stays blank despite a fresh transcript. Copy the harmless phrase from your first editor and use Edit → Paste in the isolated one. If it arrives, you have a permitted manual route for this test. Check the dictation tool’s shortcut and delivery method next.",
        "If Paste fails too, check the document mode and the editor’s supported clipboard integration. The two apps may differ in other ways. One comparison won’t establish that isolation caused the failure."
      ]
    },
    {
      label: "Inside a container",
      title: "Find the process that needs sound",
      body: [
        "If the recognizer itself runs inside a container and captures live speech, check whether it can reach the audio service. A command-line tool can produce text inside the container with no connection to the graphical session that holds the editor.",
        {
          intro: "For Flatpak apps the",
          link: "https://docs.flatpak.org/en/latest/sandbox-permissions.html",
          label: "permission reference",
          outro: " separates audio, display and session bus access. Check the package’s documented requirements. Keep unrelated device and bus access closed. This example uses a Flatpak editor with a separate host dictation tool."
        }
      ]
    }
  ],
  cta: [
    "Locate the",
    "bridge.",
    "Write down the first place “Stone bridge” disappears — speech result, automatic insertion or the editor’s own paste."
  ],
  related: [
    "A105",
    "A114"
  ]
};
