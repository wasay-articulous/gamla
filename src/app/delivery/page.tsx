import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { Section } from "@/components/PolicyPage";
import { nurseryPotNote } from "@/lib/care";
import { KARACHI_AREAS } from "@/lib/checkout";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, formatPrice } from "@/lib/money";

export const metadata: Metadata = {
  title: "Delivery in Karachi",
  description:
    "Where Gamla delivers in Karachi, what it costs, how long it takes and how to follow your order.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <PolicyPage
      title="Delivery"
      intro={`We deliver inside Karachi only. It costs ${formatPrice(DELIVERY_FEE)} for each order, and it is free from ${formatPrice(FREE_DELIVERY_FROM)}.`}
    >
      <Section title="What it costs">
        <p>
          You see the delivery charge in your cart and again at checkout, before you place the order.
          Nothing is added later.
        </p>
      </Section>
      <Section title="When it arrives">
        <p>
          We pack orders from Monday to Saturday. Most arrive within three days. We do not send plants
          out in the middle of a very hot day, because they dry out on the bike.
        </p>
      </Section>
      <Section title="What your plant comes in">
        <p>{nurseryPotNote}</p>
      </Section>
      <Section title="Getting it to your flat">
        <ul>
          <li>The rider comes to your door, or to the gate if your building does not let riders in.</li>
          <li>Add a landmark at checkout if your building is hard to find.</li>
          <li>Please have someone at home. A plant should not wait outside in the sun.</li>
          <li>If you chose cash on delivery, please have the amount ready.</li>
        </ul>
      </Section>
      <Section title="Follow your order">
        <p>
          <Link href="/account" className="text-link">
            My account
          </Link>{" "}
          shows if your order is placed, shipped, delivered or cancelled.
        </p>
      </Section>
      <Section title="Areas we deliver to">
        {/* The last one in the list is "Other area in Karachi". */}
        <p>{KARACHI_AREAS.slice(0, -1).join(", ")} and the rest of Karachi.</p>
      </Section>
    </PolicyPage>
  );
}
