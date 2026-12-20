import type { StorySource } from "./types";

export const story052: StorySource = {
  id: "A052",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-20T17:11:00Z",
  topic: "Meeting tools",
  headline: [
    "Choose a transcription tool",
    "for live calls"
  ],
  summary: "First decide whether you need your own summary or a record of what everyone said. For your own summary, dictate it after the call with Wispr Flow or another dictation tool; nobody is recorded. For a record with speaker names, test live transcription in Microsoft Teams, Zoom’s cloud recording, Otter or Wispr Notetaker, with everyone’s consent. For a transcript you can follow during a call, test live transcription in Microsoft Teams. For an editable file after a Zoom call, compare Zoom’s cloud recording transcript. Check speaker labels and who can download the result before you choose.",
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
        },
        "Before you test any tool, decide which document you need. Searches for “Wispr Flow vs Granola” mix two different jobs. One is your own summary, in your words. The other is a record of what everyone said, with names.",
        {
          figure: {
            type: "decision-tree",
            title: "Your summary or everyone’s words?",
            question: "Does someone need to see what Sam and Noor actually said, with names attached?",
            yes: {
              label: "Record the conversation",
              detail: "Teams, Zoom, Otter and Wispr Notetaker label speakers. Granola on a Mac separates your lines from everyone else’s, without names. Get everyone’s consent, plus company approval for a bot or desktop capture, and check who can open the transcript.",
            },
            no: {
              label: "Dictate your own summary",
              detail: "After the call, say “Noor brings the samples, Sam brings the stands” into your notes with a dictation tool. Nobody else is recorded.",
            },
          },
        },
        {
          intro: "Wispr Flow’s",
          link: "https://wisprflow.ai/",
          label: "dictation",
          outro: " works anywhere you can type, so it fits the summary route. The same app now includes Wispr Notetaker, and the free plan includes Notetaker with unlimited recording and your last 30 days of meetings. Plans checked December 20, 2026."
        },
        {
          intro: "",
          link: "https://wisprflow.ai/notetaker",
          label: "Wispr Notetaker",
          outro: " captures audio on your Mac, Windows or Linux computer without a bot joining the call. During the meeting it separates you from other speakers, and after the meeting it adds full names using your calendar invite. Wispr warns that participants may not get an automatic notice, and tells you to get everyone’s consent before you record."
        },
        {
          intro: "",
          link: "https://www.granola.ai/",
          label: "Granola",
          outro: " also uses your computer audio, so no bot joins, on Mac and Windows. Notes are private by default and easy to share if you choose."
        },
        {
          intro: "Granola’s",
          link: "https://docs.granola.ai/",
          label: "developer documentation",
          outro: " shows that on macOS each transcript line is marked as coming from your microphone or from the other meeting audio. That tells you which lines were yours, not which colleague said the rest. We didn’t find export formats on the Granola pages we read."
        },
        {
          intro: "",
          link: "https://otter.ai/",
          label: "Otter",
          outro: " offers both: an AI Notetaker you send to meetings, or bot-free recording from the Mac or Windows desktop app."
        },
        {
          intro: "Otter’s",
          link: "https://otter.ai/pricing",
          label: "pricing page",
          outro: " lists speaker identification on the free Basic plan and export as mp3 and txt there; paid plans add pdf, docx and srt."
        },
        "Here’s how the named tools split. If you only need your own summary, use Flow’s dictation or another dictation tool after the call. If you need names on every line and no bot in the call, test Wispr Notetaker or Otter’s desktop app. If you want a visible notetaker in the call, test Otter’s Notetaker. If your own rough notes plus a transcript that only tells your lines from the rest are enough, test Granola.",
        "Run the Sam and Noor exchange from the start of this chapter in a test call with the tool you picked, then open the transcript. Check that Noor’s correction is under Noor’s name. Then open the transcript’s share settings before any real call. Granola says notes are private by default. The Wispr and Otter pages we read don’t say who can see a new transcript by default, so check it there.",
        "Desktop capture records whatever your computer plays, so you don’t need to be the host. You still need consent from everyone in the call. The Zoom cloud recording route below needs the host’s account.",
        "For Flow, Granola and Otter alike, check three things before the test call. Which document do you get: your own text, or a transcript with labels? Who sees it: only you until you share it, or everyone the service shares it with? Where are permissions needed: consent from every participant for any recording, plus your company’s approval for a bot or for desktop capture.",
        "If you only need the summary, a dictation tool is enough. Sensay is one option on Mac, Windows and Linux: click in your notes after the call, hold the recording shortcut, say who brings what and release. It doesn’t record meetings or label speakers, so it can’t replace the transcript route.",
        {
          intro: "For dictation tools that also run on Windows and Linux, see",
          storyId: "A034",
          label: "Wispr Flow alternatives",
          outro: "."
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
