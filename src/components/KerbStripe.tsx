// Black and white blocks, like the painted kerbs outside a Karachi nursery.
export default function KerbStripe() {
  return (
    <svg className="block h-4 w-full" aria-hidden="true">
      <defs>
        <pattern id="kerb" width="96" height="16" patternUnits="userSpaceOnUse">
          <rect width="48" height="16" fill="#13231a" />
          <rect x="48" width="48" height="16" fill="#ffffff" />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill="url(#kerb)" />
    </svg>
  );
}
