import type { StorySource } from "./types";

export const story358: StorySource = {
  id: "A358",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-20T16:21:00Z",
  topic: "Accuracy tests",
  headline: [
    "Test dictation accuracy",
    "on your own writing"
  ],
  summary: "Test dictation on your own lines that contain a name, a number and a word that changes the job, like “don’t.” Read the same line three times into each app with the same mic and language, then change one setting and run three more takes. Count the misses for each detail and the seconds you spend fixing them. That tells you which app suits your lines, not which app is best for everyone.",
  cover: {
    type: "flowchart",
    title: "A small test you can run again",
    steps: [
      {
        label: "Reference",
        detail: "Save the intended words and mark the name, the number and the word that changes the job."
      },
      {
        label: "Three takes each",
        detail: "Read the same line into both apps in alternating order. Same mic, language and target note. Fix nothing between takes."
      },
      {
        label: "Differences",
        detail: "Compare each result with what you actually said. After the last take, time each fix in a separate document."
      },
      {
        label: "One change",
        detail: "Change one setting in one app, aimed at the error you saw. Run three more takes and compare the same detail."
      }
    ]
  },
  lead: "At a pottery studio, “glaze the outside only” is a perfectly ordinary instruction. Lose the last word and a student may glaze both sides. A paragraph from a newspaper might never give your tools that particular opportunity.",
  chapters: [
    {
      label: "Your sample",
      title: "Build a tiny answer key",
      body: [
        "Take three recent lines you can safely reuse. Include an ordinary sentence, one term you often correct and an instruction with a condition. Replace personal details. Write down exactly how you’ll read numbers and abbreviations. Decide in advance whether a spelling variant matters.",
        "Use the same mic, room, language and target field. Note any automatic rewriting. Read each line naturally into app A and then B. If you stumble, set that pair aside and repeat it for both. You’re comparing complete apps with separate readings, so variations in your delivery still count as a limitation."
      ]
    },
    {
      label: "The record",
      title: "Keep the first result",
      body: [
        {
          label: "One pair of attempts",
          template: "Intended words —\nEssential detail —\nApp order —\nApp A automatic rewriting —\nApp A before manual edits —\nApp B automatic rewriting —\nApp B before manual edits —\nMeaning changed in A or B? —\nCorrection needed —"
        },
        "“Glaze the outside only” and “Glaze the outside” differ by one missing word. Mark that as a change in scope. A missing final period can go in a separate punctuation column.",
        "Read the set again, B first. If the missing condition follows one app across both rounds, try a fresh instruction with “only.” If it follows whichever take came second, you haven’t isolated an app difference."
      ]
    },
    {
      label: "Two apps",
      title: "Read one line three times into each app",
      body: [
        "The pair check above is a quick first pass. When you’re choosing between two apps, give one line more takes. Suppose you’re choosing between two desktop apps for studio notes. Use one line that carries all three risks at once: a name, a number and a negation.",
        { quote: "Give Maya fifteen blue bowls, but don’t glaze the inside." },
        "Before the first take, set both apps to the same language and the same microphone. Open a blank note as the target in both cases. Write down each app’s cleanup or rewrite setting as it is now. Don’t change anything yet.",
        "Read the line three times into each app in this order: A, B, B, A, A, B. Alternating means neither app always gets your first, freshest reading. Wait until the text lands before you start the next take.",
        {
          intro: "Don’t fix words inside either app between takes. Some apps learn from your corrections.",
          link: "https://www.typeless.com/help/quickstart/history-and-dictionary",
          label: "Typeless, for example",
          outro: ", adds a word you correct after dictating to its dictionary automatically. A fix after take one could change take two, and you’d no longer be comparing the same setup."
        },
        "For each take, copy what landed in the note. If the app also keeps a history, copy that entry too. When the history and the note differ, decide which one you’re judging before you count errors. You care about the note: that’s the text you’d send.",
        "Time the fixes only after the last take of the last round. Paste each copied take into a separate plain document, not the note the apps type into. Start a stopwatch, edit the line by hand until it matches the reference, and stop. A take with one wrong letter in “Maya” and a take that lost “don’t” can both count as one error. The seconds show which one costs you more.",
        {
          label: "One take",
          template: "Take (1–6) —\nApp —\nText in the note —\nName right? (Maya) —\nNumber right? (fifteen or 15) —\nNegation kept? (don’t) —\nOther changes —\nSeconds to fix —"
        },
        "Read the counts one detail at a time. If app A misses “Maya” in all three takes and app B gets it every time, you’ve found a pattern worth acting on. If a miss shows up once in three takes, listen to that take before you blame the app. A cough or a rushed word can explain one miss.",
        "Treat a lost “don’t” as worse than a misspelled name, even if both count as one error. “Glaze the inside” is a clear instruction that’s the opposite of yours. A reader may notice “Maia” and still hand the bowls to the right person.",
        {
          intro: "If one app gets more words right but you spend longer fixing its mistakes, read",
          storyId: "A360",
          label: "accuracy vs. editing time",
          outro: " before you choose."
        }
      ]
    },
    {
      label: "One setting",
      title: "Change one setting and run three more takes",
      body: [
        "Pick the setting that targets the error you saw. Change only that setting, in only one app, then run three more takes of the same line with the same microphone. If you also move to a quieter room, you won’t know which change helped.",
        {
          intro: "If the name keeps coming out wrong, add it to the app’s word list. Wispr Flow’s",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Dictionary",
          outro: " is meant for names and terms. On Mac and Windows, select Add new and enter the word with the spelling and capitalization you want."
        },
        {
          intro: "In Superwhisper, the",
          link: "https://superwhisper.com/docs/modes/built-in.md",
          label: "Voice to text mode",
          outro: " still uses your Vocabulary. Add “Maya” there before the second round."
        },
        {
          intro: "If the app changed words you said correctly, lower its cleanup level. Flow’s",
          link: "https://docs.wisprflow.ai/articles/4283510616-Auto-Cleanup%3A-control-how-much-Flow-edits-your-dictation",
          label: "Auto Cleanup",
          outro: " uses Light when no level is set. None pastes the raw transcript, filler words and false starts included."
        },
        {
          intro: "A new Superwhisper install starts with one mode, Default, which uses the Message preset. That preset fixes grammar and punctuation. The",
          link: "https://superwhisper.com/docs/modes/built-in.md",
          label: "Voice to text mode",
          outro: " is transcription only, with no AI processing. Switching between those two modes is the one change for this round."
        },
        "If one of your apps is Sensay, there’s no cleanup level to lower. Sensay doesn’t rewrite your wording automatically, so a wrong word in the inserted line comes from recognition. On macOS and Linux, the setting you can change is where recognition runs: the hosted service, or Local with a speech server you run yourself.",
        "We checked the publisher pages for these settings on December 20, 2026. We didn’t run either third-party app for this section, so there are no results here to copy. Your six takes are the result.",
        "Compare the same detail before and after. If “Maya” went from three misses to none after you added it to the word list, the entry helped this line in this app. Then dictate a new sentence with Maya in a different spot, such as “Maya fired the last kiln load.” If the name holds there too, the fix isn’t tied to one phrasing.",
        "If nothing changed, put the setting back and write that down too. A setting that didn’t help your line is still a finding. It doesn’t make either app better or worse for someone else’s names."
      ]
    },
    {
      label: "Model test",
      title: "Two different ways to lose the glaze",
      body: [
        "The test above compares complete apps. This one is narrower: it compares two speech recognition models on the same recordings, with no app or text field involved.",
        "On December 16, 2026, we rendered three English sentences with the Samantha voice on macOS 26.6.2 at 165 words per minute. We gave the same 16 kHz mono WAV files to two local recognizers on an M3 Pro, first in the order below and then in reverse. Each recognizer returned the same words on both passes.",
        {
          figure: {
            type: "comparison",
            title: "Two speech models, not apps: synthetic recordings and unedited transcripts",
            criterion: "Reference",
            options: [{ label: "Whisper small Q5_1" }, { label: "Parakeet v3" }],
            rows: [
              { label: "Glaze the outside only.", values: ["Glace the outside only.", "Place the outside only."] },
              { label: "Give Maya fifteen blue bowls.", values: ["Give my you 15 blue bowls.", "Give Maya 15 blue bowls."] },
              {
                label: "Place the bisque on the top shelf.",
                values: ["Place the bisque on the top shelf.", "Place the bisque on the top shelf."],
              },
            ],
          },
        },
        "Imagine you’re handing out the bowls. Both outputs preserve the quantity, but only one still tells you who should get them. In the first line, a student following “Place” would have no instruction to apply glaze at all.",
        {
          intro: "For the",
          storyId: "A359",
          label: "word error rate",
          outro: ", we ignored case and punctuation and counted “15” and “fifteen” as the same word. Across 16 reference words, Whisper changed “Glaze” to “Glace” and “Maya” to “my you” for two substitutions and one insertion (3/16, or 18.75%). Parakeet made one substitution (1/16, or 6.25%). Replaying the same audio doesn’t give us 16 more independent words.",
        },
        {
          intro: "We used",
          link: "https://huggingface.co/ggerganov/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 with multilingual small Q5_1 and English selected. For Parakeet TDT 0.6B v3 we used the Sensay local service with NeMo 2.5.0 on CPU. The results describe these files and settings. We didn’t compare the complete Sensay and Handy apps or record a person at work.",
        },
        {
          intro: "If your studio uses names in several languages, try the",
          storyId: "A048",
          label: "Spanish concert cues",
          outro: " with the names from your own roster.",
        },
      ],
    }
  ],
  cta: [
    "Bring one",
    "real line.",
    "Choose the sentence you corrected twice last week. Save the original wording, then read it three times into each app before you change any setting."
  ],
  related: [
    "A360",
    "A175"
  ]
};
