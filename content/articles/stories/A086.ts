import type { StorySource } from "./types";

export const story086: StorySource = {
  id: "A086",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Windows RDP",
  headline: [
    "Where should dictation run",
    "in Remote Desktop?"
  ],
  summary: "If clipboard transfer is allowed, dictate in a local editor and paste checked text into the remote session. If the remote app must receive sound, use permitted microphone redirection and start dictation inside the session. Each route can involve a separate speech service.",
  cover: {
    type: "architecture",
    title: "When the remote app needs sound",
    from: {
      label: "Windows PC",
      detail: "Microphone and Remote Desktop client",
      icon: "desktop"
    },
    to: {
      label: "Remote Windows session",
      detail: "Recording input and dictation app",
      icon: "server"
    },
    request: "Redirected microphone audio",
    response: "Updated screen with the draft"
  },
  lead: "The shipping terminal is in another building. You can already type a carton number into it from your laptop. Hearing the remote application beep tells you about playback in one direction. The microphone travels the other way.",
  chapters: [
    {
      label: "The text route",
      title: "Send the checked line",
      body: [
        {
          intro: "On the local Windows PC, open Notepad outside the remote window. With an internet connection and a focused line, use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows + H",
          outro: " to dictate “Carton seven”. Stop and check the number. This route uses Microsoft’s online speech recognition, even though you started it locally."
        },
        "If policy allows clipboard sharing, copy the line. In a blank remote note paste it once and check that it appears there. The clipboard can share more than this sentence. Follow your organization’s rules for both machines.",
        {
          figure: {
            type: "comparison",
            title: "Two routes into a remote note",
            criterion: "Check",
            options: [
              {
                label: "Local draft"
              },
              {
                label: "Remote dictation"
              }
            ],
            rows: [
              {
                label: "Starts in",
                values: [
                  "A local editor",
                  "A remote editor"
                ]
              },
              {
                label: "Crosses RDP",
                values: [
                  "Clipboard text when pasted",
                  "Live microphone audio"
                ]
              },
              {
                label: "First check",
                values: [
                  "Paste a harmless word",
                  "Watch the remote input meter"
                ]
              },
              {
                label: "Service",
                values: [
                  "The local tool’s speech provider",
                  "The remote tool’s speech provider"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      label: "The audio route",
      title: "Look at the remote input",
      body: [
        {
          intro: "In the classic Windows Remote Desktop Connection client, use Show Options → Local Resources → Remote audio → Settings. Under remote audio recording, choose Record from this computer if permitted. Connect again. The",
          link: "https://learn.microsoft.com/azure/virtual-desktop/rdp-properties",
          label: "audio capture setting",
          outro: " can be restricted by the session administrator."
        },
        {
          intro: "Inside the remote desktop, check",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems?nochrome=true",
          label: "System → Sound → Input",
          outro: " while speaking. When the meter responds, focus an empty remote document. Start a supported dictation tool using its on-screen control there. Say “Carton nine” and stop. If the meter stays flat, check the client’s microphone permission and the remote policy first."
        }
      ]
    }
  ],
  cta: [
    "Locate both",
    "carton numbers.",
    "Seven should have a local original. Nine should have been entered by the remote tool. Check which connection carried audio before using real labels."
  ],
  related: [
    "A097",
    "A071"
  ]
};
