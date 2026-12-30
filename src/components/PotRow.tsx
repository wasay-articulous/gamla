// A flat painted row of potted plants that stands on the kerb below the hero.
function Pot({ x, height }: { x: number; height: number }) {
  const top = 200 - height;
  return (
    <g>
      <rect x={x - 38} y={top} width="76" height="16" fill="#b23a1e" />
      <path d={`M${x - 32} ${top + 16} H${x + 32} L${x + 23} 200 H${x - 23} Z`} fill="#b23a1e" />
      <rect x={x - 30} y={top + 28} width="60" height="7" fill="#ffffff" />
    </g>
  );
}

export default function PotRow() {
  return (
    <svg
      viewBox="0 0 640 200"
      className="block w-full self-end"
      role="img"
      aria-label="Painting of five potted plants in a row"
    >
      {/* Snake plant: tall stiff leaves */}
      <g fill="#0b5a37">
        <path d="M58 122 C46 80 44 50 52 18 C62 50 68 84 68 122 Z" />
        <path d="M44 122 C30 96 24 74 24 48 C40 72 52 96 56 122 Z" />
        <path d="M68 122 C72 92 82 66 98 42 C98 74 90 100 80 122 Z" />
      </g>
      <Pot x={62} height={80} />

      {/* Rubber plant: round leaves on a stem */}
      <g fill="#0b5a37">
        <rect x="187" y="40" width="6" height="92" />
        <ellipse cx="190" cy="30" rx="13" ry="24" />
        <ellipse cx="166" cy="62" rx="26" ry="13" transform="rotate(24 166 62)" />
        <ellipse cx="214" cy="70" rx="26" ry="13" transform="rotate(-24 214 70)" />
        <ellipse cx="164" cy="100" rx="26" ry="13" transform="rotate(24 164 100)" />
        <ellipse cx="216" cy="108" rx="26" ry="13" transform="rotate(-24 216 108)" />
      </g>
      <Pot x={190} height={70} />

      {/* Areca palm: arching fronds */}
      <g fill="none" stroke="#0b5a37" strokeWidth="9" strokeLinecap="round">
        <path d="M320 112 C318 70 320 40 322 12" />
        <path d="M320 112 C308 62 288 38 262 34" />
        <path d="M320 112 C332 62 352 38 378 34" />
        <path d="M320 112 C300 82 278 74 252 80" />
        <path d="M320 112 C340 82 362 74 388 80" />
      </g>
      <Pot x={320} height={88} />

      {/* Aloe vera: short pointed leaves */}
      <g fill="#0b5a37">
        <path d="M438 142 C438 110 442 88 450 66 C458 88 462 110 462 142 Z" />
        <path d="M430 142 C420 118 408 104 394 94 C418 96 440 114 450 142 Z" />
        <path d="M470 142 C480 118 492 104 506 94 C482 96 460 114 450 142 Z" />
      </g>
      <Pot x={450} height={60} />

      {/* Money plant: trailing heart leaves */}
      <g fill="#0b5a37">
        <circle cx="578" cy="96" r="26" />
        <circle cx="552" cy="108" r="18" />
        <circle cx="606" cy="108" r="18" />
        <path d="M534 116 C526 134 528 152 538 168 C548 152 548 134 542 116 Z" />
        <path d="M612 116 C606 134 608 156 618 174 C628 156 628 134 622 116 Z" />
      </g>
      <Pot x={578} height={82} />
    </svg>
  );
}
