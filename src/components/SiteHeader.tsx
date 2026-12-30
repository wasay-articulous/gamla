import Form from "next/form";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import CartLink from "./CartLink";

const links = [
  { href: "/category/low-light-plants", name: "Low light plants" },
  { href: "/category/bright-light-plants", name: "Bright light plants" },
  { href: "/category/pots", name: "Pots" },
  { href: "/category/soil-and-care", name: "Soil and care" },
];

export default async function SiteHeader() {
  const user = await getUser();

  return (
    <header>
      <div className="bg-board text-paint">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="painted-letters flex items-baseline gap-3 font-sign text-4xl leading-none [--letter-shade:#13231a]"
          >
            Gamla <span lang="ur">گملا</span>
          </Link>
          <div className="flex items-center gap-4 sm:order-last">
            <Link
              href={user ? "/account" : "/sign-in"}
              className="py-2 font-semibold hover:text-wall hover:underline"
            >
              {user ? "My account" : "Sign in"}
            </Link>
            <CartLink />
          </div>
          {/* Sends the visitor to /shop?q=whatever-they-typed */}
          <Form action="/shop" className="flex w-full sm:w-96">
            <input
              type="search"
              name="q"
              aria-label="Search plants, pots and soil"
              placeholder="Search, for example palm"
              maxLength={60}
              className="h-12 min-w-0 flex-1 bg-wall px-3 text-ink placeholder:text-ink/70"
            />
            <button className="h-12 bg-paint px-4 font-bold text-ink hover:bg-wall">Search</button>
          </Form>
        </div>
      </div>
      <nav aria-label="Categories" className="bg-ink text-wall">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 px-4 py-1 font-semibold sm:flex sm:px-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block py-2 hover:text-paint hover:underline">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
