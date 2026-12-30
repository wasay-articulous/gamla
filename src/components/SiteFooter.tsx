export default function SiteFooter() {
  return (
    <footer className="bg-forest text-sm text-wall">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <p className="headline text-5xl">Gamla</p>
        <div className="space-y-1 md:text-right">
          <p className="font-semibold">Demo store. Do not enter real card details.</p>
          <p className="opacity-80">
            Gamla is a student e-commerce project. No real orders are delivered.
          </p>
          <p>
            <a
              href="https://github.com/wasay-articulous/gamla/blob/main/CREDITS.md"
              className="underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              Photo credits
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
