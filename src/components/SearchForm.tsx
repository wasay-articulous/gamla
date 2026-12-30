import Form from "next/form";

// Sends the visitor to /shop?q=whatever-they-typed
export default function SearchForm({ className = "" }: { className?: string }) {
  return (
    <Form action="/shop" className={`flex rounded-full bg-wall/10 ${className}`}>
      <input
        type="search"
        name="q"
        aria-label="Search plants, pots and soil"
        placeholder="Search"
        maxLength={60}
        className="h-11 min-w-0 flex-1 rounded-l-full bg-transparent pl-5 text-wall placeholder:text-wall/70"
      />
      <button aria-label="Search" className="grid w-12 place-items-center rounded-r-full">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
    </Form>
  );
}
