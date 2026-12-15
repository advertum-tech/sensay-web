import type { StorySource } from "./types";

export const story216: StorySource = {
  id: "A216",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Technical writing",
  headline: [
    "Describe a diagram aloud",
    "one arrow at a time"
  ],
  summary: "Name the endpoints exactly as drawn. Follow each arrow from tail to tip, saying who sends what to whom. A listener should be able to draw the same connections without guessing what happens inside either box.",
  cover: {
    type: "architecture",
    title: "Checking a theater seat",
    from: {
      label: "Box office",
      detail: "Asks about one seat",
      icon: "desktop"
    },
    to: {
      label: "Seat service",
      detail: "Returns its current status",
      icon: "server"
    },
    request: "Status request for B6",
    response: "B6 is available"
  },
  lead: "Imagine a colleague hearing “It sends B6 over there, and then we’re good.” They draw a ticket coming back. Your diagram shows an availability check.",
  chapters: [
    {
      label: "Labels",
      title: "Start with two nouns",
      body: [
        "Open a note beside the diagram. Copy “Box office” and “Seat service” from the boxes. Look for an arrowhead at the seat service. Dictate “The box office asks the seat service for the status of seat B6.”",
        "Stop and check the seat code. Follow the arrow pointing back. Speak a second sentence with the service as the subject. If the diagram uses an unfamiliar symbol, check the legend before you turn a line into an action. A line with no arrowhead or legend may tell you only that two components are connected.",
        {
          label: "Description for a colleague",
          template: "The box office asks the seat service for the status of seat B6. The seat service tells the box office that B6 is available. The diagram ends at that reply."
        }
      ]
    },
    {
      label: "Reconstruction",
      title: "Ask your listener to draw the return trip",
      body: [
        "Have someone sketch the exchange using only the note. There should be two boxes and two arrows pointing in opposite directions. The message on the way back must say which seat is free. If they add a ticket, ask which verb suggested a purchase.",
        "An unlabeled return arrow changes the description. You can still say that the service responds. Leave the contents of the response open. Even a labeled availability reply gives you no evidence of a reservation."
      ]
    }
  ],
  cta: [
    "Erase an",
    "arrowhead.",
    "Imagine the line has no direction or legend. Mark the sender as unknown wherever the drawing no longer tells you who initiates the exchange."
  ],
  related: [
    "A215",
    "A223"
  ]
};
