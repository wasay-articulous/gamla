import type { Metadata } from "next";
import { signOut } from "@/actions/auth";
import ActionForm from "@/components/ActionForm";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-sign text-5xl leading-none text-board">Hello, {user.name}</h1>
      <p className="mt-2 text-lg">Signed in as {user.email}</p>
      <div className="mt-4">
        <ActionForm
          action={signOut}
          button="Sign out"
          buttonClassName="border-2 border-ink px-4 py-2 font-bold hover:bg-paint"
        />
      </div>
    </div>
  );
}
