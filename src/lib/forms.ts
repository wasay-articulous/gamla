import { unstable_rethrow } from "next/navigation";

// What a form action sends back. If all went well it redirects or returns nothing.
export type FormResult = { error: string } | undefined;

// Runs a server action from the browser. If the connection drops, the person gets
// a message and keeps what they typed. A redirect is passed on, not an error.
export async function callAction<T>(run: () => Promise<T>): Promise<T | { error: string }> {
  try {
    return await run();
  } catch (error) {
    unstable_rethrow(error);
    return { error: "We could not reach the store. Check your connection and try again." };
  }
}

export function readText(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}
