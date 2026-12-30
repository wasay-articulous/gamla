import { lightLevels, wateringLevels } from "@/lib/care";

type Props = {
  light: string | null;
  watering: string | null;
  petSafe: boolean | null;
};

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

const sun = (
  <Icon>
    <circle cx="12" cy="12" r="5" />
    <path d="M11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM3.5 4.9 4.9 3.5l2.8 2.8-1.4 1.4zM16.3 17.7l1.4-1.4 2.8 2.8-1.4 1.4zM19.1 3.5l1.4 1.4-2.8 2.8-1.4-1.4zM6.3 16.3l1.4 1.4-2.8 2.8-1.4-1.4z" />
  </Icon>
);

const drop = (
  <Icon>
    <path d="M12 1.5c4 5 7 9 7 13a7 7 0 0 1-14 0c0-4 3-8 7-13z" />
  </Icon>
);

const paw = (
  <Icon>
    <ellipse cx="5" cy="11" rx="2.3" ry="3" />
    <ellipse cx="9.3" cy="6" rx="2.3" ry="3.2" />
    <ellipse cx="14.7" cy="6" rx="2.3" ry="3.2" />
    <ellipse cx="19" cy="11" rx="2.3" ry="3" />
    <path d="M12 11c3.5 0 7 4.2 7 7.4 0 2-1.6 3.1-3.3 3.1-1.5 0-2.3-.7-3.7-.7s-2.2.7-3.7.7C6.6 21.5 5 20.4 5 18.4 5 15.2 8.5 11 12 11z" />
  </Icon>
);

// The nursery tag tied to every plant: light, water and pet safety.
export default function PlantTag({ light, watering, petSafe }: Props) {
  // Pots and soil have no plant data, so they get no tag.
  if (!light || !watering) return null;

  return (
    <div className="plant-tag bg-paint text-ink">
      <ul className="space-y-1 py-3 pr-1 pl-8 text-[0.95rem] leading-tight font-semibold">
        <li className="flex items-center gap-1.5">
          {sun} {lightLevels[light].label}
        </li>
        <li className="flex items-center gap-1.5">
          {drop} {wateringLevels[watering].label}
        </li>
        <li className={`flex items-center gap-1.5 ${petSafe ? "text-board" : "text-geru-dark"}`}>
          {paw} {petSafe ? "Pet safe" : "Not pet safe"}
        </li>
      </ul>
    </div>
  );
}
