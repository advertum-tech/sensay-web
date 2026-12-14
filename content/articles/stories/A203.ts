import type { StorySource } from "./types";

export const dialogue: StorySource = {
  id: "A203",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Writing fiction",
  headline: ["Dictate dialogue", "one voice at a time"],
  summary: "Give each character a short spoken label as you dictate. Start a new paragraph by hand at each change of speaker, then replace the labels with dialogue tags or actions where readers need them.",
  cover: {
    type: "before-after", title: "Three turns in a single breath",
    before: { label: "Spoken draft", text: "Kit did you feed him Sol twice Kit then why is he eating my shoe" },
    after: { label: "Edited by hand", text: "Kit: Did you feed him?\nSol: Twice.\nKit: Then why is he eating my shoe?", highlight: "Sol: Twice." },
  },
  lead: "You can do both voices. You can even do the dog. The trouble starts tomorrow morning, when all three of you sound like a paragraph.",
  chapters: [
    {
      label: "The take",
      title: "Give the quiet character a name",
      body: [
        "A one-word reply is easy to lose. In “Did you feed him twice?” the word “twice” belongs to the question. In this scene it’s Sol’s entire defense.",
        "Open a draft and say the character’s name before each turn, even when you change your voice. Try the exchange above in one take. You’re performing every part yourself. The names are temporary markers you supply.",
        "If the names keep coming out differently, type three labels on separate lines first — Kit, Sol, Kit. Click after each name and dictate that turn. Sol gets a whole line for one word.",
      ],
    },
    {
      label: "The page",
      title: "Let the empty cans identify the speaker",
      body: [
        "Give each turn its own paragraph and add the quotation marks by hand. Before you remove a working label, ask what will tell the reader who’s speaking. Sometimes a physical action can do the job.",
        { label: "The scene without the working labels", template: "“Did you feed him?” Kit asked.\n\nSol held up two empty cans. “Twice.”\n\n“Then why is he eating my shoe?”" },
        "The cans make the answer visible. They also buy Sol a tiny pause before the line. In a two-person exchange, Kit can take the last turn without another tag.",
        { intro: "As you", storyId: "A176", label: "clean up the spoken draft", outro: ", read both parts in the same flat voice. If the exchange stops making sense, put a name or an action back where you lost the speaker." },
      ],
    },
    {
      label: "The third voice",
      title: "Let somebody walk in",
      body: [
        "Try one more line. “Those were the cat’s.” Give it to a third character and see how quickly the pattern breaks.",
        { quote: "From the doorway, Bea said, “Those were the cat’s.”" },
        "Bea needs an introduction. The dog can carry on in silence.",
      ],
    },
  ],
  cta: ["Play", "both parts.", "Read the exchange without changing your voice. Can you still tell who said “Twice”?"],
  related: ["A168", "A029"],
};
