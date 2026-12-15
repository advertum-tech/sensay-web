import type { StorySource } from "./types";

export const flowAlternatives: StorySource = {
  id: "A034",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Choosing an app",
  headline: ["Wispr Flow alternatives", "for Windows and Linux"],
  summary: "For a Wispr Flow alternative on both Windows x64 and Linux ARM64, consider Sensay if hosted recognition fits your work. For on-device recognition, check Handy’s builds and model requirements on both computers.",
  cover: {
    type: "comparison", title: "Can one app cover both desks?",
    criterion: "Checked December 14, 2026",
    options: [{ label: "Wispr Flow" }, { label: "Sensay" }],
    rows: [
      { label: "Windows", values: ["10 or 11, x64", "10 or 11, x64"] },
      { label: "Linux", values: ["Docs list x86_64 only. Confirm installer access first.", "x86_64 or ARM64. Check your package format."] },
      { label: "Dictation", values: ["Hold the shortcut to speak on Windows. Verify Linux separately.", "Hold to speak, release to insert in a supported field. Hosted mode needs internet."] },
      { label: "Free use", values: ["Weekly dictation allowance on the free plan.", "Free during the private beta."] },
    ],
  },
  lead: "There’s a Windows laptop at work and a little Ubuntu machine at home. If you want the same shortcut for writing on both, the smaller computer may decide which app you try first.",
  chapters: [
    {
      label: "Two machines",
      title: "Start with the computer that rules an app out",
      body: [
        {
          intro: "If you only need a replacement on one Linux machine, start with the",
          storyId: "A035",
          label: "Linux desktop comparison",
          outro: ". Here the same app has to work at both desks."
        },
        "Take a Windows 11 laptop with an x64 processor and an Ubuntu desktop running ARM64. On Windows, look for System type under Settings → System → About. On Ubuntu, run dpkg --print-architecture in a terminal to see which Debian packages fit. In this example the answer is arm64. An amd64 package is for x86_64.",
        { intro: "As of December 14, 2026,", link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements", label: "Wispr Flow’s system requirements", outro: " list Windows 10 and 11 on x64 and limit Linux to x86_64. That rules out our ARM64 desktop." },
        { intro: "What if Ubuntu reports amd64? The", link: "https://wisprflow.ai/downloads", label: "public Flow downloads page", outro: " still offers a vote for Linux support. The requirements page alone doesn’t tell you whether you can get the app. Check for an official Linux installer you can access before counting Flow as an option for both desks." },
        { figure: {
          type: "decision-tree", title: "Before you try a shortcut",
          question: "Can you get an official build for each OS and processor?",
          yes: { label: "Check how it runs", detail: "If the speech service fits your needs, try one line in the editor on each machine." },
          no: { label: "Set this app aside", detail: "A supported OS on paper is no help if you can’t get the right build. Check the next candidate." },
        } },
      ],
    },
    {
      label: "The shortlist",
      title: "Where can the audio go?",
      body: [
        { intro: "If an online service is fine, I’d try Sensay first on this pair. The", link: "https://www.sensay.app/download", label: "Sensay downloads page", outro: " has a Windows x64 installer and an ARM64 DEB for Ubuntu. For other Linux setups, check the RPM and AppImage options as well." },
        { intro: "Sensay’s", link: "https://www.sensay.app/facts", label: "hosted recognition", outro: " sends recorded audio over the network. The Local option on Linux needs a speech server you run. Installing the desktop client alone won’t give you offline recognition on both machines." },
        { intro: "If the recording has to stay on each computer, start with", link: "https://handy.computer/docs", label: "Handy’s setup guide", outro: ". Handy supports Windows and Linux and downloads a model to run on the device." },
        { intro: "For this pair, the", link: "https://handy.computer/download", label: "Handy downloads page", outro: " lists a Windows x64 installer and a Linux ARM package for Ubuntu. Check that the DEB filename ends in _arm64.deb. Allow time for the model download on both computers before you go offline." },
      ],
    },
    {
      label: "A fair trial",
      title: "Make the same edit twice",
      body: [
        { intro: "If you already use Flow on Windows, keep your familiar", link: "https://docs.wisprflow.ai/articles/3152211871", label: "hold-to-dictate gesture", outro: " as a reference. Try the alternative in your Linux editor first. Type “Packing list”, start a new line and say “Leave a spare cable in the bag.” With Sensay, hold the activation key while you speak and release it to insert the line." },
        "Repeat in your Windows editor. On each machine, did the shortcut start recording without triggering another command? Did the words land below the heading without you having to paste them yourself? An app that pastes automatically passes this test. If only one editor passes, you’ve found a difference that matters even if both installers worked.",
        "Now read the line as if you were packing the bag. If “spare” went missing, would someone pack a second cable? That’s a reason to compare the corrections you have to make, even when both apps put text in the right place.",
        { intro: "Check the terms against a normal week of writing.", link: "https://wisprflow.ai/pricing", label: "Flow’s free plan", outro: " has a weekly allowance. Sensay is free during the private beta. Check both again before depending on free access long term." },
      ],
    },
  ],
  cta: ["Try the", "harder machine first.", "If both installers fit and hosted audio works for you, try Sensay in your Linux editor. Check the line below Packing list before setting up Windows."],
  related: ["A009", "A036"],
};
