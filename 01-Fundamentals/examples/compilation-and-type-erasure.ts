/**
 * Purpose:        Prove that types do not exist once the code is running.
 * Main concept:   Type erasure — tsc checks the types, then deletes them.
 * Should compile: Yes.
 * Expected output:
 *   Total: 150
 *   typeof total at runtime: number
 *   Annotations in the running code: none
 *
 * The important part of this example is not the output. Run:
 *
 *   npm run build
 *
 * then open dist/01-Fundamentals/examples/compilation-and-type-erasure.js and compare
 * it to this file. Every `: number` below is gone. The logic is untouched.
 *
 * Run it:  npm run example 01-Fundamentals/examples/compilation-and-type-erasure.ts
 */

function addPrices(first: number, second: number): number {
  return first + second;
}

const total: number = addPrices(100, 50);

console.log(`Total: ${total}`);

// `typeof` is a JavaScript operator, so it reports what the value actually is while the
// program runs. There is no runtime way to ask "which TypeScript type did this have?" —
// that information no longer exists.
console.log(`typeof total at runtime: ${typeof total}`);
console.log('Annotations in the running code: none');

export {};
