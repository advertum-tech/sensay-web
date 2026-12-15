import type { StorySource } from "./types";

export const story046: StorySource = {
  id: "A046",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Desktop input",
  headline: [
    "What turns Whisper",
    "into a dictation app?"
  ],
  summary: "Whisper turns speech into text. Typing at your cursor also needs software to capture the microphone, request a transcript and insert the result. Check all three jobs before choosing a desktop setup.",
  cover: {
    type: "architecture",
    title: "One way to use Whisper with a desktop client",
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
          outro: " can point at a compatible speech server you supply. To use Whisper that way, you’d need a server running it and an interface the client understands. Selecting Local alone doesn’t install Whisper."
        },
        "Click on a blank ingredient line. Dictate “a pinch of salt” and finish the take. If the correct words appear in the client’s history but the recipe stays empty, you’ve seen a transcript. Check the target field and insertion permissions before changing models."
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
