import type { StorySource } from "./types";

export const flowAlternatives: StorySource = {
  id: "A034",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Choosing an app",
  headline: ["Wispr Flow alternatives", "for Mac, Windows and Linux"],
  summary: "For Windows x64 and Ubuntu ARM64, try Sensay if hosted recognition works for you or Handy for an on-device model. Wispr Flow lists only x86_64 for Linux. On macOS 15 or later, FluidVoice offers local dictation for personal use at no charge.",
  cover: {
    type: "comparison", title: "Desktop dictation options checked December 19, 2026",
    criterion: "App",
    options: [{ label: "Desktop builds and free use" }, { label: "Speech processing and text entry" }],
    rows: [
      {
        label: "Wispr Flow",
        values: [
          "macOS 12+, Windows 10/11 x64, Linux x86_64. Free has a weekly word limit.",
          "Transcribed in the cloud. Hold to speak and release. Flow formats the text at your cursor.",
        ],
      },
      {
        label: "FluidVoice",
        values: [
          "macOS 15+, Windows beta, Linux x86‑64 early beta. Free for personal use.",
          "Runs on your computer. A shortcut inserts the dictation. On Apple silicon you can add local cleanup.",
        ],
      },
      {
        label: "Aqua Voice",
        values: [
          "Mac and Windows 10/11. First 2,000 words free.",
          "Audio is processed in the cloud. Hold a key to dictate at the cursor. Aqua removes fillers and can format a list.",
        ],
      },
      {
        label: "Glaido",
        values: [
          "macOS 13+, Windows 11, Linux x86_64. Basic includes 2,000 words a week.",
          "Transcription needs an internet connection. Hold a key. Glaido cleans up speech and pastes the result into the active app.",
        ],
      },
      {
        label: "Spokenly",
        values: [
          "Mac, Windows, Linux. Free local dictation is unlimited. Ubuntu 24.04+ has an ARM64 DEB.",
          "Free local models work offline. Use a shortcut to type at the cursor. On Windows, local cleanup can remove fillers.",
        ],
      },
      {
        label: "VoiceInk",
        values: [
          "macOS 15+. Seven-day trial of the packaged app, then a one-time license.",
          "Transcribes on your Mac or with a provider you connect. Start and stop with a shortcut in a text field. Optional AI enhancement can rewrite the draft.",
        ],
      },
      {
        label: "Willow",
        values: [
          "Mac and Windows. Basic includes unlimited Frontier Mini dictation and 20 Scribe uses a week.",
          "Runs on cloud infrastructure and lists an offline mode. Release the hotkey to insert formatted text. Scribe is a separate writing feature.",
        ],
      },
      {
        label: "Monologue",
        values: [
          "Mac. Free includes 1,000 dictated words over the life of the account.",
          "A local model handles offline dictation on Apple silicon Macs. Dictate into an app. The formatting adapts to where you’re writing.",
        ],
      },
      {
        label: "Handy",
        values: [
          "Mac, Windows and Linux, including Windows x64 and Ubuntu ARM64. Free, open source.",
          "A local model you download does the recognition. Choose how to paste the transcript into the active field.",
        ],
      },
      {
        label: "Sensay",
        values: [
          "macOS 13+, Windows 10/11 x64, Linux x86_64 and ARM64. Free for a limited time, no account needed.",
          "Hosted recognition sends audio over the network. Hold the shortcut and release to insert at the cursor.",
        ],
      },
    ],
  },
  coverPlacement: "afterFirstChapter",
  lead: "Imagine you pack two camera bags from a list you update on a Windows 11 laptop at work and an Ubuntu 24.04 desktop at home. Flow works on your laptop. Can you use it at the other desk? One line in a terminal can save you an afternoon of comparing subscriptions.",
  chapters: [
    {
      label: "The shortlist",
      title: "Can you keep using Flow?",
      body: [
        { intro: "On Ubuntu, run dpkg --print-architecture in a terminal. If it says arm64,", link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements", label: "Wispr’s device requirements", outro: " rule out that machine. Flow lists Linux x86_64, Windows 10 or 11 x64, and macOS 12 or later on Intel and Apple silicon." },
        { intro: "If Ubuntu reports amd64, you have an x86_64 system, the kind Wispr’s Linux install script accepts. If", link: "https://wisprflow.ai/", label: "Flow", outro: " already puts the right words in the right field on both computers, you can keep your setup." },
        { intro: "Switching because you run out of words?", link: "https://wisprflow.ai/pricing", label: "Flow Free", outro: " has a weekly allowance. Check the figure in your account. The public pricing page gives no fixed number. A one-time offer of free words might last you less than a week." },
        { intro: "Switching because of where your voice goes? Wispr’s", link: "https://wisprflow.ai/data-controls", label: "data controls page", outro: " says Flow’s transcription always happens in the cloud. The table shows where each alternative processes speech." },
        "We checked publisher documentation and plan pages on December 19, 2026. The table summarizes the published features. We did not run a side-by-side software test. The packing list exercise below lets you check what actually lands in your editor.",
      ],
    },
    {
      label: "Writing habits",
      title: "Which limits and editing features matter for your writing?",
      body: [
        { intro: "For local dictation on a Mac, start with", link: "https://github.com/altic-dev/FluidVoice", label: "FluidVoice", outro: " on macOS 15 or later. On Intel, use Whisper. If you have Apple silicon, you can also try Fluid Intelligence to tidy the text on your Mac." },
        { intro: "Check the", link: "https://fluidvoice.com/", label: "personal-use terms", outro: " before choosing it for a team. The Windows version is in beta and the early Linux beta ships as an x86‑64 AppImage." },
        { intro: "If you prefer a one-time Mac license, use", link: "https://tryvoiceink.com/pricing", label: "VoiceInk’s seven-day trial", outro: " on macOS 15 or later. Try a name you often have to spell out." },
        { intro: "Use the", link: "https://tryvoiceink.com/docs/introduction", label: "recording shortcut", outro: " in a blank note first. Then try the optional AI rewrite and check that the name survives both passes. VoiceInk can transcribe on your Mac or through a provider you connect." },
        { intro: "If stopping a recording is your main frustration, compare a hold shortcut with", storyId: "A039", label: "stopping Apple Dictation", outro: " when someone interrupts." },
        { intro: "If you switch between short chat replies and formal email, try", link: "https://www.monologue.to/", label: "Monologue", outro: " on Mac. Dictate the same update in both places and compare how it formats the two drafts." },
        { intro: "Keep those tests short. The", link: "https://www.monologue.to/pricing", label: "1,000 free words", outro: " cover the life of the account. Waiting until Monday won’t refill them. The same page lists offline dictation with a local model on Apple silicon Macs." },
        { intro: "For a list you usually tidy by hand, try", link: "https://aquavoice.com/", label: "Aqua Voice", outro: ". Hold a key and say the items with a few pauses. Check whether the formatted list keeps every item." },
        { intro: "Aqua’s free allowance on Mac and Windows 10 or 11 covers", link: "https://aquavoice.com/windows", label: "your first 2,000 words", outro: ". Don’t count on another 2,000 next week. Aqua processes audio in the cloud, so it needs a connection." },
        { intro: "If you’re deciding between Flow and Typeless for automatic cleanup, run", storyId: "A424", label: "one corrected sentence through both", outro: " and check which amount survives." },
        { intro: "If you want automatic edits and a fresh allowance each week,", link: "https://glaido.com/pricing", label: "Glaido Basic", outro: " includes 2,000 words a week. It supports Mac, Windows 11 and Linux." },
        { intro: "For frequent dictation on Mac or Windows,", link: "https://willowvoice.com/pricing", label: "Willow Basic", outro: " includes unlimited dictation with Frontier Mini, which Willow calls its weaker speech-to-text model. The 20 weekly uses apply to Scribe. Count those separately if you also ask Willow to compose drafts." },
        { intro: "Willow’s", link: "https://willowvoice.com/security", label: "security page", outro: " says it runs on cloud infrastructure and offers an offline mode. Check which one your plan and computer use." },
        { intro: "If you need both hands while dictating, compare holding a shortcut with", storyId: "A040", label: "using Win + H", outro: " on Windows." },
        "Suppose you dictate 450 words a day for four days in the same week, then redo 250 words. If every take counts, that’s 4 × 450 + 250 = 2,050 words. You’d be 50 over Glaido’s weekly Basic allowance even though the final copy is only 1,800 words. Check your usage meter after a redo to see how your app counts it.",
        { intro: "For a longer comparison, see", storyId: "A037", label: "what stays free after a trial", outro: "." },
        { intro: "If the words you need belong to several people on a call, switch to the", storyId: "A052", label: "meeting transcription comparison", outro: " to check speaker names and export options." },
      ],
    },
    {
      label: "Two computers",
      title: "Which apps fit Windows x64 and Ubuntu ARM64?",
      body: [
        "Return to the camera bags. On the Windows 11 laptop, open Settings → System → About. Look for an x64-based processor under System type. Suppose the Ubuntu desktop reports arm64. You need a Windows x64 installer and a Linux ARM64 build.",
        { intro: "In this example, Flow drops out on Ubuntu. So does the", link: "https://fluidvoice.com/linux", label: "FluidVoice Linux beta", outro: ". It ships as an x86‑64 AppImage." },
        { intro: "The", link: "https://glaido.com/docs/getting-started/installation?os=linux", label: "Glaido Linux requirements", outro: " also specify x86_64, plus an internet connection for transcription. If you replace just the Ubuntu desktop with an amd64 machine, all three clear the Linux processor check. Verify the distribution, package and account requirements too." },
        { figure: {
          type: "decision-tree", title: "Can the same app cover both desks?",
          question: "Does the publisher offer a build for each OS version and processor you use?",
          yes: { label: "Check how speech is processed", detail: "If the speech service or local model fits both machines, test the same line in each editor." },
          no: { label: "Check another app", detail: "If a build is missing or unclear, leave this app off the two-computer shortlist until the publisher confirms support." },
        } },
        { intro: "If a hosted speech service is acceptable, the", link: "https://www.sensay.app/download", label: "Sensay downloads", outro: " include a Windows x64 EXE and an Ubuntu ARM64 DEB. Check your organization’s rules for apps and hosted audio." },
        { intro: "On Windows, follow the", storyId: "A078", label: "installer checks", outro: " and stop if you can’t verify the publisher." },
        { intro: "With", link: "https://www.sensay.app/facts", label: "Sensay’s hosted recognition", outro: ", the recording goes to a speech service over the network. The Local setting on Mac and Linux requires a speech server you run and can reach." },
        { intro: "As of December 27, 2026, the", link: "https://www.sensay.app/", label: "Sensay home page", outro: " says the app is free for a limited time and needs no account, so there’s nothing to sign in to at either desk. It gives no end date. Recheck the offer before you settle on one app for both computers." },
        { intro: "If audio needs to stay on each computer, check", link: "https://handy.computer/download", label: "Handy’s Windows x64 and Linux ARM builds", outro: ". Look for the Ubuntu file ending in _arm64.deb. Download a suitable speech model on both machines and start with plain local transcription." },
        { intro: "Handy is an open-source option. Check the", storyId: "A112", label: "app and model licenses", outro: " separately." },
        { intro: "If you want local cleanup on the Windows laptop and a matching Linux app,", link: "https://spokenly.app/linux", label: "Spokenly for Linux", outro: " lists an ARM64 DEB for Ubuntu 24.04 or later. Its AppImage is x86_64 only." },
        { intro: "Pair that DEB with", link: "https://spokenly.app/windows", label: "Spokenly for Windows", outro: " on Windows 10 or 11 x64. Start with a free local model on each machine. Hosted models and your own API keys have separate terms." },
        { intro: "On Linux, check", storyId: "A035", label: "insertion in the target application", outro: " under your desktop session." },
      ],
    },
    {
      label: "The packing list",
      title: "Did both bags get a cable?",
      body: [
        "Make a test note on each computer. Type “Packing list” on the first line and “Batteries” on the third. Leave the line between them blank.",
        { intro: "If you use", link: "https://docs.wisprflow.ai/articles/3152211871", label: "Flow’s hold shortcut", outro: ", record a reference take on Windows. For each alternative, start on Ubuntu. Click the empty line, keep the editor in focus and say this sentence." },
        { quote: "Pack one spare cable in each bag." },
        "With Sensay, allow microphone access and any permissions needed for insertion. Hold the recording shortcut, speak and release. Wait for the text. Check whether you can edit the sentence between the heading and “Batteries” without pasting it yourself.",
        "Repeat in the Windows note. Count any extra pastes or corrections. A perfect transcript in the wrong window still costs you a step.",
        { intro: "If the transcript is right but the line stays empty, try ordinary paste with harmless text. In Handy, check the", link: "https://handy.computer/docs/paste-methods", label: "paste method", outro: " for that editor. If a manual paste is the only way through and you need automatic insertion, rule that setup out." },
        "Read the line as the person packing. “Pack one spare cable in the bag” might pass a spelling check. With two bags, it leaves someone guessing. “Put a spare cable in each of the two bags” preserves the instruction. Count a repair whenever the quantity is unclear.",
        "For two bags, you need two spare cables. Among apps that got that right in both editors, keep the one that needed the fewest corrections. If an app only passed on Windows, it hasn’t solved the problem that made you look beyond Flow.",
      ],
    },
  ],
  cta: ["Count the", "spare cables.", "Hide the original instruction. Can a colleague pack both bags correctly from the line in your Ubuntu note?"],
  related: ["A110", "A139"],
};
