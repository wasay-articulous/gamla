"use client";

import { usePathname } from "next/navigation";

// <details> opens and closes by itself. The key changes with the page, so the
// menu is closed again after someone picks a link.
export default function MobileMenu({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <details key={pathname} className="group lg:hidden">
      <summary className="cursor-pointer list-none py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <div className="absolute inset-x-0 top-full z-20 bg-forest px-5 pt-2 pb-8">{children}</div>
    </details>
  );
}
