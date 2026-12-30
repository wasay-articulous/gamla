import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PolicyPage, { Section } from "@/components/PolicyPage";
import { getUser } from "@/lib/auth";
import type { SearchParams } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Gamla about an order, a damaged plant or your data.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const isSent = (await searchParams).sent === "1";
  const user = await getUser();

  return (
    <PolicyPage
      title="Contact"
      intro="Question about a plant or an order? Write to us and we will help."
    >
      {isSent ? (
        <Section title="Thank you">
          <p role="status">We have your message. We will answer by email.</p>
          <p>
            <Link href="/contact" className="text-link">
              Write another message
            </Link>
          </p>
        </Section>
      ) : (
        <Section title="Write to us">
          <ContactForm email={user?.email} />
        </Section>
      )}
      <Section title="What to tell us">
        <ul>
          <li>
            <strong>An order:</strong> the order number. You can see it, and how far your order is, in{" "}
            <Link href="/account" className="text-link">
              My account
            </Link>
            .
          </li>
          <li>
            <strong>A damaged plant:</strong> the order number and what is wrong. Keep a photo of the
            plant. Read{" "}
            <Link href="/returns" className="text-link">
              Returns
            </Link>{" "}
            first.
          </li>
          <li>
            <strong>Your data:</strong> what you want us to do. See{" "}
            <Link href="/privacy" className="text-link">
              Privacy
            </Link>
            .
          </li>
        </ul>
      </Section>
      <Section title="Where we are">
        <p>We are in Karachi and sell online only. There is no shop to visit.</p>
      </Section>
    </PolicyPage>
  );
}
