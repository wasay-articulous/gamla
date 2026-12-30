import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { Section } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Gamla keeps about you, why, what goes to Google Analytics, and how to ask us to delete your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy"
      intro="We keep only what we need to run your account and deliver your order. We never sell it."
    >
      <Section title="Please use invented details">
        <p>
          This is a demo store, so you do not need to give your real name, phone number or address. We
          never ask for card details. If you write to us, use an email you can open, so that we can
          answer.
        </p>
      </Section>
      <Section title="What we keep">
        <ul>
          <li>
            <strong>Your account:</strong> name, email and password. The password is scrambled before it
            is saved, so nobody can read it, not even us.
          </li>
          <li>
            <strong>Your orders:</strong> the items, the total, and the name, mobile number and address
            for the delivery.
          </li>
          <li>
            <strong>Your messages:</strong> the email, order number and message you send on the Contact
            page. We use them only to answer you.
          </li>
          <li>
            <strong>Signing in:</strong> one cookie that keeps you signed in for up to 7 days.
          </li>
          <li>
            <strong>Wrong passwords:</strong> the email that was typed and the internet address (IP) it
            came from. They stop people from guessing passwords. They count for 15 minutes, and are
            deleted the next time anyone signs in after that.
          </li>
          <li>
            <strong>How many messages you send:</strong> the internet address (IP) they came from and
            the number sent. This stops spam. It counts for one hour, and is deleted the next time
            anyone writes to us after that.
          </li>
        </ul>
      </Section>
      <Section title="What stays in your browser">
        <p>
          Your cart is saved on your own device. If you choose the test payment, the delivery details
          you typed stay in that browser tab until the order is placed or you close the tab.
        </p>
      </Section>
      <Section title="Google Analytics">
        <p>
          Google Analytics uses cookies to count visits. It tells us which pages and products people
          look at, what they add to the cart, and when an order is placed, with its number and total.
          Google also sees your type of device and roughly where you are.
        </p>
        <p>
          We never send your name, email, phone number, address or messages to Google Analytics. If you
          block it in your browser, the shop still works.
        </p>
      </Section>
      <Section title="Who can see your data">
        <p>
          Only the person who runs Gamla. The site is hosted by Vercel and the database by Neon, and they
          store the data for us.
        </p>
      </Section>
      <Section title="Ask us to delete your data">
        <ul>
          <li>
            <Link href="/contact" className="text-link">
              Write to us
            </Link>{" "}
            and say that you want your data deleted. Use the email of your account, or the one you
            wrote to us with before.
          </li>
          <li>We write to that email first, to check that the request really came from you.</li>
          <li>
            We delete your account, your orders and your messages within 7 days, and tell you when it is
            done.
          </li>
        </ul>
        <p>You can also ask to see what we keep about you, or to have a mistake corrected.</p>
      </Section>
    </PolicyPage>
  );
}
