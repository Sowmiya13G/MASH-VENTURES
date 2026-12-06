/**
 * Original line illustrations for MASH units, drawn as engineering sheets.
 * Not renders and not any existing character: generic, geometric figures whose
 * proportions differ per unit. Every stroke has pathLength=1 so the scroll
 * choreography can draw it in ([data-draw]); without JS the drawing simply shows.
 */

type Build = {
  head: [w: number, h: number];
  shoulder: number;
  torso: number;
  waist: number;
  arm: number;
  leg: number;
  legW: number;
  fin?: boolean;
  pads?: boolean;
};

const builds: Record<string, Build> = {
  "001": { head: [34, 30], shoulder: 104, torso: 72, waist: 44, arm: 14, leg: 92, legW: 17 },
  "002": { head: [28, 32], shoulder: 112, torso: 88, waist: 40, arm: 13, leg: 108, legW: 16, fin: true },
  "003": { head: [30, 24], shoulder: 150, torso: 80, waist: 62, arm: 22, leg: 80, legW: 26, pads: true },
  "004": { head: [32, 28], shoulder: 110, torso: 78, waist: 48, arm: 15, leg: 96, legW: 19 },
};

const CX = 120;
const GROUND = 272;

function Figure({ b, dashed }: { b: Build; dashed?: boolean }) {
  const hipY = GROUND - 8 - b.leg;
  const shY = hipY - b.torso;
  const [hw, hh] = b.head;
  const headY = shY - 10 - hh;
  const half = b.shoulder / 2;
  const inner = half - b.arm - 6;
  const s = { pathLength: 1, className: "ill-stroke", strokeDasharray: dashed ? "0.012 0.012" : undefined };

  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round">
      {/* head + visor */}
      <rect {...s} x={CX - hw / 2} y={headY} width={hw} height={hh} rx={7} />
      <line {...s} x1={CX - hw / 2 + 6} x2={CX + hw / 2 - 6} y1={headY + hh * 0.48} y2={headY + hh * 0.48} className="ill-stroke text-mash-red" stroke="currentColor" />
      {b.fin && <path {...s} d={`M${CX} ${headY} L${CX} ${headY - 14} M${CX - 6} ${headY - 4} L${CX} ${headY - 14} L${CX + 6} ${headY - 4}`} />}
      <line {...s} x1={CX} x2={CX} y1={headY + hh} y2={shY} />
      {/* torso */}
      <path {...s} d={`M${CX - inner} ${shY} L${CX + inner} ${shY} L${CX + b.waist / 2} ${hipY} L${CX - b.waist / 2} ${hipY} Z`} />
      <path {...s} d={`M${CX - inner + 10} ${shY + 12} L${CX + inner - 10} ${shY + 12} L${CX + b.waist / 2 - 6} ${shY + b.torso * 0.55} L${CX - b.waist / 2 + 6} ${shY + b.torso * 0.55} Z`} />
      <circle {...s} cx={CX} cy={shY + b.torso * 0.32} r={5} className="ill-stroke text-mash-red" stroke="currentColor" />
      <rect {...s} x={CX - b.waist / 2 - 4} y={hipY} width={b.waist + 8} height={10} rx={3} />
      {/* shoulders + arms */}
      {[-1, 1].map((side) => {
        const x = side < 0 ? CX - half : CX + half - b.arm;
        const padW = b.arm + (b.pads ? 18 : 8);
        const padX = side < 0 ? CX - half - (b.pads ? 10 : 4) : CX + half - b.arm - (b.pads ? 8 : 4);
        const upper = b.torso * 0.55;
        return (
          <g key={side}>
            <rect {...s} x={padX} y={shY - 4} width={padW} height={b.pads ? 30 : 22} rx={b.pads ? 9 : 6} />
            <rect {...s} x={x} y={shY + 20} width={b.arm} height={upper} rx={4} />
            <rect {...s} x={x + side * 2} y={shY + 24 + upper} width={b.arm} height={b.torso * 0.5} rx={4} />
            <rect {...s} x={x + side * 2 + 1} y={shY + 26 + upper + b.torso * 0.5} width={b.arm - 2} height={10} rx={3} />
          </g>
        );
      })}
      {/* legs */}
      {[-1, 1].map((side) => {
        const x = side < 0 ? CX - 5 - b.legW : CX + 5;
        const knee = hipY + 12 + b.leg * 0.45;
        return (
          <g key={side}>
            <rect {...s} x={x} y={hipY + 12} width={b.legW} height={b.leg * 0.45 - 2} rx={4} />
            <rect {...s} x={x} y={knee + 2} width={b.legW} height={b.leg * 0.5 - 10} rx={4} />
            <rect {...s} x={x - (side < 0 ? 6 : 0)} y={GROUND - 10} width={b.legW + 6} height={10} rx={3} />
          </g>
        );
      })}
    </g>
  );
}

export default function UnitIllustration({
  unitId,
  label,
  note,
  className = "",
  figure = true,
}: {
  unitId: string;
  label: string;
  note?: string;
  className?: string;
  /** false: draw only the sheet (grid, labels, ground ring) so a live 3D model can stand on it */
  figure?: boolean;
}) {
  const b = builds[unitId] ?? builds["004"];
  const dashed = unitId === "004";
  const top = GROUND - 8 - b.leg - b.torso - 10 - b.head[1] - (b.fin ? 14 : 0);
  const gid = `grid-${unitId}`;

  return (
    <svg
      viewBox="0 0 240 300"
      role="img"
      aria-label={label}
      data-draw
      className={`h-full w-full text-chrome/70 ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={gid} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="240" height="300" fill={`url(#${gid})`} />

      {/* sheet furniture */}
      <g className="font-mono" fill="currentColor" fillOpacity="0.5" fontSize="7" letterSpacing="1">
        <text x="14" y="20">UNIT {unitId}</text>
        <text x="226" y="20" textAnchor="end">{note ?? "FRONT ELEVATION"}</text>
        <text x="226" y="292" textAnchor="end">SHEET {unitId.slice(-1)}/4</text>
      </g>
      <g fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.75">
        <line pathLength={1} className="ill-stroke" x1="26" x2="214" y1={GROUND} y2={GROUND} />
        <line pathLength={1} className="ill-stroke" x1="24" x2="24" y1={top} y2={GROUND} />
        <line x1="20" x2="28" y1={top} y2={top} />
        <line x1="20" x2="28" y1={GROUND} y2={GROUND} />
      </g>

      {unitId === "001" && (
        <ellipse
          pathLength={1}
          className="ill-stroke text-mash-red"
          cx={CX}
          cy={GROUND}
          rx="82"
          ry="12"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
      )}

      {figure && <Figure b={b} dashed={dashed} />}
    </svg>
  );
}
