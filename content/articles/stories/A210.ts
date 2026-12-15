import type { StorySource } from "./types";

export const story210: StorySource = {
  id: "A210",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Photo collections",
  headline: [
    "Dictate a note",
    "about one photo"
  ],
  summary: "Keep the selected frame visible while you describe the detail that caught your eye. Save the caption with the full filename and folder, then reopen the image from that reference. You supply the observation yourself.",
  cover: {
    type: "flowchart",
    title: "Picking a frame for a family album",
    steps: [
      {
        label: "Select one photo",
        detail: "Open Picnic / P1042.jpg beside the note."
      },
      {
        label: "Dictate the detail",
        detail: "“The paper crown is falling over one eye.”"
      },
      {
        label: "Save the caption",
        detail: "Save P1042.txt beside P1042.jpg in Picnic. Include the photo’s name in the note."
      },
      {
        label: "Check the neighbor",
        detail: "In P1043.jpg the crown is already back in place."
      }
    ]
  },
  lead: "Two pictures a second apart. One shows a perfect birthday portrait. In the other a paper crown is slipping down, and you can almost hear the laughter. Which one did you want for the album?",
  chapters: [
    {
      label: "Selection",
      title: "Borrow the filename before speaking",
      body: [
        "Imagine a folder called Picnic. Open P1042.jpg at a size where you can see the eyes. Start a text note alongside the viewer. Copy the full filename into the note and include the folder if you keep notes for several albums together.",
        {
          intro: "In a focused note with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " set up, hold your shortcut, describe what you see and release. Keep the viewer on that frame until the words arrive. You can also type a private memory if you’d prefer to keep it out of a speech service."
        }
      ]
    },
    {
      label: "Caption",
      title: "Separate the picture from the idea",
      body: [
        {
          label: "Album note · Edited by hand",
          template: "Picnic / P1042.jpg\nCaption — The paper crown is falling over one eye.\nAlbum idea — Put this just before the formal portrait."
        },
        "In a plain text editor, save the note as P1042.txt in Picnic. That creates two separate files. If you move or rename the photo, update the reference and move the note with it.",
        {
          intro: "Open P1043.jpg and compare it with the caption. In our example the crown has been straightened. If the note would fit either picture, add the detail that explains your choice. For a public page, consider the picture’s purpose when you write its",
          storyId: "A413",
          label: "alt text"
        }
      ]
    }
  ],
  cta: [
    "Find the",
    "crooked crown.",
    "Close the viewer and use only your saved note to reopen the frame with the crown over one eye."
  ],
  related: [
    "A411",
    "A031"
  ]
};
