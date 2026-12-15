import type { StorySource } from "./types";

export const story288: StorySource = {
  id: "A288",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Screen recordings",
  headline: [
    "Transcribe a screen recording",
    "with narration and app sounds"
  ],
  summary: "Listen to each available audio track before choosing one for transcription. Match the spoken instructions to visible events on the original timeline. If you hear only app sounds or silence, describe the screen separately and leave missing narration explicit.",
  cover: {
    type: "decision-tree",
    title: "After checking every available track",
    question: "Can you hear a presenter speaking?",
    yes: {
      label: "Transcribe the voice",
      detail: "Choose the narration track or a clear mix. Verify the words against the screen."
    },
    no: {
      label: "Describe the picture",
      detail: "With only system audio, note meaningful sounds. With silence, log visible steps and look for another recording."
    }
  },
  lead: "A chime sounds at 00:24. A green check appears a second later. Did the presenter say the upload was finished, or did you infer that from the icon?",
  chapters: [
    {
      label: "Tracks",
      title: "Find the presenter",
      body: [
        {
          intro: "Suppose the file is capture.mp4. With",
          link: "https://docs.videolan.me/vlc-user/desktop/3.0/en/gettingstarted/desktopoverview/windows_and_linux/menu_bar.html",
          label: "VLC 3 on Windows or Linux",
          outro: ", open the Audio menu and try each available audio track over the same passage. Check another section where you expect speech. If every track is silent, check mute and output with a known recording."
        },
        {
          intro: "In our example, the first audio stream contains the chime and the second carries the microphone. Use the first command below to list audio streams in file order. The printed indexes can include skipped video streams. Count audio rows from zero. The second command selects the second audio stream with",
          link: "https://ffmpeg.org/ffmpeg.html",
          label: "FFmpeg",
          outro: " in a fresh working folder. Audio stream numbering here begins at zero."
        },
        {
          label: "List audio streams",
          template: "ffprobe -v error -select_streams a -show_entries stream=index -of csv capture.mp4"
        },
        {
          label: "Extract the second audio stream",
          template: "ffmpeg -n -i capture.mp4 -map 0:a:1 -vn -ac 1 -ar 16000 -c:a pcm_s16le narration.wav"
        },
        "Listen to narration.wav before using it. If the file contains only one mixed stream, use 0:a:0 and mark any words masked by sounds as unclear. With no audio stream, skip extraction and check the original project for a separate microphone recording."
      ]
    },
    {
      label: "Timeline",
      title: "Label what you saw and heard",
      body: [
        {
          intro: "For a permitted file use",
          storyId: "A050",
          label: "a file transcription tool",
          outro: " on the speech copy. Match an early phrase and a late one to the original video before trusting elapsed times. A track can begin later than the picture."
        },
        {
          label: "Screen log · Edited by hand",
          template: "00:22 Narrator — Choose Upload.\n00:23 Screen — Pointer clicks Upload.\n00:24 App audio — Chime.\n00:25 Screen — Green check appears beside the filename."
        },
        "If there’s no voice, omit the narrator line and mark “No audible commentary.” If the recording is silent, omit the chime too. You can still describe the button and check mark, but the speaker’s explanation remains unknown."
      ]
    }
  ],
  cta: [
    "Cover the",
    "picture.",
    "Replay from 00:22. Cross out any words attributed to the presenter that you can establish only by looking at the screen."
  ],
  related: [
    "A236",
    "A281"
  ]
};
