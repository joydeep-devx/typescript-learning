/**
 * Purpose:        Let a caller leave an argument out.
 * Main concept:   `?` makes a parameter optional; `=` gives it a default instead.
 * Should compile: Yes.
 * Expected output:
 *   Hello, Joydeep!
 *   Hello, Joydeep! Welcome back.
 *   ₹499
 *   $499
 *   Optional params are `| undefined`: no suffix supplied
 *
 * Run it:  npm run example 04-Functions/examples/optional-and-default-parameters.ts
 */

// `?` makes the parameter optional, so its type becomes `string | undefined`.
function greet(name: string, note?: string): string {
  if (note === undefined) {
    return `Hello, ${name}!`;
  }
  return `Hello, ${name}! ${note}`;
}

console.log(greet('Joydeep'));
console.log(greet('Joydeep', 'Welcome back.'));

// A default value is the better choice when a sensible fallback exists. The parameter
// stays `string` — never undefined inside the body — so no check is needed.
function formatPrice(amount: number, currency: string = '₹'): string {
  return `${currency}${amount}`;
}

console.log(formatPrice(499));
console.log(formatPrice(499, '$'));

// Optional parameters must come after required ones. This is an error:
// function wrong(note?: string, name: string): string { ... }
//   A required parameter cannot follow an optional parameter. (TS1016)

function describeSuffix(suffix?: string): string {
  // Inside the body, `suffix` is `string | undefined` and must be handled.
  return `Optional params are \`| undefined\`: ${suffix ?? 'no suffix supplied'}`;
}

console.log(describeSuffix());

export {};
