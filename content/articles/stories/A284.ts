import type { StorySource } from "./types";

export const story284: StorySource = {
  id: "A284",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Subtitles",
  headline: [
    "SRT or WebVTT?",
    "Choose for the player"
  ],
  summary: "For a native HTML video text track, supply WebVTT. If a publisher asks for SubRip, send a plain UTF-8 SRT file. Export both from the same corrected timeline and preview a cue in each destination.",
  cover: {
    type: "comparison",
    title: "One cue in two formats",
    criterion: "Check",
    options: [
      {
        label: "SubRip (.srt)"
      },
      {
        label: "WebVTT (.vtt)"
      }
    ],
    rows: [
      {
        label: "Destination",
        values: [
          "Publisher requesting SRT",
          "HTML video track"
        ]
      },
      {
        label: "First line",
        values: [
          "Cue number 1",
          "WEBVTT, then a blank line"
        ]
      },
      {
        label: "Start time",
        values: [
          "00:00:04,250",
          "00:00:04.250"
        ]
      },
      {
        label: "End time",
        values: [
          "00:00:06,000",
          "00:00:06.000"
        ]
      }
    ]
  },
  lead: "The caption belongs on screen when the red kite comes into view. The editor wants a file for upload and the developer wants one for the website. You have already fixed “cat” to “kite” once.",
  chapters: [
    {
      label: "The upload",
      title: "Start with the recipient",
      body: [
        {
          intro: "For this handoff the publisher asks for",
          link: "https://loc.gov/preservation/digital/formats/fdd/fdd000569.shtml",
          label: "SubRip",
          outro: ". Save the block below as kite.srt in UTF-8. Leave a blank line between numbered cues. "
        },
        {
          intro: "Keep a plain copy for services such as",
          link: "https://support.google.com/youtube/answer/2734698?hl=en",
          label: "YouTube",
          outro: ", which accepts basic SRT and ignores styling in that format."
        },
        {
          label: "Publisher copy",
          template: "1\n00:00:04,250 --> 00:00:06,000\nThere’s the red kite.\n\n2\n00:00:06,500 --> 00:00:08,000\nFollow the string."
        }
      ]
    },
    {
      label: "The website",
      title: "Change the file contents",
      body: [
        {
          intro: "For the site, save this version as kite.vtt in UTF-8. The",
          link: "https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API/Web_Video_Text_Tracks_Format",
          label: "WebVTT header",
          outro: " sits on its own line. The blank line below it matters. Cue identifiers are optional here. Changing the extension alone leaves the wrong header and decimal separators."
        },
        {
          label: "Web copy",
          template: "WEBVTT\n\n00:00:04.250 --> 00:00:06.000\nThere’s the red kite.\n\n00:00:06.500 --> 00:00:08.000\nFollow the string."
        }
      ]
    },
    {
      label: "The handoff",
      title: "Play through the gap",
      body: [
        "Ask for a preview with the matching video cut. Turn captions on in each player and start at three seconds. The kite line should appear at 4.25 seconds, clear at six and leave half a second before “Follow the string.”",
        "If both run late by the length of an intro, compare the video versions before changing the cue times. Fix any spelling in the master and export both files again."
      ]
    }
  ],
  cta: [
    "Watch the",
    "half second.",
    "Between the kite and the string, look for a clear screen in both previews."
  ],
  related: [
    "A286",
    "A150"
  ]
};
