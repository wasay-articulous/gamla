import { GA_ID } from "@/lib/analytics";

// The standard Google tag. The first script is part of the page, so gtag is ready
// before any button works. Only the live site counts visits, not test copies.
export default function Analytics() {
  if (process.env.VERCEL_ENV !== "production") return null;

  const setup = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}
