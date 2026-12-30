import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="bg-board text-paint">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="painted-letters font-sign text-4xl leading-none [--letter-shade:#13231a]"
        >
          Gamla
        </Link>
        <span
          lang="ur"
          dir="rtl"
          className="painted-letters font-sign text-4xl leading-none [--letter-shade:#13231a]"
        >
          گملا
        </span>
      </div>
    </header>
  );
}
