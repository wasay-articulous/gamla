import { GA_ID } from "@/lib/analytics";
import GoogleScript from "./GoogleScript";

// The standard Google tag. The first script is part of the page, so gtag is ready
// before any button works, and it keeps every event in a list. Google's own script
// loads a little later and then sends the whole list.
// Only the live site counts visits, not test copies.
export default function Analytics() {
  if (process.env.VERCEL_ENV !== "production") return null;

  const setup = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <GoogleScript src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}
