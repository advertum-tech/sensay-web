import type { StorySource } from "./types";

export const windowsDictation: StorySource = {
  id: "A006",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-21T15:14:43Z",
  topic: "Windows 11",
  headline: ["Voice typing", "in Windows 11"],
  summary: "Windows 11 has built-in voice typing. If online speech recognition is allowed, connect to the internet, check your mic and match the input language to your speech. Click in a text box, press Win + H and wait for “Listening.” To stop the current session, click the microphone or say “Stop listening.” To stop the voice typing launcher from appearing in text boxes, press Win + H, open the gear icon on the voice typing panel and switch off Voice typing launcher.",
  cover: {
    type: "flowchart", title: "Windows 11 test in Notepad with online speech allowed",
    steps: [
      { icon: "field", label: "Get ready", detail: "Stay online. In Notepad, click a blank note. Use Win + Space to select English (US) if needed." },
      { icon: "key", label: "Press Win + H", detail: "Wait for “Listening.”" },
      { icon: "voice", label: "Speak", detail: "Say “Bring the red folder.” Click the microphone to stop." },
      { icon: "text", label: "Check", detail: "Look for “red folder” in the note itself." },
    ],
  },
  lead: "Imagine you have a form to fill out before lunch and no permission to install software on your work PC. You can find out whether Windows can do the typing before you even open the form.",
  chapters: [
    {
      label: "No installation",
      title: "Press Win + H and say four harmless words",
      body: [
        "If your workplace allows online speech recognition, open Notepad from Start and click in a blank document. Keep customer names and other work details out of the test. For the English example, use a supported English input language. Windows key + Space cycles through the installed options.",
        "Hold the Windows logo key and tap H. Let go of both keys. Wait for “Listening,” then say “Bring the red folder.” Click the microphone on the voice typing panel to stop. You should be able to put the cursor between “red” and “folder” in Notepad.",
        { intro: "Stopping and hiding are two different actions. To stop the current session, click the microphone on the panel or say “Stop listening.” Press Win + H to start a new session. To stop the launcher from showing up whenever you click in a text box, press Win + H to open the voice typing panel and select its gear icon. In", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Microsoft’s list of voice typing settings", outro: ", Voice typing launcher is the setting that lets you quickly use voice typing in a text box. Switch it off, click in a new text box and check that the launcher no longer appears. If the gear menu doesn’t list this setting, that guide describes no other way to hide the launcher. Stop each session with the microphone, and on a managed PC ask IT whether the setting is restricted." },
        { intro: "These steps cover the voice typing panel that Win + H opens. If a different speech tool started, check whether it’s", storyId: "A083", label: "Windows Voice Access", outro: ". Its steps are in that guide." },
        { intro: "Check the supported languages and controls in", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Microsoft’s voice typing guide" },
      ],
    },
    {
      label: "The form",
      title: "Where did “red folder” end up?",
      body: [
        "Suppose a practice form has an empty search box above a field called Delivery notes. Skip this test on a form that submits or saves real records as you type. Type “Reception” in Delivery notes and add a space. Leave the cursor there. Press Win + H, repeat the four words and stop the microphone.",
        "Read Delivery notes first. If the words follow “Reception,” you’re done, even if the search results changed. If the words are missing there but appear in the search box, clear the test phrase from search. Click after the space following “Reception” and try again.",
        "If neither field contains the phrase, try pasting the line from Notepad into Delivery notes. A successful paste gives you a workaround. A locked field needs a different place to enter notes.",
        { intro: "If Windows never starts listening, check the selected input and microphone permission using", link: "https://support.microsoft.com/en-us/accessibility/windows/voice-typing-isn-t-working-in-windows", label: "Microsoft’s troubleshooting steps", outro: ". If the organization controls the setting, ask IT whether online voice typing is allowed." },
      ],
    },
    {
      label: "When to switch",
      title: "Would an installed app help?",
      body: [
        { figure: {
          type: "comparison", title: "Two ways to dictate on a Windows 11 work PC",
          criterion: "Check",
          options: [{ label: "Windows voice typing" }, { label: "Sensay for Windows" }],
          rows: [
            { label: "Access", values: ["Built in. Online speech must be allowed.", "Requires an approved install on an x64 PC."] },
            { label: "Recording", values: ["Win + H, then click the mic to stop.", "Hold the shortcut to speak. Release to finish."] },
            { label: "Network", values: ["Internet required.", "Hosted recognition needs internet access."] },
          ],
        } },
        {
          intro: "If your work PC blocks third-party installs, check whether you can enable",
          storyId: "A083",
          label: "Windows Voice Access",
          outro: " under Settings → Accessibility → Speech. On Windows 11 version 22H2 or later, download a supported language while connected. Use Dictation mode for the delivery note.",
        },
        {
          intro: "If recordings must stay on the PC and IT permits software downloads, compare",
          storyId: "A355",
          label: "local dictation options",
          outro: ". In Handy, download the language model first and use plain transcription. Test the form with a harmless note before entering customer details.",
        },
        "Keep the built-in option if it fills the field. If you prefer holding a shortcut for each short entry, an approved desktop app such as Sensay is worth trying on an x64 PC. Repeat the same field test after installation. An app change can’t make a read-only field editable.",
        { intro: "Before requesting an installer, check the", link: "https://www.sensay.app/download", label: "Windows requirements for Sensay", outro: ". Your workplace still decides which services can process speech." },
      ],
    },
  ],
  cta: ["Find the", "insertion point.", "In Notepad, place the cursor after “Reception ” and use Win + H to add “Bring the red folder.” Check where the words landed."],
  related: ["A043", "A317"],
};
