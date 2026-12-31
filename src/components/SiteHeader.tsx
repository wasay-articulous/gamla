import Link from "next/link";
import { getUser } from "@/lib/auth";
import CartLink from "./CartLink";
import MobileMenu from "./MobileMenu";
import SearchForm from "./SearchForm";
import SignOutButton from "./SignOutButton";

const links = [
  { href: "/category/low-light-plants", name: "Low light plants" },
  { href: "/category/bright-light-plants", name: "Bright light plants" },
  { href: "/category/pots", name: "Pots" },
  { href: "/category/soil-and-care", name: "Soil and care" },
];

const quietLink = "py-2 text-sm font-medium whitespace-nowrap opacity-80 transition-opacity hover:opacity-100";

export default async function SiteHeader() {
  const user = await getUser();

  return (
    // Above the bar at the bottom of phones (z-20), so that never covers the open menu.
    <header className="site-header relative z-30 bg-forest text-wall">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-5 sm:gap-5 sm:px-8">
        <Link href="/" className="mr-auto text-2xl font-extrabold tracking-tighter lg:mr-6">
          Gamla
        </Link>
        <nav aria-label="Categories" className="mr-auto hidden shrink-0 gap-5 text-sm font-medium lg:flex xl:gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 opacity-80 transition-opacity hover:opacity-100">
              {link.name}
            </Link>
          ))}
        </nav>
        {/* The search box is the only part that gets narrower on a small laptop. */}
        <SearchForm className="hidden w-52 min-w-36 text-sm lg:flex" />
        <Link href={user ? "/account" : "/sign-in"} className={quietLink}>
          {user ? "Account" : "Sign in"}
        </Link>
        {user && <SignOutButton className={`hidden lg:block ${quietLink}`} />}
        <CartLink />
        {/* The key closes the menu after signing out, also on the home page. */}
        <MobileMenu key={user ? "signed-in" : "signed-out"}>
          <SearchForm />
          <nav aria-label="Categories" className="mt-6 grid gap-1 text-2xl font-bold tracking-tight">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="py-2">
                {link.name}
              </Link>
            ))}
          </nav>
          {user && (
            <div className="mt-5 flex gap-8 border-t border-wall/20 pt-4 font-medium">
              <Link href="/account" className="py-2">
                Account
              </Link>
              <SignOutButton className="py-2" />
            </div>
          )}
        </MobileMenu>
      </div>
    </header>
  );
}
