/**
 * Purpose:        The three primitive types you will use constantly.
 * Main concept:   string, number, boolean — and the methods each one unlocks.
 * Should compile: Yes.
 * Expected output:
 *   JOYDEEP
 *   7
 *   99.99
 *   100
 *   false
 *   true
 *
 * Run it:  npm run example 02-Basic-Types/examples/primitive-types.ts
 */

const fullName: string = 'Joydeep';
const price: number = 99.99;
const isAvailable: boolean = false;

// Knowing the type is what lets the editor offer the right methods.
console.log(fullName.toUpperCase());
console.log(fullName.length);

// TypeScript has one number type. Integers and decimals are both `number`.
console.log(price);
console.log(Math.round(price));

console.log(isAvailable);
console.log(!isAvailable);

export {};
