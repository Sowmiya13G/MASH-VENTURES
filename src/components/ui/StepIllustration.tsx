/** Small original line drawings for the booking steps. Strokes draw in via [data-draw]. */

const s = { pathLength: 1, className: "ill-stroke" } as const;
const accent = { pathLength: 1, className: "ill-stroke text-mash-red" } as const;

function Message() {
  return (
    <>
      <rect {...s} x="10" y="14" width="56" height="38" rx="8" />
      <path {...s} d="M24 52 L20 64 L36 52" />
      <line {...s} x1="22" x2="54" y1="28" y2="28" />
      <line {...s} x1="22" x2="44" y1="38" y2="38" />
      <rect {...s} x="62" y="34" width="34" height="34" rx="5" />
      <line {...s} x1="62" x2="96" y1="44" y2="44" />
      <line {...s} x1="70" x2="70" y1="30" y2="38" />
      <line {...s} x1="88" x2="88" y1="30" y2="38" />
      <rect {...accent} x="74" y="52" width="10" height="9" rx="2" />
    </>
  );
}

function FloorPlan() {
  return (
    <>
      <rect {...s} x="10" y="10" width="86" height="60" rx="4" />
      <line {...s} x1="40" x2="40" y1="10" y2="34" />
      <line {...s} x1="66" x2="96" y1="46" y2="46" />
      <rect {...s} x="18" y="50" width="20" height="12" rx="2" />
      <path {...accent} d="M28 50 C 34 30, 58 30, 62 22 S 80 30, 82 38" strokeDasharray="0.04 0.03" />
      <circle {...accent} cx="82" cy="38" r="4" />
    </>
  );
}

function Arrive() {
  return (
    <>
      <path {...s} d="M8 60 H98" />
      <rect {...s} x="12" y="26" width="50" height="28" rx="4" />
      <path {...s} d="M62 34 H80 L92 46 V54 H62 Z" />
      <circle {...s} cx="26" cy="58" r="6" />
      <circle {...s} cx="78" cy="58" r="6" />
      <rect {...accent} x="28" y="12" width="18" height="12" rx="4" />
      <line {...accent} x1="37" x2="37" y1="24" y2="26" />
    </>
  );
}

const art = [Message, FloorPlan, Arrive];

export default function StepIllustration({ index, className = "" }: { index: number; className?: string }) {
  const Art = art[index] ?? Message;
  return (
    <svg
      viewBox="0 0 106 76"
      aria-hidden="true"
      data-draw
      className={`text-chrome/60 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Art />
    </svg>
  );
}
