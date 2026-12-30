type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string };

// A labelled text box. Anything else, like type or required, goes to the input.
export default function Field({ label, hint, ...input }: Props) {
  return (
    <label className="block text-lg font-semibold">
      {label}
      {hint && <span className="block text-base font-normal">{hint}</span>}
      <input
        {...input}
        className="mt-1 block h-12 w-full border-2 border-ink bg-wall px-3 font-normal"
      />
    </label>
  );
}
