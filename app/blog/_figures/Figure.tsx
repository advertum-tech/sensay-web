import { Fragment, type CSSProperties, type ReactNode } from "react";
import type {
  Edition, FigureData, FlowData, DecisionData, EditData, MapData,
  ChartData, ComparisonData, ArchitectureData,
} from "./types";
import { Anatomy, type Selection } from "./Anatomy";
import { Drawing, Gesture } from "./Drawings";
import f from "./figures.module.css";

export function Flowchart({ data }: { data: FlowData }) {
  return (
    <ol className={f.flow}>
      {data.steps.map(({ icon, label, detail }, index) => (
        <li key={index}>
          {icon && <Drawing icon={icon} />}
          <span className={f.stop}>{String(index + 1).padStart(2, "0")}</span>
          <div><strong>{label}</strong><p>{detail}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function DecisionTree({ data }: { data: DecisionData }) {
  return <>
    <div className={f.question}>{data.question}</div>
    <div className={f.branches}>
      {(["no", "yes"] as const).map(answer => (
        <div key={answer}>
          <span className={f.label}>{answer}</span>
          <strong>{data[answer].label}</strong>
          <p>{data[answer].detail.split(".").map((part, i) =>
            <Fragment key={i}>{i > 0 && <>.<wbr /></>}{part}</Fragment>)}</p>
        </div>
      ))}
    </div>
  </>;
}

export function Comparison({ data }: { data: ComparisonData }) {
  return (
    <table className={f.comparison} aria-label={data.title}>
      <thead>
        <tr>
          <th scope="col" className={f.label}>{data.criterion}</th>
          {data.options.map(({ label, gesture }) => (
            <th key={label} scope="col">
              {gesture && <Gesture gesture={gesture} />}
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map(({ label, values }) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {values.map((value, i) => <td key={i}>{value}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function BeforeAfter({ data }: { data: EditData }) {
  return (
    <div className={f.drafts}>
      {(["before", "after"] as const).map(side => {
        const { label, text, highlight } = data[side];
        const start = highlight ? text.indexOf(highlight) : -1;
        const Mark = side === "before" ? "del" : "mark";
        return (
          <div key={side}>
            <div className={f.label}>{label}</div>
            <blockquote>
              {highlight && start >= 0
                ? <>{text.slice(0, start)}<Mark>{highlight}</Mark>{text.slice(start + highlight.length)}</>
                : text}
            </blockquote>
          </div>
        );
      })}
    </div>
  );
}

export function MindMap({ data }: { data: MapData }) {
  return (
    <div className={f.map}>
      <strong>{data.topic}</strong>
      <dl style={{ "--rows": Math.ceil(data.branches.length / 2) } as CSSProperties}>
        {data.branches.map(({ label, detail }) => (
          <div key={label}>
            <dt className={f.label}>{label}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function DataChart({ data }: { data: ChartData }) {
  const max = Math.max(...data.points.map(p => p.value));
  const order = Math.pow(10, Math.floor(Math.log10(max || 1)));
  const ceiling = Math.ceil((max || 1) / order) * order;
  return <>
    <dl className={f.plot}>
      {data.points.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span className={f.track} aria-hidden="true">
              <i style={{ width: `${100 * value / ceiling}%` }} />
            </span>
            <span>{value} {data.unit}</span>
          </dd>
        </div>
      ))}
      <div className={f.scale} aria-hidden="true">
        <dt></dt>
        <dd>
          <span>{Array.from({ length: 6 }, (_, i) =>
            <span key={i}>{Number((i * ceiling / 5).toPrecision(5))}</span>)}</span>
        </dd>
      </div>
    </dl>
    <div className={f.source}>
      <span className={f.label}>{data.source}</span>
      <p>{data.scope}</p>
    </div>
  </>;
}

export function Architecture({ data }: { data: ArchitectureData }) {
  function node(item: ArchitectureData["from"]) {
    return <div><Drawing icon={item.icon} /><strong>{item.label}</strong><p>{item.detail}</p></div>;
  }
  return (
    <div className={f.architecture}>
      {node(data.from)}
      <div className={f.transfers}>
        <div>
          <span className={f.srOnly}>{data.from.label} sends </span>{data.request}
          <span className={f.srOnly}> to {data.to.label}</span>
        </div>
        <div>
          <span className={f.srOnly}>{data.to.label} returns </span>{data.response}
          <span className={f.srOnly}> to {data.from.label}</span>
        </div>
      </div>
      {node(data.to)}
    </div>
  );
}

function contents(data: FigureData, selection?: Selection): ReactNode {
  switch (data.type) {
    case "anatomy": return <Anatomy data={data} selection={selection} />;
    case "flowchart": return <Flowchart data={data} />;
    case "decision-tree": return <DecisionTree data={data} />;
    case "comparison": return <Comparison data={data} />;
    case "before-after": return <BeforeAfter data={data} />;
    case "mind-map": return <MindMap data={data} />;
    case "data-chart": return <DataChart data={data} />;
    case "architecture": return <Architecture data={data} />;
  }
}

type FigureProps = {
  data: FigureData;
  number: number;
  edition: Edition;
  id?: string;
  cover?: boolean;
  selection?: Selection;
};

export function Figure({ data, number, edition, id, cover, selection }: FigureProps) {
  // A chart without its measurement context is not suitable for publication.
  if (data.type === "data-chart" && (!data.source.trim() || !data.scope.trim() || !data.unit.trim()
    || !data.points.length || data.points.some(p => !Number.isFinite(p.value) || p.value < 0))) return null;

  return (
    <figure id={id} className={f.figure} data-kind={data.type} data-edition={edition} data-cover={cover}>
      <figcaption className={f.caption}>
        <span>Fig. {String(number).padStart(2, "0")}</span> {data.title}
      </figcaption>
      {contents(data, selection)}
    </figure>
  );
}
