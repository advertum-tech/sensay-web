import type { FigureData } from "./_figures/types";

const ink = "#292922";
const cream = "#fffdf3";
const red = "#fe4a2c";
const sage = "#e7ebad";
const olive = "#30392e";
const lilac = "#d3d4e6";
const navy = "#303751";

function sound(color: string) {
  const crests = [10, 23, 12, 31, 52, 33, 14, 8, 24, 53, 78, 64, 32, 15, 8, 26, 48, 34, 20, 9, 15];
  return <g stroke={color} strokeWidth="5" strokeLinecap="round">
    {crests.map((height, i) => <path key={i} d={`M${i * 9} ${-height / 2}v${height}`} />)}
  </g>;
}

// A story can have its own small motif. Otherwise use the diagram for its figure type.
function storyIllustration(id: string) {
  switch (id) {
    case "A032": return <g>
      <g transform="rotate(-6 208 125)">
        <rect x="86" y="46" width="238" height="162" rx="9" fill={cream} />
        <path d="M86 78h238" />
        {[105, 117, 129].map(x => <circle key={x} cx={x} cy="62" r="3" fill={ink} />)}
        <rect x="106" y="97" width="191" height="24" rx="12" fill={lilac} />
        <path d="M111 148h82m-82 19h53m-53 19h72" strokeWidth="4" />
      </g>
      <path d="m334 157 55 48" strokeWidth="24" />
      <path d="m334 157 55 48" stroke={red} strokeWidth="17" />
      <circle cx="284" cy="111" r="76" fill={ink} />
      <circle cx="284" cy="111" r="67" fill={cream} />
      <g transform="rotate(18 284 111)" strokeWidth="4">
        <path d="m269 87-10-13m40 13 10-13m-53 33-15-7m71 7 15-7m-71 21-16 4m72-4 16 4m-68 9-12 15m60-15 12 15" />
        <circle cx="284" cy="96" r="18" fill={ink} />
        <ellipse cx="284" cy="120" rx="28" ry="29" fill={red} />
        <path d="M256 110h56m-28 0v38" />
      </g>
    </g>;
    case "A360": return <g>
      <g transform="rotate(-8 205 119)">
        <rect x="123" y="33" width="174" height="182" rx="4" fill={cream} />
        <path d="M148 70h78m-78 24h124m-124 24h67m-67 24h115m-115 24h92" strokeWidth="4" />
        <path d="m138 122 93-10m-32-37 5-11 7 9" stroke={red} strokeWidth="5" />
      </g>
      <g transform="rotate(12 312 143)">
        <path d="M312 73V58m-11 0h22m34 35 9-12" strokeWidth="10" />
        <circle cx="312" cy="145" r="75" fill={sage} />
        <circle cx="312" cy="145" r="64" fill={cream} />
        {Array.from({ length: 12 }, (_, i) =>
          <path key={i} d="M312 88v7" transform={`rotate(${i * 30} 312 145)`} />)}
        <path d="M312 145V104a41 41 0 0 1 36 61Z" fill={red} stroke="none" />
        <path d="m312 145 38-42" strokeWidth="4" /><circle cx="312" cy="145" r="5" fill={ink} />
      </g>
    </g>;
    case "A056": return <g>
      <path d="M102 42h195q18 0 18 18v48q0 18-18 18H137l-35 22v-22q-18 0-18-18V60q0-18 18-18Z" fill={cream} />
      <path d="M113 64v39l32-20Z" fill={red} />
      <g transform="translate(165 83) scale(.67)">{sound(ink)}</g>
      <path d="M191 115h186q18 0 18 18v45q0 18-18 18v24l-38-24H191q-18 0-18-18v-45q0-18 18-18Z" fill={olive} />
      <path d="M202 144h162m-162 22h96" stroke={cream} strokeWidth="5" />
      <path d="m322 167 9 9 20-23m-12 19 5 4 20-23" stroke={sage} strokeWidth="3" />
    </g>;
    case "A160": return <g transform="rotate(-6 240 126)">
      <rect x="128" y="54" width="218" height="167" rx="10" fill={ink} />
      <rect x="128" y="44" width="218" height="165" rx="10" fill={cream} />
      <path d="M128 89V54q0-10 10-10h198q10 0 10 10v35Z" fill={red} />
      {[164,237,310].map(x => <rect key={x} x={x-5} y="28" width="10" height="38" rx="5" fill={cream} />)}
      {Array.from({length: 15}, (_, i) => <rect key={i} x={150+i%5*39} y={109+Math.floor(i/5)*32}
        width="17" height="15" rx="2" fill={i === 8 ? red : lilac} stroke="none" />)}
      <ellipse cx="276" cy="149" rx="25" ry="22" stroke={red} strokeWidth="4" />
      <path d="m361 104 24-9m-19 21 23 5M112 156l-24 6" />
    </g>;
    case "A027": return <g>
      <rect x="85" y="46" width="278" height="162" rx="10" fill={cream} />
      <path d="M85 74h278" />
      {[102,115,128].map(x => <circle key={x} cx={x} cy="60" r="3" fill={ink} />)}
      <path d="m148 110-24 28 24 28m55-56 24 28-24 28m-15-65-25 74" strokeWidth="6" />
      <circle cx="319" cy="133" r="76" fill={sage} />
      <path d="M319 81v52l42 19" strokeWidth="6" />
      <circle cx="319" cy="133" r="7" fill={ink} />
      <circle cx="379" cy="181" r="34" fill={red} />
      <path d="M379 164v34m-17-17h34" stroke={cream} strokeWidth="6" />
    </g>;
    case "A317": return <g>
      <g transform="rotate(-5 222 116)">
        <rect x="96" y="61" width="261" height="136" rx="10" fill={olive} />
        <rect x="96" y="52" width="261" height="136" rx="10" fill={cream} />
        {Array.from({ length: 21 }, (_, i) => <rect key={i} width="25" height="22" rx="3"
          x={113+i%7*34} y={67+Math.floor(i/7)*29} fill={i===10 ? red : lilac} />)}
        <rect x="151" y="154" width="145" height="19" rx="4" />
      </g>
      <path d="m277 111 106 54-41 10 23 39-21 11-23-40-26 30Z" fill={red} strokeWidth="3" />
    </g>;
    case "A197": return <g transform="rotate(6 240 126)">
      <path d="M201 71V49q0-13 12-13h54q12 0 12 13v22" strokeWidth="10" />
      <rect x="113" y="65" width="254" height="147" rx="17" fill={cream} />
      <rect x="149" y="65" width="17" height="147" fill={olive} />
      <rect x="314" y="65" width="17" height="147" fill={olive} />
      <path d="M113 107h254" /><rect x="221" y="95" width="38" height="25" rx="5" fill={red} />
      <g transform="translate(191 166) scale(.5)">{sound(ink)}</g>
      <path d="M279 46q108-12 86 55" />
      <path d="m347 109 18-17 23 11 13 59-42 9Z" fill={red} />
      <circle cx="367" cy="111" r="4" fill={cream} />
    </g>;
    case "A203": return <g>
      {[[90,39,cream],[221,96,red]].map(([x,y,color],i) =>
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 5 : -5} 85 60)`}>
          <path d={i ? "M15 0h141q14 0 14 14v76q0 14-14 14h-6v26l-36-26H15Q0 104 0 89V15Q0 0 15 0Z"
            : "M15 0h141q14 0 14 14v76q0 14-14 14H56l-36 26v-26h-5Q0 104 0 89V15Q0 0 15 0Z"} fill={String(color)} />
          {[48,94].map(dx => <path key={dx} transform={`translate(${dx} 27) ${i ? "rotate(180 15 25)" : ""}`}
            d="M31 0Q0 6 0 35a15 15 0 1 0 15-15Q17 10 31 7Z" stroke="none" fill={i ? cream : ink} />)}
        </g>)}
    </g>;
    case "A361": return <g>
      <rect x="80" y="62" width="319" height="122" rx="5" fill={cream} />
      <g transform="translate(103 123)">{sound(ink)}</g>
      <path d="M283 123h95" strokeDasharray="3 7" />
      <path d="M289 44v154m90-154v154" stroke={red} strokeWidth="4" />
      <path d="M289 210v-8m0 4h90m0-4v8" />
      <path d="m281 36 8 10 8-10Zm90 0 8 10 8-10Z" fill={red} stroke={red} strokeWidth="3" />
    </g>;
    case "A168": return <g>
      <rect x="64" y="83" width="352" height="86" rx="43" fill={cream} />
      {[93,282].map(x => <g key={x} transform={`translate(${x} 126) scale(.58)`}>{sound(olive)}</g>)}
      <circle cx="240" cy="126" r="53" fill={red} />
      <path d="M228 106v40m24-40v40" stroke={cream} strokeWidth="11" />
    </g>;
  }
}

// Small, text-free index illustrations. The full article always uses the labelled Figure.
export function coverColor(data: FigureData) {
  return {
    anatomy: lilac, "data-chart": olive, "decision-tree": "#f8c1a8", "before-after": "#eee39f",
    "mind-map": sage, comparison: "#bfcdd9", flowchart: "#eac6ce", architecture: navy,
  }[data.type];
}

export function CoverArt({ id, data, width }: { id: string; data: FigureData; width?: number }) {
  const background = coverColor(data);
  return (
    <svg width={width} height={width && width * 252 / 480} viewBox="0 0 480 252" aria-hidden="true" fill="none" stroke={ink} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={{ background }}>
      {Array.from({ length: 10 }, (_, n) =>
        <path key={n} d={`M0 ${18 + n * 24}H480`} stroke={["architecture","data-chart"].includes(data.type) ? cream : ink}
          strokeDasharray=".01 12" opacity=".19" />)}
      {storyIllustration(id) ?? diagramIllustration(id, data)}
    </svg>
  );
}

function diagramIllustration(id: string, data: FigureData) {
  return (
    <g>
      {data.type === "anatomy" && (id === "A227" ?
        <g transform="rotate(-6 240 126)">
          <rect x="114" y="46" width="252" height="160" fill={cream} rx="9" />
          <path d="M114 72H366M196 104l-32 31 32 31m88-62 32 31-32 31" strokeWidth="5" />
          <path d="M255 94l-30 82" stroke={red} strokeWidth="7" />
          {[134,148,162].map(x => <circle key={x} cx={x} cy="59" r="3" fill={ink} />)}
        </g> :
        <g transform="rotate(-6 240 126)">
          <path d="M109 106 240 18l131 88v112H109Z" fill="#aaaaca" />
          <rect x="132" y="50" width="216" height="138" rx="4" fill={cream} />
          <g transform="translate(150 103)">{sound(red)}</g>
          <path d="m109 106 131 68 131-68v112H109Z" fill="#e9e9f5" />
          <path d="m109 218 113-69q18-11 36 0l113 69Z" fill={cream} />
          <circle cx="240" cy="177" r="12" fill={red} stroke="none" />
          <path d="M87 81 59 65m35 0L83 38m293 117 29-8m-23 23 25 4" />
        </g>)}
      {data.type === "data-chart" && <g stroke={cream}>
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${90+i*30} 44v156`} opacity=".24" strokeWidth="1" />)}
        {data.points.map(({label, value}, i) =>
          <g key={label} transform={`translate(90 ${56 + i * 50})`}>
            <rect width={value * .6} height="26" fill={[red, sage, lilac][i]} stroke="none" />
            <path d={`M${value * .6} -5v36`} strokeWidth="1" />
          </g>)}
        <path d="M90 42v158h305" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${90+i*30} 201v6`} />)}
      </g>}
      {data.type === "decision-tree" && <g>
        <path d="M240 92v40H142v40m98-40h98v40" />
        <path d="m240 26 60 41-60 41-60-41Z" fill={cream} />
        <path d="M231 60a10 10 0 1 1 13 10q-4 2-4 7m0 8v.1" strokeWidth="5" />
        <circle cx="142" cy="184" r="35" fill={red} /><circle cx="338" cy="184" r="35" fill={olive} />
        <path d="m132 174 20 20m0-20-20 20m192-10 10 10 18-21" stroke={cream} strokeWidth="4" />
      </g>}
      {data.type === "mind-map" && <g>
        <path d="M124 68 356 184M124 184 356 68" />
        {[[122,68],[122,184],[358,68],[358,184]].map(([x,y],i) =>
          <g key={i} transform={`translate(${x} ${y}) rotate(${i%2 ? 8 : -8})`}>
            <path d="M-50 24v-42q0-12 12-12h76q12 0 12 12v30q0 12-12 12h-66l-22 13Z" fill={[cream,lilac,red,cream][i]} />
            <g transform="scale(.34) translate(-90 -8)">{sound(ink)}</g>
          </g>)}
        <circle cx="240" cy="126" r="49" strokeDasharray="3 5" />
        <circle cx="240" cy="126" r="42" fill={olive} />
        <g transform="translate(213 126) scale(.3)">{sound(sage)}</g>
      </g>}
      {data.type === "comparison" && (data.options[0].gesture ? <g>
        {[0,1].map(i => <g key={i} transform={`translate(${92+i*170} 61)`}>
          <rect width="126" height="102" y="12" rx="18" fill={ink} />
          <rect width="126" height="102" rx="18" fill={cream} />
          <path d="M18 77h90" opacity=".28" strokeDasharray="1 4"/>
          <path d={i ? "M21 77V26h12v51h60V26h12v51Z" : "M21 77V26h84v51Z"} fill={red} stroke="none" />
          <path d="M48 132h30" />
        </g>)}
      </g> : <g>
        {[0,1].map(i => <g key={i} transform={`translate(${100 + i * 154} 44) rotate(${i?6:-5} 60 80)`}>
          <rect width="126" height="164" fill={cream} rx="4" />
          <rect x="16" y="17" width="54" height="12" fill={red} stroke="none" />
          {Array.from({length:i?10:4},(_,j)=><path key={j} d={`M16 ${46+j*11}h${j%3===2?60:92}`} />)}
        </g>)}
      </g>)}
      {data.type === "architecture" && <g stroke={cream}>
        <rect x="56" y="80" width="122" height="84" rx="6" /><path d="M43 170h148l-13 9H56Z"/>
        <g transform="translate(75 122) scale(.46)">{sound(sage)}</g>
        {[78,113,148].map(y=><g key={y}><rect x="302" y={y} width="122" height="30" rx="5" />
          <path d={`M316 ${y+10}v10m8-10v10m8-10v10`} /><circle cx="408" cy={y+15} r="5" stroke="none" fill={sage}/></g>)}
        <path d="M197 111h86l-11-9m11 9-11 9m11 20h-86l11-9m-11 9 11 9" stroke={sage}/>
      </g>}
      {data.type === "flowchart" && <g>
        <path d="M92 124h296" />
        {[100,240,380].map((x,i) => <circle key={x} cx={x} cy="124" r="50" fill={[cream,olive,sage][i]}/>)}
        <path d="M80 108h40m-40 16h40m-40 16h22m258-15 14 15 26-31" strokeWidth="4"/>
        <g transform="translate(206 124) scale(.38)">{sound(cream)}</g>
      </g>}
      {data.type === "before-after" && <g transform="rotate(-5 240 126)">
        <rect x="88" y="54" width="304" height="144" rx="4" fill={cream} />
        <path d="M116 88h82m18 0h143m-243 35h248m-248 36h106" strokeWidth="6"/>
        <path d="M211 94 369 80m-154 0 154 16" stroke={red} strokeWidth="5"/>
        <path d="M238 170q75-16 121-4" stroke={olive} strokeWidth="5"/>
      </g>}
    </g>
  );
}
