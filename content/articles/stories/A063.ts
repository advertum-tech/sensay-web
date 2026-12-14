import type { StorySource } from "./types";

export const macDiskImage: StorySource = {
  id: "A063",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Mac installation",
  headline: ["Install a Mac dictation app", "from a DMG"],
  summary: "For a drag-and-drop Mac app, check the download source and developer, open the DMG and drag the app into Applications. Eject the disk image, then launch the installed copy from Applications. Stop if the developer is unexpected or macOS blocks the app.",
  cover: {
    type: "flowchart", title: "From a downloaded disk image to an installed Mac app",
    steps: [
      { label: "Verify", detail: "Continue only when you’ve verified both the official source and the developer." },
      { label: "Mount", detail: "Double-click the DMG in Finder. Look for the app and the Applications shortcut." },
      { label: "Copy", detail: "Drag the app onto Applications. Wait for the copy to finish, then eject the disk image." },
      { label: "Open", detail: "Launch the copy in Applications. Stop at a block or unexpected publisher." },
    ],
  },
  lead: "Why did a new disk appear in Finder when all you wanted was a microphone shortcut? That disk is the open copy of the installer image. You can put it away once the app has a home on your Mac.",
  chapters: [
    {
      label: "The download",
      title: "Which file did you get?",
      body: [
        "This walkthrough is for a first install from a disk image that contains an app and an Applications shortcut. If you see a .pkg installer instead, use the developer’s package instructions. If you already have the app, check its update instructions before replacing anything.",
        { intro: "For Sensay, start at the", link: "https://www.sensay.app/download", label: "official download page", outro: ". Check Apple menu → About This Mac. Sensay 0.3.1 requires macOS 13 or later. If you see Chip followed by an Apple chip name, choose the Apple silicon DMG. For Processor followed by an Intel name, choose the Intel DMG." },
        { intro: "If you’re unsure which line to read, look for Chip or Processor in", link: "https://support.apple.com/en-us/116943", label: "Apple’s guide to identifying your Mac" },
      ],
    },
    {
      label: "The developer",
      title: "Check who signed the image",
      body: [
        "A familiar filename alone tells you very little. For Sensay 0.3.1, the Developer ID on both Mac disk images is Advertum Tech OU, team U224BGC7S3. We checked the two release files on December 14, 2026.",
        "To inspect your file before opening it, open Terminal. Type codesign --verify --verbose=2 followed by a space. Drag the downloaded DMG from Finder into Terminal to add its path, then press Return. Look for “valid on disk” and “satisfies its Designated Requirement.” Stop if verification fails.",
        { intro: "Next, type codesign --display -vv followed by a space, drag in the same file and press Return. Compare the first Authority line and TeamIdentifier with the developer above. See", link: "https://developer.apple.com/documentation/technotes/tn3161-inside-code-signing-certificates", label: "Apple’s explanation of signing certificates" },
        "If you’ve already opened an image of uncertain origin, leave the app untouched. Click the eject icon next to the disk in Finder and download a fresh copy from the official site. If the source, signature or identity is still unclear, keep the image closed and ask the developer or your IT team. A matching signature still leaves the decision to trust the app with you.",
      ],
    },
    {
      label: "The installed copy",
      title: "Which icon should you open tomorrow?",
      body: [
        { intro: "In Finder, double-click the verified DMG. This opens a disk image. In its window, drag Sensay onto Applications and wait for copying to finish. For other installer layouts, check", link: "https://support.apple.com/en-au/guide/mac-help/mh35835/27/mac/27", label: "Apple’s installation instructions" },
        "In the Finder sidebar, click the eject symbol next to the mounted disk. Open Finder → Applications and double-click Sensay there. If you see a routine first-open confirmation, check the app and source before continuing.",
        { intro: "If macOS can’t verify the developer, reports damage or blocks the app, stop and read", link: "https://support.apple.com/en-us/102445", label: "Apple’s guidance on opening downloaded apps", outro: ". Leave your security settings in place." },
        "The useful check is simple. With the disk gone from Finder, can you still find and open Sensay in Applications? If so, installation is complete. A request to use the microphone or Accessibility is a separate decision about what the installed app can do.",
      ],
    },
  ],
  cta: ["Find the copy", "you’ll keep.", "With the installer disk ejected, locate the app in Applications. Use that copy when you set up dictation."],
  related: ["A058", "A004"],
};
