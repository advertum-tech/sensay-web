import type { FigureData } from "@/app/blog/_figures/types";

type Block = string
  | { quote: string }
  | { template: string; label: string }
  | ({ intro: string; label: string; outro?: string } & ({ link: string } | { storyId: string }))
  | { image: string; alt: string; caption: string }
  | { figure: FigureData };

type Chapter = {
  label: string;
  title: string;
  body: Block[];
};

export type StorySource = {
  id: string;
  status: "draft" | "published";
  publishedAt?: string;
  updatedAt?: string;
  topic: string;
  headline: [string, string];
  /** A direct answer to the reader’s question. Shown in the article, metadata and Markdown. */
  summary: string;
  dataset?: {
    title: string;
    scope: string;
    rows: { metric: string; percentile: string; milliseconds: number }[];
  };
  cover: FigureData;
  coverPlacement?: "top" | "afterFirstChapter";
  lead: string;
  chapters: Chapter[];
  cta: [title: string, emphasis: string, instruction: string];
  related: [string, string];
};
