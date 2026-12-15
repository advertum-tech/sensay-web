import type { StorySource } from "./types";

export const story049: StorySource = {
  id: "A049",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Server setup",
  headline: [
    "Connect Sensay on Mac",
    "to your speech server"
  ],
  summary: "In Sensay for Mac 0.3.1, choose Local under Speech service and enter your server’s base address. The app adds /v1/audio/transcriptions. Check that the server accepts the request and that your test sentence reaches the intended field.",
  cover: {
    type: "flowchart",
    title: "First connection on a Mac",
    steps: [
      {
        label: "Address",
        detail: "Choose Local, enter the base URL and leave the field. Check what was saved."
      },
      {
        label: "Request",
        detail: "Dictate a harmless line. Confirm the expected server received the POST."
      },
      {
        label: "Response",
        detail: "Check for a 2xx JSON response with a text string and valid optional fields."
      },
      {
        label: "Destination",
        detail: "Confirm the line reached your note without manual pasting."
      }
    ]
  },
  lead: "Your server is running and the browser can open its home page. That’s encouraging. It still leaves a question about a different address, a different request and a recording the server hasn’t seen yet.",
  chapters: [
    {
      label: "Compatibility",
      title: "Check the request before connecting",
      body: [
        "This walkthrough assumes you already run an approved speech server. It must accept a multipart POST to /v1/audio/transcriptions with a WAV upload named “file” and response_format set to verbose_json. The Local client leaves out the model and language fields. It has no API key box here. If your server requires those inputs, this setup won’t work as written.",
        {
          figure: {
            type: "architecture",
            title: "A successful Local request",
            from: {
              label: "Sensay on Mac",
              detail: "Adds the transcription path to the saved base URL.",
              icon: "desktop"
            },
            to: {
              label: "Your service",
              detail: "Accepts the upload and produces a transcript.",
              icon: "server"
            },
            request: "WAV file and format request",
            response: "JSON containing text"
          }
        }
      ]
    },
    {
      label: "Settings",
      title: "Give the client just the base",
      body: [
        "In Settings, find Speech service, choose Local and edit the address beside it. For a service listening on this Mac at port 9410, the base could be http://127.0.0.1:9410. Use the actual address of your service. For a separate machine use its approved HTTPS address. Leave the field and verify the value stayed put.",
        "If you include the transcription path in the base, the client can append it twice. A request to that doubled path is a reason to fix the address before investigating audio."
      ]
    },
    {
      label: "First take",
      title: "Follow one request",
      body: [
        "In a blank note, hold your shortcut, say “The kite is yellow” and release. Match the time and path to a request on your server. Look for a 2xx response with a JSON object containing a string named “text.” Plain text won’t work. You can omit “duration” and “language” or set either to null. Otherwise duration must be a number and language a string. A quoted duration like “1.2” can make the whole response fail.",
        "If the correct words appear in History but the note stays empty, check focus and insertion permissions. If your server never saw the request, recheck Local, the saved address and whether the Mac can reach it."
      ]
    }
  ],
  cta: [
    "Change the",
    "color.",
    "Repeat with “green.” Look for a new request and the new word in your note. A previous history entry can’t confirm this take."
  ],
  related: [
    "A046",
    "A353"
  ]
};
