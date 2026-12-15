import type { StorySource } from "./types";

export const story052: StorySource = {
  id: "A052",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Meeting tools",
  headline: [
    "Choose a transcription tool",
    "for live calls"
  ],
  summary: "For a transcript you can follow during a call, test live transcription in Microsoft Teams. For an editable file after a Zoom call, compare Zoom’s cloud recording transcript. Check speaker labels and who can download the result before you choose.",
  cover: {
    type: "comparison",
    title: "Two ways to capture one meeting",
    criterion: "Check",
    options: [
      {
        label: "Teams live transcription"
      },
      {
        label: "Zoom cloud recording transcript"
      }
    ],
    rows: [
      {
        label: "Join",
        values: [
          "Use the meeting controls in Teams.",
          "Enable cloud recording and Create audio transcript before the call."
        ]
      },
      {
        label: "Timing",
        values: [
          "Start transcription during the meeting.",
          "Record to the cloud and wait for processing."
        ]
      },
      {
        label: "Speakers",
        values: [
          "Check names and timestamps as people talk.",
          "Review speaker labels including unknown speakers afterward."
        ]
      },
      {
        label: "Keep",
        values: [
          "Test viewing and DOCX or VTT download as organizer and participant.",
          "Test viewing and VTT download as host and participant."
        ]
      }
    ]
  },
  lead: "“Sam will bring the samples.” “No, I’ll bring them. Sam has the stands.” A transcript can have perfect spelling and leave the wrong person carrying a box across town.",
  chapters: [
    {
      label: "Before inviting anyone",
      title: "Decide who needs a copy",
      body: [
        "Use two willing testers in separate signed-in accounts, with Sam as organizer or host and Noor as a participant. Have Sam say the first line and Noor the second on both calls. Agree to the transcription and recording exercise in advance. Use only a permitted test meeting. Confirm the plan, admin settings, approved storage and who must be able to download the transcript.",
        {
          intro: "For",
          link: "https://support.microsoft.com/en-us/teams/meetings/start-stop-and-download-live-transcripts-in-microsoft-teams-meetings?trk=article-ssr-frontend-pulse_little-text-block",
          label: "Microsoft Teams",
          outro: ", use a scheduled work meeting. Open More actions and choose Transcribe or the start transcription option in the recording menu. Confirm the spoken language. Look for each name and time during the exchange. Afterward, the organizer can check the meeting chat → Recap → Transcript for a download. An ordinary meeting transcript is stored in the organizer’s OneDrive for Business. Permissions can restrict access."
        }
      ]
    },
    {
      label: "The recording route",
      title: "Run the same exchange in Zoom",
      body: [
        {
          intro: "On an eligible account with cloud recording enabled, confirm",
          link: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064676",
          label: "Create audio transcript",
          outro: " in cloud recording settings. Start recording to the cloud for the practice call and stop after the exchange. This method produces the transcript after processing. It doesn’t provide a live reading test."
        },
        {
          intro: "In the host’s",
          link: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=0064927",
          label: "cloud recording transcript",
          outro: ", check both speakers and download the VTT file. If you see Unknown Speaker, verify the voice before editing the name. Ask the second participant to check access from their own account."
        }
      ]
    },
    {
      label: "The handoff",
      title: "Read only the exported copy",
      body: [
        "For each service, have both people try to view the transcript and then download it. Record the two permissions separately for each account. Find Noor’s correction in each export. A useful copy tells a colleague that Noor brings samples and Sam brings stands. Count a missing correction, an unusable speaker label and a blocked download separately.",
        {
          intro: "Choose Teams for this comparison if reading along is essential. Choose the Zoom route if a post-call record fits and cloud recording is approved. For your own recollection alone, try",
          storyId: "A053",
          label: "a short recap after the call"
        }
      ]
    }
  ],
  cta: [
    "Give the",
    "boxes names.",
    "Use the saved transcript to label both boxes. If a reader has to guess who “I” is, fix the speaker attribution first."
  ],
  related: [
    "A264",
    "A344"
  ]
};
