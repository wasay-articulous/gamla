// The rules for the boxes in our forms. Every check returns the messages to show,
// by box name, so an empty object means everything is fine. The browser runs them
// to help people quickly. The server runs the same ones again, and it decides.
export type Typed = Record<string, unknown>;
export type Errors = Record<string, string>;

// Reads one box: no spaces at the ends and never more than one in a row.
export function readBox(typed: Typed | undefined, name: string) {
  return String(typed?.[name] ?? "").trim().replace(/\s+/g, " ");
}

function checkEmail(email: string) {
  if (!email) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return "Enter an email address like name@example.com.";
  }
}

export function checkSignIn(typed: Typed): Errors {
  return onlyErrors({
    email: checkEmail(readBox(typed, "email")),
    password: typed.password ? undefined : "Enter your password.",
  });
}

export function checkSignUp(typed: Typed): Errors {
  const name = readBox(typed, "name");
  const password = String(typed.password ?? "");
  // The password hash only reads the first 72 bytes, so longer ones are refused.
  const bytes = new TextEncoder().encode(password).length;

  return onlyErrors({
    name: name.length < 2 || name.length > 80 ? "Enter your name, 2 to 80 letters." : undefined,
    email: checkEmail(readBox(typed, "email")),
    password:
      password.length < 8 || bytes > 72 ? "Use a password with 8 to 72 characters." : undefined,
  });
}

// Reads a longer text and keeps its lines. The browser sends each new line as two
// characters, so they are turned back into one before the text is measured.
export function readMessage(typed: Typed) {
  return String(typed.message ?? "").replace(/\r\n/g, "\n").trim();
}

export function checkContact(typed: Typed): Errors {
  const orderNumber = readBox(typed, "order_number");
  const message = readMessage(typed);

  return onlyErrors({
    email: checkEmail(readBox(typed, "email")),
    order_number:
      !orderNumber || /^\d{4,9}$/.test(orderNumber)
        ? undefined
        : "Enter only the number, like 1020, or leave it empty.",
    message:
      message.length < 10 || message.length > 1000
        ? "Write your message, 10 to 1,000 letters."
        : undefined,
  });
}

// Drops the boxes that have no message.
export function onlyErrors(messages: Record<string, string | undefined>): Errors {
  return Object.fromEntries(
    Object.entries(messages).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}
