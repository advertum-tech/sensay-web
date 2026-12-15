import type { StorySource } from "./types";

export const story107: StorySource = {
  id: "A107",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Linux terminal",
  headline: [
    "Record speech to a text file",
    "from the Linux command line"
  ],
  summary: "On Linux with PipeWire, record a short WAV using pw-record, then run whisper-cli with text output directed to a file. Open that file in an editor. Keep the recognized sentence out of the shell’s command input.",
  cover: {
    type: "flowchart",
    title: "From microphone to plain text",
    steps: [
      {
        label: "Capture",
        detail: "Record a new mono WAV and stop recording."
      },
      {
        label: "Recognize",
        detail: "Pass the audio filename to whisper-cli with a local model."
      },
      {
        label: "Inspect",
        detail: "Open the .txt file as UTF-8. Compare it with the audio."
      }
    ]
  },
  lead: "A terminal is an awkward home for a sentence that includes “start a new line”. When the cursor is at a shell prompt, what you meant as prose can become input to a program.",
  chapters: [
    {
      label: "The input",
      title: "Record first",
      body: [
        {
          intro: "You’ll need a working PipeWire input,",
          link: "https://docs.pipewire.org/1.4/page_man_pw-cat_1.html",
          label: "pw-record",
          outro: ", whisper-cli from whisper.cpp and a compatible local model. Use a new folder for the exercise and put the downloaded multilingual Tiny model there as tiny.bin. Check that the selected microphone is responding in your desktop sound settings. For each new take choose an unused WAV filename to avoid overwriting the recording. Use that same name after -f below."
        },
        {
          label: "Record one new file",
          template: "pw-record --rate=16000 --channels=1 --format=s16 memo.wav"
        },
        "Say “The café opens before sunrise.” Press Ctrl + C once to finish. Wait for the shell prompt to return. Play memo.wav in a local audio player. If the file is silent or contains the wrong source, fix capture first."
      ]
    },
    {
      label: "The output",
      title: "Give the transcript a filename",
      body: [
        {
          intro: "The following",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " command uses English and creates memo-review.txt. Use a fresh output prefix after -of for another take to protect your first draft."
        },
        {
          label: "Transcribe without entering the words at the prompt",
          template: "whisper-cli -m tiny.bin -l en -f memo.wav -otxt -of memo-review"
        },
        "The program may print progress or text to the terminal. The shell receives the command you entered above. Leave the transcript in the file. Don’t pipe recognized text to a command interpreter or use a typing tool to send it into the prompt."
      ]
    },
    {
      label: "The accents",
      title: "Read the file as text",
      body: [
        "Open memo-review.txt in a plain text editor with UTF-8 selected. If café appears as cafÃ©, check the decoding before changing the transcript. A plain “cafe” can instead be a spelling choice. Compare with your source and edit the accent if needed."
      ]
    }
  ],
  cta: [
    "Close the",
    "terminal window.",
    "Once recognition has finished, reopen memo-review.txt from the file manager. Can you read the entire sentence without entering another command?"
  ],
  related: [
    "A355",
    "A111"
  ]
};
