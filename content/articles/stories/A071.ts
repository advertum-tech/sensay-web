import type { StorySource } from "./types";

export const story071: StorySource = {
  id: "A071",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac remote desktop",
  headline: [
    "Dictate from a Mac",
    "into a remote Windows PC"
  ],
  summary: "For a checked sentence, use Mac Dictation in TextEdit and paste the result if clipboard sharing is allowed. To dictate inside Windows instead, give Windows App microphone access on the Mac and allow microphone redirection for the remote PC.",
  cover: {
    type: "architecture",
    title: "A draft that starts in TextEdit",
    from: {
      label: "Mac",
      detail: "Mac Dictation in TextEdit",
      icon: "desktop"
    },
    to: {
      label: "Remote PC",
      detail: "Windows editor with focus",
      icon: "server"
    },
    request: "Approved clipboard text",
    response: "Updated desktop view"
  },
  lead: "The same customer form is open in Safari and in the remote desktop. Both have a blank “Delivery instructions” box. Before speaking, decide which machine should get the words first.",
  chapters: [
    {
      label: "A local sentence",
      title: "Keep the first draft on the Mac",
      body: [
        {
          intro: "Put Windows App in a window so you can see TextEdit beside it. In TextEdit choose",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Edit → Start Dictation",
          outro: ", say “Use the side entrance” and stop. macOS handles this step. Check System Settings → Keyboard → Dictation for how your language is processed."
        },
        "If clipboard transfer is permitted, copy the sentence. Click inside a blank Windows note and use its Edit → Paste command. If that fails, type “sample” in a separate, new TextEdit document on the Mac. Select and copy just that word, then choose Edit → Paste again in the Windows note. If it still doesn’t cross over, check clipboard redirection with your administrator."
      ]
    },
    {
      label: "A remote microphone",
      title: "Put the cursor in Windows",
      body: [
        {
          intro: "For an approved remote voice tool, check System Settings → Privacy & Security →",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac",
          label: "Microphone",
          outro: " on the Mac. Allow Windows App if required. This is separate from permission for a website in Safari."
        },
        {
          intro: "In",
          link: "https://learn.microsoft.com/en-us/windows-app/device-audio-folder-redirection-teams",
          label: "Windows App for macOS",
          outro: ", open Devices. Edit the remote PC with the pencil icon. In Devices & Audio select Microphone, save and reconnect. Inside Windows, watch the Sound input meter while speaking. If the setting is unavailable, check the connection policy."
        },
        "Start the remote tool with its on-screen control in Windows. In a fresh remote note dictate “Ring twice”. The remote tool determines which speech service receives that audio. Leave the local Safari form untouched."
      ]
    }
  ],
  cta: [
    "Compare the",
    "two windows.",
    "The original TextEdit document should still say only “Use the side entrance”. Check for “Ring twice” in the remote note before copying anything into a real form."
  ],
  related: [
    "A086",
    "A087"
  ]
};
