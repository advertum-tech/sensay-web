import type { StorySource } from "./types";

export const desktop: StorySource = {
  id: "A354",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "How dictation works",
  headline: ["Does desktop dictation", "need the internet?"],
  summary: "Sensay Whisper and Sensay Parakeet need internet access. On Mac and Linux, Local needs a reachable speech server. A server on your office network may work during an internet outage and still be unreachable from a train.",
  cover: {
    type: "architecture", title: "Where your words go with hosted recognition",
    from: { icon: "desktop", label: "Your desktop", detail: "Records your voice and inserts the text." },
    to: { icon: "server", label: "Speech service", detail: "Runs the model that turns audio into words." },
    request: "Recorded audio", response: "Recognized text",
  },
  lead: "You’re on a train. The tunnel swallows your connection halfway through a reply. The microphone indicator still moves.",
  chapters: [
    {
      label: "The recording",
      title: "What just worked?",
      body: [
        "The shortcut reached the app. Your laptop picked up sound from the microphone and drew a moving indicator. It can do all three underground.",
        "Now let go of the key. Somewhere, a piece of software has to turn the sound of “I’ll be ten minutes late” into words. Where that software runs determines what happens next.",
        { intro: "With a hosted recognizer, the audio has to reach another computer and the transcript has to travel back. That round trip is part of", storyId: "A420", label: "the wait for text", outro: ". A working microphone tells you very little about the return journey." },
      ],
    },
    {
      label: "The service",
      title: "Where does your speech model run?",
      body: [
        {
          intro: "In Sensay for",
          link: "https://www.sensay.app/facts",
          label: "macOS and Linux",
          outro: ", open Settings and look under Speech service. Check which service is selected before you record.",
        },
        "Sensay Whisper and Sensay Parakeet both send recordings to the Sensay service. Switching between them changes the model. You still need internet access, whether it comes through Wi-Fi, a cable or a phone hotspot.",
        "Local points to a speech server at an address you supply. Selecting it doesn’t install a model. If the server lives on a machine in your office, you may be able to reach it at your desk even when the office loses internet access. On the train, that same machine could be out of reach.",
        {
          intro: "If you run your own service on a Mac, check the",
          storyId: "A049",
          label: "server address in Sensay",
          outro: ". The address tells you which machine gets the first request. Check whether it can finish the job without calling another service.",
        },
        "If you run the speech server on the laptop itself and its model is ready, recognition can happen on that laptop. There’s still a question worth settling before you travel.",
        { quote: "Can this laptop finish the sentence on its own?" },
      ],
    },
    {
      label: "A quick test",
      title: "Try two different sentences",
      body: [
        "Open a local note while you’re online. Dictate “The train leaves at nine.” Check that it appears. When you can safely disconnect, go offline and try “The train leaves at ten.”",
        "If “ten” appears while you’re offline, your setup handled that sentence without internet access. If the app reports a connection error, reconnect and check History. Words that appear only after you reconnect don’t establish that dictation worked offline.",
        { intro: "If you find “ten” in History while the note still says “nine,”", storyId: "A139", label: "recover the missing text", outro: " and check whether your editor accepted the paste." },
      ],
    },
  ],
  cta: ["Before your", "next trip.", "Start with a short sentence online. Check which speech service you’re using before you disconnect."],
  related: ["A355", "A143"],
};
