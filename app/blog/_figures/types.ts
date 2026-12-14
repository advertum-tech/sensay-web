export type Edition = "editorial" | "balanced";

type Heading = { title: string };
type Note = { label: string; detail: string };
type Passage = { label: string; text: string; highlight?: string };
type Option = { label: string; gesture?: "hold" | "toggle" };
type Node = Note & { icon: "desktop" | "server" | "field" | "voice" };
type Step = Note & { icon?: "field" | "key" | "voice" | "text" };
type Triple = [string, string, string];

export type AnatomyData = Heading & {
  type: "anatomy";
  labels: Triple;
  examples: [{ label: string; parts: Triple }, ...{ label: string; parts: Triple }[]];
};

export type FlowData = Heading & { type: "flowchart"; steps: [Step, Step, ...Step[]] };
export type DecisionData = Heading & { type: "decision-tree"; question: string; yes: Note; no: Note };
export type ComparisonData = Heading & {
  type: "comparison";
  criterion: string;
  options: [Option, Option];
  rows: { label: string; values: [string, string] }[];
};
export type EditData = Heading & { type: "before-after"; before: Passage; after: Passage };
export type MapData = Heading & { type: "mind-map"; topic: string; branches: Note[] };
export type ChartData = Heading & {
  type: "data-chart";
  unit: string;
  source: string;
  scope: string;
  points: { label: string; value: number }[];
};
export type ArchitectureData = Heading & {
  type: "architecture";
  from: Node;
  to: Node;
  request: string;
  response: string;
};

export type FigureData = AnatomyData | FlowData | DecisionData | ComparisonData | EditData
  | MapData | ChartData | ArchitectureData;
