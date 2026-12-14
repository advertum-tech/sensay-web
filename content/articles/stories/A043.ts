import type { StorySource } from "./types";

export const microphoneCheck: StorySource = {
  id: "A043",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Microphones",
  headline: ["Dictation can’t hear you?", "Check which mic is listening"],
  summary: "Select the headset under Sound → Input and test it while speaking. If the test is silent, check mute and try another input. If you hear your voice or see the level move, check the dictation app’s microphone choice and permission next.",
  cover: {
    type: "decision-tree", title: "Test the headset in system sound settings",
    question: "Does the selected input level respond to your voice, or can you hear your test recording?",
    yes: { label: "Check the app", detail: "Keep the mic that passed the test. Select it in the app if you can and check microphone access." },
    no: { label: "Check the input", detail: "Unmute the headset, check the input volume and repeat with the built-in mic if available." },
  },
  lead: "Everyone on the call heard you. A minute later, you try to dictate the follow-up and get silence. The call tells you one app had a working microphone. Which one did it use?",
  chapters: [
    {
      label: "Isolate the mic",
      title: "Can you make the signal disappear?",
      body: [
        "Finish the call. Find your headset by name under Input using the steps below. Output is where you hear other people. Changing it won’t tell you which mic is recording.",
        "Say “Testing the green headset.” Pause. If the headset has a hardware mute switch, mute it, repeat the line, then unmute it. Listen for the difference in the recording or watch the input level. If both attempts look or sound alike, the laptop mic may be picking you up. Recheck the device name before trusting that moving bar.",
      ],
    },
    {
      label: "System test",
      title: "Where to look on your computer",
      body: [
        { intro: "Mac. Open System Settings → Sound → Input. Select the headset and watch Input level as you speak. Check the input volume if the signal is faint.", link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac", label: "Apple’s input settings" },
        { intro: "Windows 11. Open Settings → System → Sound → Input. Select the headset to open its properties. Under Input settings, choose Start test. Say the line, then choose Stop test and Play. Listen for your own words.", link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows", label: "Microsoft’s microphone test" },
        { intro: "Ubuntu with GNOME. Open Settings → Sound. In the Input section, select the device and watch the level while you speak.", link: "https://help.gnome.org/gnome-help/sound-usemic.html", label: "GNOME’s input guide" },
        "If the headset gives you silence, check its mute switch, connection and input volume. Repeat the test with the built-in mic if you have one. A clear second test gives you a working input to use now. If neither works, sort out the system input first.",
      ],
    },
    {
      label: "App access",
      title: "Can the dictation tool use that input?",
      body: [
        "Once the system test picks up your voice, choose that same device in the dictation tool if it has a microphone menu. In Sensay on macOS and Linux, open Settings → Microphone. If the tool follows the system input, leave your tested mic selected there.",
        { intro: "For Apple Dictation, check Microphone source in", link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac", label: "System Settings → Keyboard → Dictation", outro: ". For a separate Mac app, open System Settings → Privacy & Security → Microphone and check its switch." },
        { intro: "Only allow an app you intend to use. If prompted to quit and reopen it, do so before trying again. See", link: "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac", label: "Apple’s microphone permissions guide" },
        "On Windows 11, go to Settings → Privacy & security → Microphone. Check Microphone access and Let apps access your microphone. Expand the app list. If your dictation app has its own switch there, check that it’s on too.",
        { intro: "For a desktop program, check Let desktop apps access your microphone. That switch can affect other desktop apps. Review", link: "https://support.microsoft.com/en-us/windows/privacy/turn-on-app-permissions-for-your-microphone-in-windows", label: "Microsoft’s permission settings", outro: " before changing it. If your organization manages access, ask your administrator." },
        "On Ubuntu, check for a microphone permission in the app’s settings or its package permissions if one is available. The controls depend on how the app was installed.",
      ],
    },
    {
      label: "One more line",
      title: "What happens in a blank note?",
      body: [
        "Start dictation, repeat the headset line and stop. If “green headset” appears, try the follow-up again with the same input. If the recording indicator never appears, check the shortcut that starts the app.",
        { intro: "If the app hears you but its speech service reports a connection error, check", storyId: "A354", label: "where the audio is processed" },
        { intro: "If the transcript exists but the note stays empty, you can stop changing microphones. Follow the steps for", storyId: "A139", label: "getting the missing text into the field" },
      ],
    },
  ],
  cta: ["Keep the", "working mic.", "If you use Sensay on Mac or Linux, select the input that passed the test. Dictate the first line of your follow-up into a note before returning to the thread."],
  related: ["A004", "A006"],
};
