/**
 * Purpose:        Describe the type of a function, separately from any implementation.
 * Main concept:   `(a: string) => number` is a type, usable anywhere a type is.
 * Should compile: Yes.
 * Expected output:
 *   Length of TypeScript: 10
 *   Words in hello there: 2
 *   Applied: 25
 *   Parameter names in the type are documentation only: 7
 *
 * Run it:  npm run example 04-Functions/examples/function-type-expressions.ts
 */

// A function type expression. Read it as "takes a string, returns a number".
// Note the arrow — a type uses `=>` for its return, never a colon.
type StringMeasurer = (text: string) => number;

const characterCount: StringMeasurer = (text) => text.length;
const wordCount: StringMeasurer = (text) => text.split(' ').length;

// `text` needed no annotation above: the variable's type supplied it. This is
// contextual typing again, working in the opposite direction from inference.
console.log(`Length of TypeScript: ${characterCount('TypeScript')}`);
console.log(`Words in hello there: ${wordCount('hello there')}`);

// Function types are most useful as parameter types — a function taking a function.
function applyTwice(value: number, transform: (input: number) => number): number {
  return transform(transform(value));
}

console.log(`Applied: ${applyTwice(5, (n) => n + 10)}`);

// The parameter name inside a function type is for readability only. It does not have
// to match the implementation's name.
const measure: StringMeasurer = (anythingAtAll) => anythingAtAll.length;

console.log(`Parameter names in the type are documentation only: ${measure('example')}`);

export {};
