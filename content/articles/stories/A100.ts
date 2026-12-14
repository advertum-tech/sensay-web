import type { StorySource } from "./types";

export const linuxSession: StorySource = {
  id: "A100",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Linux sessions",
  headline: ["Is this Linux session running", "Wayland or X11?"],
  summary: "Open a fresh terminal on the Linux desktop where you want to dictate. Run echo $XDG_SESSION_TYPE and look for wayland or x11. A blank line or tty leaves the question open. Check the local graphical session before choosing a setup guide.",
  cover: {
    type: "decision-tree", title: "Which set of dictation instructions applies?",
    question: "In a terminal opened on your local desktop, does echo $XDG_SESSION_TYPE print wayland?",
    yes: { label: "Wayland", detail: "Follow the Wayland guide. Confirm your desktop name before any GNOME steps." },
    no: { label: "Read the value", detail: "Choose X11 only for x11. For an empty line, tty or anything else, verify the graphical session first." },
  },
  lead: "Two people can both be using Ubuntu with GNOME and need different instructions for getting dictated words into an editor. Even the same laptop can change sides at the next login.",
  chapters: [
    {
      label: "Two names",
      title: "Ask the desktop you’re sitting at",
      body: [
        "Open Terminal from the application menu next to the editor you’ll use. Stay out of SSH, containers and old terminal sessions. You want the environment of the desktop you just opened.",
        { intro: "Type echo $XDG_SESSION_TYPE and press Enter. The", link: "https://www.freedesktop.org/software/systemd/man/latest/pam_systemd.html", label: "session type", outro: " is the value that matters here. For wayland, follow the Wayland instructions. For x11, use the X11 instructions. Copy the capitalization of the variable exactly." },
        "Now run echo $XDG_CURRENT_DESKTOP. Suppose the first command prints wayland and the second prints ubuntu:GNOME. You can look up GNOME on Wayland. If the first result changes to x11 after your next login, the same desktop name takes you to GNOME on X11.",
        "If the second command prints nothing or you don’t recognize the name, look for the desktop name in your system’s About panel or ask your administrator. You can still use the session type for general instructions. Wait until you’ve confirmed the desktop before following steps specific to GNOME.",
      ],
    },
    {
      label: "A blank line",
      title: "Find the session behind the window",
      body: [
        { intro: "If the first result is missing or unfamiliar, try loginctl list-sessions. This works on systems using systemd-logind. The", link: "https://freedesktop.org/software/systemd/man/latest/loginctl.html", label: "loginctl manual", outro: " describes how to inspect a session by its ID." },
        "Look for your user name and the session ID in the first column. Suppose it’s 3. Run loginctl show-session 3 -p Type -p Remote -p Active -p Class, replacing 3 with your own ID. If you have several sessions, check each of your candidates separately.",
        "Look for Remote=no, Active=yes and Class=user together with Type=wayland or Type=x11. A local text console can be active too. Type=tty still leaves you without a graphical answer.",
        "Use the result only if it identifies the desktop you’re working in. If the answers disagree, multiple desktops still fit or loginctl is unavailable and the first check failed, stop here. Ask your administrator which session is open on this screen.",
      ],
    },
    {
      label: "The consequence",
      title: "What changes when you dictate?",
      body: [
        "In Sensay for Linux 0.2.1, the GNOME Shell extension is relevant to the GNOME Wayland setup. Seeing x11 on GNOME is a reason to skip that extension step. Seeing wayland alone doesn’t tell you to install a GNOME extension on another desktop.",
        { intro: "With both names in hand, you can now", storyId: "A008", label: "compare Linux dictation tools", outro: " for your setup. After any change of session, try one short line in your editor. Check where the words land." },
      ],
    },
  ],
  cta: ["Save both", "answers.", "Save the session type and any confirmed desktop name. Mark unknowns as unknown. Check again if you change sessions at login."],
  related: ["A098", "A139"],
};
