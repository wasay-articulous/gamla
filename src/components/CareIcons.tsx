import { lightLevels, wateringLevels } from "@/lib/care";

type Props = {
  light: string | null;
  watering: string | null;
  petSafe: boolean | null;
  // On the product page each icon has its words next to it.
  showWords?: boolean;
};

// How full each icon is drawn: more light or more water is a fuller icon.
const fullness: Record<string, number> = { low: 0, shade: 50, sun: 100, rarely: 30, weekly: 60, often: 100 };

const rays = "M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1";
const drop = "M12 2.5c3.8 4.7 6.5 8.4 6.5 12a6.5 6.5 0 0 1-13 0c0-3.6 2.7-7.3 6.5-12z";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Draws the same shape twice: an outline, and a filled one cut off at a height.
function Filled({ shape, amount }: { shape: string; amount: number }) {
  return (
    <>
      <path d={shape} />
      <path d={shape} fill="currentColor" stroke="none" style={{ clipPath: `inset(${100 - amount}% 0 0 0)`, transformBox: "fill-box" }} />
    </>
  );
}

// Small icons for light, water and pet safety. Pots and soil have none.
export default function CareIcons({ light, watering, petSafe, showWords = false }: Props) {
  if (!light || !watering) return null;

  const items = [
    {
      words: lightLevels[light].label,
      icon: (
        <Icon>
          <Filled shape="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" amount={fullness[light]} />
          <path d={rays} />
        </Icon>
      ),
    },
    {
      words: wateringLevels[watering].label,
      icon: (
        <Icon>
          <Filled shape={drop} amount={fullness[watering]} />
        </Icon>
      ),
    },
    {
      words: petSafe ? "Pet safe" : "Not pet safe",
      icon: (
        <Icon>
          <g fill="currentColor" stroke="none">
            <ellipse cx="5" cy="11" rx="2" ry="2.7" />
            <ellipse cx="9.3" cy="6.2" rx="2" ry="2.9" />
            <ellipse cx="14.7" cy="6.2" rx="2" ry="2.9" />
            <ellipse cx="19" cy="11" rx="2" ry="2.7" />
            <path d="M12 11.5c3.3 0 6.4 3.9 6.4 6.8 0 1.9-1.5 2.9-3 2.9-1.4 0-2.1-.6-3.4-.6s-2 .6-3.4.6c-1.5 0-3-1-3-2.9 0-2.9 3.1-6.8 6.4-6.8z" />
          </g>
          {/* A line through the paw, with a gap in the page colour so it stands out. */}
          {!petSafe && (
            <>
              <path d="M3 3l18 18" stroke="var(--color-paper)" strokeWidth="4.5" />
              <path d="M3 3l18 18" strokeWidth="2" />
            </>
          )}
        </Icon>
      ),
    },
  ];

  return (
    <ul className={showWords ? "flex flex-wrap gap-x-6 gap-y-2 text-sm" : "flex gap-1.5 text-leaf"}>
      {items.map((item) => (
        <li key={item.words} title={item.words} className="flex items-center gap-2">
          {item.icon}
          <span className={showWords ? "" : "sr-only"}>{item.words}</span>
        </li>
      ))}
    </ul>
  );
}
