import type { StorySource } from "./types";

export const story355: StorySource = {
  id: "A355",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Offline check",
  headline: [
    "Which speech tools work",
    "without a connection?"
  ],
  summary: "Handy with a downloaded model and whisper.cpp with local model files can recognize speech on the computer. Test the job you need while disconnected, including a fresh launch. A server on your home network can disappear the moment you leave home.",
  cover: {
    type: "comparison",
    title: "What needs to be on the laptop?",
    criterion: "Check",
    options: [
      {
        label: "Handy"
      },
      {
        label: "whisper.cpp CLI"
      }
    ],
    rows: [
      {
        label: "Prepare",
        values: [
          "Install the app and a local model.",
          "Install the executable and save the model file."
        ]
      },
      {
        label: "Restart offline",
        values: [
          "Reopen and check the same model is selected.",
          "Run a new process with the saved model path."
        ]
      },
      {
        label: "Finish",
        values: [
          "Dictate a different number into a local editor and find it there.",
          "Write to a fresh output name and open the new file. No cursor insertion."
        ]
      }
    ]
  },
  lead: "There’s a difference between drafting a paragraph on the train and having a transcript ready to paste when you get off. You may want one of those badly enough to tolerate a little setup at the station.",
  chapters: [
    {
      label: "Before you leave",
      title: "Decide what counts as success",
      body: [
        {
          intro: "In",
          link: "https://github.com/cjpais/Handy",
          label: "Handy",
          outro: ", download a local model. Choose plain transcription without a connected cleanup service. Check the shortcut and microphone access. In a local editor, dictate “The return train leaves from platform six.” Stop, check the number and save the note."
        },
        {
          intro: "For files, install",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " and download a model in advance. With the model named tiny.bin and a short 16 kHz mono PCM recording named station.wav in the working folder, try the command below. Use an English sample for this run."
        },
        {
          label: "Write an editable file",
          template: "whisper-cli -m tiny.bin -l en -f station.wav -otxt -of platform-check"
        }
      ]
    },
    {
      label: "On the train",
      title: "Start again from scratch",
      body: [
        "On a computer you control, finish any sync and quit the app. Disconnect from Wi-Fi, Ethernet and tethering. Reopen Handy, change the spoken number to eight and look for the new sentence. For the file test run the command again with a fresh output name and open the new .txt file.",
        "Write down the last step that worked. A transcript in history and a blank editor suggest an insertion problem. A missing model or a sign-in screen stops you sooner. A failed cloud rewrite can leave perfectly usable raw text."
      ]
    },
    {
      label: "A server at home",
      title: "Check the destination",
      body: [
        {
          intro: "",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s Local setting",
          outro: " on Mac and Linux can point to a compatible service. Check where that service runs. A server on another computer still needs a route to it. Hosted recognition needs a connection. Neither label by itself proves the whole workflow works on a train."
        }
      ]
    }
  ],
  cta: [
    "Find the",
    "new platform.",
    "In Handy, look for eight in the new sentence. With the CLI, check the fresh filename and compare the words with station.wav."
  ],
  related: [
    "A107",
    "A342"
  ]
};
