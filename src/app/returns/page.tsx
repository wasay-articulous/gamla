import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { Section } from "@/components/PolicyPage";
import { DELIVERY_FEE, formatPrice } from "@/lib/money";

export const metadata: Metadata = {
  title: "Returns and damaged plants",
  description:
    "What to do if your plant arrives damaged, and which pots, soil and care products you can send back to Gamla.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Returns"
      intro="If your plant arrives damaged, we replace it or give your money back. You choose."
    >
      <Section title="Plants that arrive damaged">
        <ul>
          <li>Take a photo of the plant on the day it arrives, and keep it.</li>
          <li>
            <Link href="/contact" className="text-link">
              Write to us
            </Link>{" "}
            within 48 hours with your order number, and say what is wrong.
          </li>
          <li>We answer by email and ask you for the photo there.</li>
          <li>We bring a new plant for free, or return the full price and the delivery charge.</li>
          <li>You can keep the damaged plant. It may still recover.</li>
        </ul>
        <p>
          Broken stems, rotten roots, a cracked pot and a plant that dried out on the way all count as
          damaged. One yellow leaf or a few bent leaves are normal after a trip. Give the plant a week
          to settle.
        </p>
      </Section>
      <Section title="If we send the wrong thing">
        <p>
          <Link href="/contact" className="text-link">
            Tell us
          </Link>{" "}
          within 48 hours. We bring the right item and take the wrong one back for free.
        </p>
      </Section>
      <Section title="If you change your mind">
        <ul>
          <li>
            <strong>Before it is shipped:</strong> write to us with the order number and we cancel it. It
            costs nothing.
          </li>
          <li>
            <strong>Healthy plants:</strong> we cannot take them back after delivery, because a second
            trip harms them.
          </li>
          <li>
            <strong>Pots, soil and care products:</strong> you can return them within 7 days if they are
            unused and unopened. Collecting them costs {formatPrice(DELIVERY_FEE)}.
          </li>
        </ul>
      </Section>
      <Section title="How you get your money back">
        <p>
          If you paid cash, the rider brings cash. A test payment never takes real money, so there is
          nothing to give back.
        </p>
      </Section>
    </PolicyPage>
  );
}
