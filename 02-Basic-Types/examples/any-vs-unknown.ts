/**
 * Purpose:        Compare the two "I do not know the type" types.
 * Main concept:   `any` switches checking off; `unknown` keeps it on and makes you prove
 *                 what the value is.
 * Should compile: Yes.
 * Expected output:
 *   any let this through, and it crashed: risky.toUpperCase is not a function
 *   unknown forced a check first, so this is safe: 42
 *
 * Run it:  npm run example 02-Basic-Types/examples/any-vs-unknown.ts
 */

// `any` means "stop checking this value". Every operation below is allowed, including
// the ones that cannot possibly work.
const risky: any = 42;

try {
  console.log(risky.toUpperCase());
} catch (error) {
  console.log(`any let this through, and it crashed: ${(error as Error).message}`);
}

// `unknown` means "I genuinely do not know yet". TypeScript allows you to hold the
// value but not to use it until you have established what it is.
const careful: unknown = 42;

// Uncommenting this is an error: 'careful' is of type 'unknown'.
// console.log(careful.toUpperCase());

// A `typeof` check proves the type, and TypeScript then lets you use it.
if (typeof careful === 'number') {
  console.log(`unknown forced a check first, so this is safe: ${careful.toFixed(0)}`);
}

export {};
