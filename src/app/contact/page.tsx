import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { Section } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Gamla about an order, a damaged plant or your data.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="Contact"
      intro="Question about a plant or an order? Write to us and we will help."
    >
      <Section title="Write to us">
        <p>
          Gamla is run by one student, so we answer messages on{" "}
          <a href="https://github.com/wasay-articulous/gamla/issues" className="text-link">
            our GitHub page
          </a>
          . You need a free GitHub account to write there.
        </p>
        <p>
          <strong>Everyone can read those messages.</strong> Give your order number only. Never write
          your address, phone number, email or password.
        </p>
      </Section>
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
            <strong>A damaged plant:</strong> the order number and a photo of the plant. Read{" "}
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
