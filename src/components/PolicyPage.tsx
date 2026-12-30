import Link from "next/link";

const pages = [
  { href: "/contact", name: "Contact" },
  { href: "/delivery", name: "Delivery" },
  { href: "/returns", name: "Returns" },
  { href: "/privacy", name: "Privacy" },
];

// The same four links are in the footer of every page.
export function PolicyLinks({ className }: { className: string }) {
  return (
    <nav aria-label="Help and policies" className={className}>
      {pages.map((page) => (
        <Link key={page.href} href={page.href} className="underline-offset-4 hover:underline">
          {page.name}
        </Link>
      ))}
    </nav>
  );
}

type Props = { title: string; intro: string; children: React.ReactNode };

// The layout shared by the contact, delivery, returns and privacy pages.
export default function PolicyPage({ title, intro, children }: Props) {
  return (
    <div className="page">
      <h1 className="headline text-5xl sm:text-7xl">{title}</h1>
      <p className="mt-5 max-w-xl text-lg">{intro}</p>
      <p className="mt-5 max-w-xl text-sm text-soft">
        Gamla is a demo store for a university project. No real orders are delivered. These are the
        rules the store would follow.
      </p>
      <div className="mt-14 max-w-xl space-y-12">{children}</div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{children}</div>
    </section>
  );
}
