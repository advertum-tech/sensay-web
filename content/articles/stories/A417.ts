import type { StorySource } from "./types";

export const story417: StorySource = {
  id: "A417",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Inside Sensay",
  headline: [
    "A look at the Sensay rig",
    "that spans two chairs"
  ],
  summary: "The open frame in our workshop photos holds graphics cards for speech recognition. With hosted recognition, your desktop records the phrase and sends it to a service. When the words come back, the desktop still has to put them in the right field.",
  cover: {
    type: "architecture",
    title: "One phrase through hosted recognition",
    from: {
      label: "Your computer",
      detail: "Records the phrase and handles insertion.",
      icon: "desktop"
    },
    to: {
      label: "Speech service",
      detail: "Turns the recording into a transcript.",
      icon: "server"
    },
    request: "Recorded audio",
    response: "Recognized text"
  },
  lead: "The first thing I’d ask about this machine is where it lives. The photograph gives a better answer than anyone could have planned. Two chairs sit by the window. There’s just enough room on their seats for a metal frame full of graphics cards.",
  chapters: [
    {
      label: "The frame",
      title: "The part that won’t fit under a key",
      body: [
        {
          image: "/blog/gpu-rig.jpg",
          alt: "An open metal frame with a row of graphics cards spans two black chairs by a window.",
          caption: "A frame from the Sensay workshop. The row of fans faces into the gaps between the cards."
        },
        "Follow the blue cable out to the left. It disappears beyond the edge of the picture. The photo tells you a lot about how tightly the cards sit together and very little about which one, if any, handled the sentence you just dictated.",
        "The other bench gives a different view of the work. On one desk, black leads run between the board and the power supply. The loose graphics cards sit off to the left. At the table an open computer case shares space with a driver, screws and memory modules.",
        {
          image: "/blog/assembly.jpg",
          alt: "An open computer case beside tools and loose memory modules on a workshop table.",
          caption: "The assembly table. The loose parts are easier to distinguish here than in the packed frame."
        },
        "These are different views of the workshop. We can’t trace that particular board from the desk into the frame by the window."
      ]
    },
    {
      label: "The handoff",
      title: "A sentence makes a round trip",
      body: [
        {
          intro: "Try saying “The chairs are by the window” into a blank note. In the",
          link: "https://www.sensay.app/facts",
          label: "hosted dictation workflow",
          outro: ", the desktop captures your voice. The service receives audio. In the Sensay API code, the model named in the request determines which recognizer receives it."
        },
        "The return trip matters just as much. A recognizer can get every word right and the note can still be empty. The app needs a place to insert the result. If you see the phrase in Sensay history on macOS or Linux, copy it into the note and check which field had focus."
      ]
    },
    {
      label: "The next photograph",
      title: "What a fan can’t tell you",
      body: [
        "A still photograph catches the blades, the cards and the cables. To see GPU activity, switch to the monitoring screen. Each card gets a row of its own. The panel doesn’t identify the frame in the photograph."
      ]
    }
  ],
  cta: [
    "Trace one",
    "short sentence.",
    "Point to the step on the diagram that requires the right text field. A service can return “chairs” without ever seeing where you wanted the word to go in the note."
  ],
  related: [
    "A418",
    "A419"
  ]
};
