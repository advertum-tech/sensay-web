import type { StorySource } from "./types";

export const story108: StorySource = {
  id: "A108",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Linux audio",
  headline: [
    "Trace a dictation mic",
    "through PipeWire or PulseAudio"
  ],
  summary: "For a Linux app using the PulseAudio interface, check the server connection, the available recording sources and the source used during a take. PipeWire can provide that same interface. A listed mic alone gives no evidence that the app received speech.",
  cover: {
    type: "architecture",
    title: "Where Sensay for Linux 0.2.1 gets audio",
    from: {
      label: "Dictation client",
      detail: "Chooses a source for the next recording through libpulse.",
      icon: "desktop"
    },
    to: {
      label: "Audio server",
      detail: "PulseAudio or a compatible service such as PipeWire’s Pulse server.",
      icon: "server"
    },
    request: "List sources and open a recording stream",
    response: "Source details, then audio samples or an error"
  },
  lead: "You pick a headset in the desktop sound panel. The recorder plays back your voice, but the desk microphone still lights up when you dictate. Both applications can talk to the same audio server and ask it for different inputs.",
  chapters: [
    {
      label: "The server",
      title: "Ask from the same login",
      body: [
        {
          intro: "In a terminal in your desktop session, run pactl info. Look for Server Name and Default Source. A reference to PipeWire in the server name is quite compatible with using pactl.",
          link: "https://docs.pipewire.org/devel/page_module_protocol_pulse.html",
          label: "PipeWire’s Pulse protocol",
          outro: " supports existing PulseAudio clients."
        },
        "If the command is missing, you have a tools question. If it runs but cannot connect, check the session’s PulseAudio-compatible service before changing any speech model. Other apps may still record by another route."
      ]
    },
    {
      label: "The source",
      title: "Watch a take while it’s open",
      body: [
        "Run pactl list short sources. Find the headset by name and note its current index. In the desktop input panel, select that device and confirm the level moves with your voice. Make a short playback test in a recorder using that source.",
        {
          intro: "Open a blank note. In the terminal, run sleep 10 && pactl list source-outputs. Switch back to the note before starting a short test dictation. Keep the mic open past the ten-second mark. Stop and wait for insertion with the note still focused. Then return to the terminal to read the snapshot.",
          link: "https://manpages.debian.org/bookworm/pulseaudio-utils/pactl.1.en.html",
          label: "pactl list source-outputs",
          outro: " shows recording streams. Look for your app’s name and its Source number."
        },
        "Suppose the headset is 42 and the stream says 51. Find 51 in the source list. If it’s the desk mic, select the headset in the app and start a fresh take. If you missed the stream, repeat with the app’s logs or a recording panel open."
      ]
    },
    {
      label: "The limit",
      title: "Prove there was speech",
      body: [
        "Matching numbers establish routing at that instant. Listen to the dictation app’s saved sample if available. A clear “Green headphones” there sends you downstream to recognition or delivery. If you have only a meter reading, say exactly that when asking for help."
      ]
    }
  ],
  cta: [
    "Find the",
    "other number.",
    "Match the app’s active source number to a device name in this session before changing the system default."
  ],
  related: [
    "A116",
    "A130"
  ]
};
