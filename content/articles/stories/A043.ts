import type { StorySource } from "./types";

export const microphoneCheck: StorySource = {
  id: "A043",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-20T17:13:00Z",
  topic: "Microphones",
  headline: ["Dictation can’t hear you?", "Check which mic is listening"],
  summary: "Select the headset under Sound → Input and test it while speaking. If the test is silent, check mute and try another input. If the mic works but dictation still won’t record, look for the layer that says no: the system switch for the app, the browser’s setting for the site, or a rule set by your administrator.",
  cover: {
    type: "decision-tree", title: "Test the headset in system sound settings",
    question: "Does the selected input level respond to your voice, or can you hear your test recording?",
    yes: { label: "Check the app", detail: "Select that mic in the app. Turn on the app’s switch in the system privacy settings. On a website, also allow the site in the browser. On a work computer that won’t let you, ask your administrator." },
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
        { intro: "Mac. Open System Settings → Sound → Input and select the headset. If a level meter shows under the device list, watch it while you speak. Raise the input volume if your voice is faint. See", link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac", label: "Apple’s input settings" },
        { intro: "Windows 11. Open Settings → System → Sound → Input. Select the headset to open its properties. Under Input settings, choose Start test. Say the line, then choose Stop test and Play. Listen for your own words.", link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows", label: "Microsoft’s microphone test" },
        { intro: "Ubuntu with GNOME. Open Settings → Sound. In the Input section, select the device and watch the level while you speak.", link: "https://help.gnome.org/gnome-help/sound-usemic.html", label: "GNOME’s input guide" },
        "If the headset gives you silence, check its mute switch, connection and input volume. Repeat the test with the built-in mic if you have one. A clear second test gives you a working input to use now. If neither works, sort out the system input first.",
      ],
    },
    {
      label: "App access",
      title: "Can the dictation tool use that input?",
      body: [
        "Can dictation work without microphone permission? No. A working headset isn’t enough. The app or website can’t record until every layer that controls the microphone lets it. Three layers can say no, and each has its own fix. The steps below follow Apple, Microsoft and Google help pages checked on December 20, 2026.",
        "First, pick the mic. Choose the headset that passed the system test in the dictation tool if it has a microphone menu. In Sensay on macOS and Linux, open Settings → Microphone. If the tool follows the system input, leave your tested mic selected there.",
        { intro: "For Apple Dictation, check Microphone source in", link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac", label: "System Settings → Keyboard → Dictation", outro: "." },
        "Layer 1: the operating system. It decides which installed apps may use the microphone.",
        { intro: "Mac. Open System Settings → Privacy & Security → Microphone. Find your dictation app in the list and turn its switch on. Turn on only apps you intend to use. If the app isn’t in the list, start dictation in it once, choose Allow if it asks, then check the list again. Still missing? Contact the app’s support. See", link: "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac", label: "Apple’s microphone permissions guide" },
        { intro: "Windows 11. Open Settings → Privacy & security → Microphone. Check Microphone access and Let apps access your microphone. If your dictation app has its own switch in the list, turn it on. For a desktop program, check Let desktop apps access your microphone. That switch covers other desktop apps too. See", link: "https://support.microsoft.com/en-us/windows/privacy/turn-on-app-permissions-for-your-microphone-in-windows", label: "Microsoft’s permission settings" },
        "Ubuntu. The check depends on how the app was installed. First look for a microphone option in the app’s own settings.",
        { intro: "If you installed the app as a Snap package, its microphone access goes through the audio-record interface. Snap’s documentation says it’s disabled by default. Connect it with sudo snap connect followed by the app’s name and :audio-record, for example sudo snap connect obs-studio:audio-record. See", link: "https://snapcraft.io/docs/reference/interfaces/audio-record-interface/", label: "Snap’s audio-record reference" },
        "Layer 2: the browser. If you dictate on a website, such as voice typing in a web editor, the browser also decides which sites may use the microphone. On Mac and Windows, the browser itself needs its system switch from Layer 1 too.",
        { intro: "Chrome. When a site asks, choose Allow while visiting the site. If you chose Never allow, open More → Settings → Privacy and security → Site settings → Microphone. Google’s guide says you can review sites that are allowed or not allowed there. Find the site and allow it. See", link: "https://support.google.com/chrome/answer/2693767?hl=en", label: "Google’s camera and microphone guide" },
        { intro: "Safari on Mac. Choose Safari → Settings → Websites → Microphone, find the site and set it to Allow. See", link: "https://support.apple.com/en-gb/guide/safari/ibrw7f78f7fe/mac", label: "Apple’s website settings" },
        "Another browser, such as Edge or Firefox: open its settings, search for “microphone” and find the list of sites with microphone access. Allow the site you dictate on.",
        "Layer 3: your administrator. On a work or school computer, the people who manage it can set microphone rules for the browser or the system. Google says that in managed Chrome you may not be able to change the camera and microphone settings. If a switch won’t move, or a site stays blocked after you allow it, stop there. Ask your administrator to allow the dictation app or site. Don’t look for a way around the rule.",
      ],
    },
    {
      label: "Keep access",
      title: "Does the permission survive a restart?",
      body: [
        "Suppose the app asked for the microphone again this morning. Find out which layer forgot.",
        "Quit the dictation app completely and open it again. Go back to the permission page for your system and check that the app’s switch is still on. Dictate “Testing the green headset” into a blank note.",
        "Restart the computer once and repeat the same check. For a website, close the tab, open the site again and dictate the same line.",
        "Read the result.",
        "The system switch is off again: turn it on and repeat the check. If it turns off a second time on a work or school computer, ask your administrator. On your own computer, contact the dictation app’s support and tell them the switch turns off after a restart.",
        "The site asks again each visit: open the browser’s list of sites with microphone access and check that the site is allowed, not blocked or missing.",
        "The switch stays on and your test line appears, but the app still shows its own request: that message comes from the app, not the system. Check the app’s settings or help for a microphone option.",
        "The switch stays on, but nothing records: go back to the system test and check which mic is selected.",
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
