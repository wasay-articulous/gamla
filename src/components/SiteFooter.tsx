export default function SiteFooter() {
  return (
    <footer className="bg-ink text-wall">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <p className="font-bold">Demo store. Do not enter real card details.</p>
        <p className="mt-1">
          Gamla is a student e-commerce project. No real orders are delivered.
        </p>
        <p className="mt-3">
          <a
            href="https://github.com/wasay-articulous/gamla/blob/main/CREDITS.md"
            className="underline hover:text-paint"
          >
            Photo credits
          </a>
        </p>
      </div>
    </footer>
  );
}
