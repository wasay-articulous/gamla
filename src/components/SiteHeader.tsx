import Link from "next/link";
import { getUser } from "@/lib/auth";
import CartLink from "./CartLink";
import MobileMenu from "./MobileMenu";
import SearchForm from "./SearchForm";

const links = [
  { href: "/category/low-light-plants", name: "Low light plants" },
  { href: "/category/bright-light-plants", name: "Bright light plants" },
  { href: "/category/pots", name: "Pots" },
  { href: "/category/soil-and-care", name: "Soil and care" },
];

export default async function SiteHeader() {
  const user = await getUser();

  return (
    <header className="site-header relative z-10 bg-forest text-wall">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-5 sm:gap-5 sm:px-8">
        <Link href="/" className="mr-auto text-2xl font-extrabold tracking-tighter lg:mr-6">
          Gamla
        </Link>
        <nav aria-label="Categories" className="mr-auto hidden gap-6 text-sm font-medium lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 opacity-80 transition-opacity hover:opacity-100">
              {link.name}
            </Link>
          ))}
        </nav>
        <SearchForm className="hidden w-52 text-sm lg:flex" />
        <Link
          href={user ? "/account" : "/sign-in"}
          className="py-2 text-sm font-medium whitespace-nowrap opacity-80 transition-opacity hover:opacity-100"
        >
          {user ? "Account" : "Sign in"}
        </Link>
        <CartLink />
        <MobileMenu>
          <SearchForm />
          <nav aria-label="Categories" className="mt-6 grid gap-1 text-2xl font-bold tracking-tight">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="py-2">
                {link.name}
              </Link>
            ))}
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
