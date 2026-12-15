import type { StorySource } from "./types";

export const story087: StorySource = {
  id: "A087",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Virtual machines",
  headline: [
    "Give a Windows VM",
    "a microphone and a keyboard"
  ],
  summary: "In VirtualBox, enable audio input for the guest and verify the microphone inside Windows. Then check which system receives the shortcut. A working microphone and a captured keyboard solve different parts of guest dictation.",
  cover: {
    type: "architecture",
    title: "A Windows guest running locally",
    from: {
      label: "Host computer",
      detail: "Physical microphone and keyboard",
      icon: "desktop"
    },
    to: {
      label: "Windows guest",
      detail: "Virtual sound device and text editor",
      icon: "server"
    },
    request: "Microphone input and captured keys",
    response: "Guest display showing the typed line"
  },
  lead: "A dictated line appears on the laptop behind the virtual machine. You can hear the guest’s startup sound, and its desktop fills most of the screen. The host still caught the keys.",
  chapters: [
    {
      label: "The input",
      title: "Check what Windows hears",
      body: [
        {
          intro: "For a local VirtualBox 7.1 VM, save your work and shut the guest down fully. In VirtualBox Manager select the VM and open",
          link: "https://docs.oracle.com/en/virtualization/virtualbox/7.1/user/BasicConcepts.html",
          label: "Settings → Audio",
          outro: ". Check Enable Audio and Enable Audio Input. If your host asks for microphone access, review the permission for VirtualBox."
        },
        {
          intro: "Boot the guest. In Windows 11 open",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems?nochrome=true",
          label: "Settings → System → Sound → Input",
          outro: ". Choose the virtual recording device and try its microphone test. A responsive host meter alongside silence in the guest points to the VM audio path. Check input separately from audio output."
        }
      ]
    },
    {
      label: "The keyboard",
      title: "Find the active desktop",
      body: [
        "Leave a blank note open on the host. Open Notepad inside Windows, click in it and type a lowercase g. If it lands outside, click in the VM and check keyboard capture. The Host key shown in the VirtualBox status bar releases captured input.",
        {
          intro: "Delete the g. With internet access in the guest, try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows + H",
          outro: " and look for the listening panel inside the guest window. If the host reacts, stop that panel. Try the microphone button on the guest’s touch keyboard instead."
        }
      ]
    },
    {
      label: "The result",
      title: "Move the window aside",
      body: [
        "Dictate “Inside the guest”, stop and move the VM window aside. Check the host note for stray text. Passing audio into the guest still lets guest software send it to an online service."
      ]
    }
  ],
  cta: [
    "Find the",
    "guest note.",
    "Minimize the VM. The host draft should be empty. Restore the VM and check that “Inside the guest” is still in Notepad."
  ],
  related: [
    "A086",
    "A097"
  ]
};
