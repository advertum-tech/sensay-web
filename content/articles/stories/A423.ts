import type { StorySource } from "./types";

export const story423: StorySource = {
  id: "A423",
  status: "published",
  publishedAt: "2026-12-19T20:26:00Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Choosing for a team",
  headline: ["Dictation software", "for a three-person office"],
  summary: "For three people on Mac, Windows and Linux, Wispr Flow Pro and Typeless Pro both cost $432 a year on annual billing (US list prices on December 19, 2026). Monthly, Flow is $45 and Typeless $90. Both send audio to the cloud, and each person still needs edit rights in the shared document. One person can start on a free plan; move to a team plan when you need one bill and control over who has access.",
  cover: {
    type: "comparison", title: "Three seats, US list prices on December 19, 2026",
    criterion: "Check",
    options: [{ label: "Wispr Flow Pro" }, { label: "Typeless Pro" }],
    rows: [
      {
        label: "Desktop systems",
        values: [
          "macOS 12+, Windows 10/11 on x64, Linux on x86_64 only.",
          "macOS on Apple silicon or Intel, Windows, Linux. Linux processor types not stated.",
        ],
      },
      {
        label: "3 seats, monthly",
        values: ["3 × $15 = $45 a month.", "3 × $30 = $90 a month."],
      },
      {
        label: "3 seats, annual",
        values: ["3 × $144 = $432 a year.", "3 × $12 × 12 = $432 a year."],
      },
      {
        label: "Team controls",
        values: [
          "Teammate invitations, central billing, user management. SSO and org-wide privacy controls need Growth.",
          "Team member management, central billing and invoices, usage analytics.",
        ],
      },
      {
        label: "Where audio goes",
        values: [
          "Transcribed in the cloud. A setting decides whether Wispr stores transcripts and audio.",
          "Transcribed in the cloud. Audio isn’t stored. History stays on each computer unless synced.",
        ],
      },
      {
        label: "Edits to your email",
        values: [
          "Light cleanup by default. None gives the raw transcript.",
          "Returns polished writing.",
        ],
      },
    ],
  },
  coverPlacement: "afterFirstChapter",
  lead: "Imagine a three-person bookkeeping office. Ana uses a Mac, Ben a Windows 11 laptop and Chris an Ubuntu 24.04 desktop on an x86_64 PC. All three send the same kind of client email every week, and you want one dictation app, one bill and no surprises about where client audio goes.",
  chapters: [
    {
      label: "One app for three computers",
      title: "Which apps install on all three?",
      body: [
        {
          intro: "Start with the computers. Wispr Flow’s",
          link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements",
          label: "device requirements",
          outro: " list macOS 12 or later, Windows 10 or 11 on x64, and Linux on x86_64 PCs only. Chris’s desktop qualifies. An ARM64 Linux machine wouldn’t."
        },
        {
          intro: "Typeless lists",
          link: "https://www.typeless.com/help/faqs",
          label: "macOS, Windows and Linux desktop apps",
          outro: ". The pages we read don’t name Linux processor types, so have Chris check the download for his machine before you pay for a seat."
        },
        "We read publisher documentation and plan pages on December 19, 2026, and used US list prices in US dollars. We didn’t install or run either app. Prices in other currencies are set separately, so redo the sums in yours.",
      ],
    },
    {
      label: "The bill",
      title: "What do three seats cost?",
      body: [
        {
          intro: "Wispr lists",
          link: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included",
          label: "Flow Pro",
          outro: " at $15 per user per month, or $144 per user per year. For three people that’s $45 a month or $432 a year."
        },
        {
          intro: "Typeless lists",
          link: "https://www.typeless.com/pricing",
          label: "Typeless Pro",
          outro: " at $30 per member billed monthly, or $12 per member per month billed yearly. For three people that’s $90 a month or $432 a year."
        },
        "On annual billing the two cost the same. On monthly billing Flow is $45 cheaper each month. If you might drop a seat in spring, the monthly gap matters more than the annual tie.",
        "Flow Pro includes teammate invitations, central billing and user management. If your office needs single sign-on or organization-wide privacy controls, Flow’s Growth plan adds them at $23 per user per month, $69 for three. Typeless Pro includes team member management, central billing and invoices, and usage analytics.",
      ],
    },
    {
      label: "Audio and documents",
      title: "Where does client audio go, and who can type where?",
      body: [
        {
          intro: "Both apps transcribe in the cloud. In Flow, a",
          link: "https://wisprflow.ai/data-controls",
          label: "Dictation Cloud Storage setting",
          outro: " decides whether Wispr keeps transcripts, audio and history on its servers. Decide that setting for the office before the first client email."
        },
        {
          intro: "Typeless says in its",
          link: "https://www.typeless.com/data-controls",
          label: "data controls",
          outro: " that voice audio isn’t stored and history text stays on each computer unless someone turns on cloud sync."
        },
        {
          intro: "If your clients’ files carry handling rules, check them before anyone dictates. See",
          storyId: "A344",
          label: "dictating confidential work on a company computer",
          outro: "."
        },
        "A dictation app types for the person at the keyboard. It inserts text where that person could type and doesn’t change who can edit a shared document. If Chris has comment-only access to the client folder, dictation won’t put words in the body for him. Fix the sharing, not the app.",
      ],
    },
    {
      label: "The standard email",
      title: "Does the client email come out the same on all three?",
      body: [
        "Have each person open a new draft to themselves and dictate the same line.",
        { quote: "Hi Marcus, your quarterly return is ready to sign. Please don’t send the payment until we confirm the total." },
        "Check two things on each computer: “don’t” is still there, and “until we confirm the total” is intact. A tidier sentence that says “Please send the payment” tells the client the opposite.",
        {
          intro: "Flow uses",
          link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation",
          label: "Light cleanup",
          outro: " when no level is set. It removes fillers and fixes grammar. None pastes the raw transcript. Pick one level for the office so all three emails come out alike."
        },
        {
          intro: "Typeless",
          link: "https://www.typeless.com/help/quickstart/dictate",
          label: "Dictate",
          outro: " returns polished writing."
        },
        { intro: "If you’re weighing the two on corrections and refusals, run the refund test in", storyId: "A424", label: "Typeless vs Wispr Flow", outro: " before you buy seats." },
        { intro: "Write the chosen app, version and cleanup setting in a short setup note. Use", storyId: "A402", label: "a repeatable setup for your team", outro: " so the next hire gets the same result." },
      ],
    },
    {
      label: "Just one person",
      title: "When is one free account enough?",
      body: [
        {
          intro: "If only Ana dictates, start free. Typeless Free lists 2,000 words a week. Flow Free has a weekly allowance shown in the app, and Wispr’s",
          link: "https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included",
          label: "plan page",
          outro: " lists Free on Mac, Windows, iOS and Android. Linux isn’t on that list, so for Chris use Typeless Free or another option."
        },
        "Wispr doesn’t publish a fixed Free number. You see it only after installing Flow, so you can’t compare it with Typeless’s 2,000 words in advance.",
        {
          intro: "Sensay is another option for one person. As of December 27, 2026, it’s",
          link: "https://www.sensay.app/",
          label: "free for a limited time",
          outro: ", with no account or card. It runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux on x86_64 and ARM64. It sends recordings to a hosted speech service and inserts text at the cursor without a style rewrite. Recheck the offer before Ana’s client emails depend on it."
        },
        { figure: {
          type: "decision-tree", title: "Free accounts or a team plan?",
          question: "Do you need one bill and the ability to remove someone’s access when they leave?",
          yes: { label: "Buy team seats", detail: "Compare $45 or $90 a month for three, or $432 a year either way, against your currency’s price list." },
          no: { label: "Start each person free", detail: "Check that the free plan covers each computer: Flow’s Free list leaves out Linux, Typeless Free covers all its platforms. Move to seats when anyone runs out of words." },
        } },
        "Separate free accounts stop fitting the office when Ben runs out of words mid-week, when you need one invoice for the accountant, or when Chris leaves and his account stays with him. Any one of those is a reason to move to team seats.",
        { intro: "If you’re introducing dictation to coworkers who haven’t used it, start with", storyId: "A401", label: "a short demonstration in their usual app", outro: "." },
      ],
    },
  ],
  cta: ["Send the", "Marcus email.", "Have all three people dictate the same line into a draft. Does every copy still say “don’t send the payment”?"],
  related: ["A371", "A402"],
};
