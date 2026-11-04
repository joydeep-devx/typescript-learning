/**
 * Purpose:        Show that passing the type check does not guarantee correct data.
 * Main concept:   TypeScript checks your code, not the values your program receives.
 * Should compile: Yes — and that is exactly the problem this example demonstrates.
 * Expected output:
 *   Declared type says: string
 *   Actual runtime type: number
 *   Crash: userName.toUpperCase is not a function
 *
 * This is the single most important idea in the module. A clean `npm run typecheck`
 * does not mean your program cannot crash on bad data.
 *
 * Run it:  npm run example 01-Fundamentals/examples/runtime-behavior-limits.ts
 */

// Pretend this arrived from an API, a form, or a database read. JSON.parse has no idea
// what shape the data really is, so it hands back a value TypeScript cannot check.
// `as string` is an assertion: it silences the compiler without verifying anything.
const rawValue = JSON.parse('42') as string;

const userName: string = rawValue;

console.log('Declared type says: string');
console.log(`Actual runtime type: ${typeof userName}`);

try {
  // TypeScript is perfectly happy with this line. It believes userName is a string
  // because we told it so. JavaScript knows better.
  console.log(userName.toUpperCase());
} catch (error) {
  console.log(`Crash: ${(error as Error).message}`);
}

export {};
