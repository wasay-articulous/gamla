import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getMessages } from "@/lib/messages";
import { formatDate } from "@/lib/order-text";

export default async function AdminMessagesPage() {
  await requireAdmin();
  const messages = await getMessages();

  return (
    <>
      <h1 className="headline text-4xl sm:text-5xl">Messages</h1>
      <p className="mt-3 max-w-md text-soft">Sent from the contact page. Select an email address to answer.</p>
      {messages.length === 0 ? (
        <p className="mt-8">No messages yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {messages.map((item) => (
            <li key={item.id} className="py-6 break-words">
              {/* encodeURIComponent, so nothing in the address can add more to the email. */}
              <a href={`mailto:${encodeURIComponent(item.email)}`} className="text-link">
                {item.email}
              </a>
              <p className="mt-1 text-sm text-soft">
                {formatDate(item.created_at)}
                {item.order_number && !item.order_exists && `, order ${item.order_number} (not found)`}
                {item.order_number && item.order_exists && (
                  <>
                    ,{" "}
                    <Link href={`/admin/orders/${item.order_number}`} className="underline underline-offset-4 hover:text-leaf">
                      order {item.order_number}
                    </Link>
                  </>
                )}
              </p>
              <p className="mt-3 max-w-2xl whitespace-pre-line">{item.message}</p>
            </li>
          ))}
        </ul>
      )}
      {messages.length === 100 && <p className="mt-4 text-sm text-soft">Showing the newest 100 messages.</p>}
    </>
  );
}
