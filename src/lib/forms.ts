// What a form action sends back. If all went well it redirects or returns nothing.
export type FormResult = { error: string } | undefined;

export function readText(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}
