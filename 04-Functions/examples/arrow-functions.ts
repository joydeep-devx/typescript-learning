/**
 * Purpose:        Type arrow functions, including the concise ones.
 * Main concept:   Arrows are typed exactly like declarations; only the syntax differs.
 * Should compile: Yes.
 * Expected output:
 *   Doubled: 20
 *   Full name: Joydeep Das
 *   Contextual typing means no annotation is needed: [20,40,60]
 *   Returning an object literal needs parentheses: Laptop
 *
 * Run it:  npm run example 04-Functions/examples/arrow-functions.ts
 */

// Same annotations, different syntax.
const double = (value: number): number => value * 2;

console.log(`Doubled: ${double(10)}`);

// Multiple parameters and a block body.
const fullName = (first: string, last: string): string => {
  return `${first} ${last}`;
};

console.log(`Full name: ${fullName('Joydeep', 'Das')}`);

// Inside an array method, the parameter type comes from the array — this is
// contextual typing, and it is why callbacks rarely need annotations.
const numbers: number[] = [10, 20, 30];
const doubled = numbers.map((value) => value * 2);

console.log(`Contextual typing means no annotation is needed: ${JSON.stringify(doubled)}`);

// Returning an object literal from a concise arrow needs parentheses, otherwise the
// braces are read as a function body.
const makeProduct = (name: string) => ({ name, inStock: true });

console.log(`Returning an object literal needs parentheses: ${makeProduct('Laptop').name}`);

export {};
