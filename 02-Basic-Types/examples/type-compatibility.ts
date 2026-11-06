/**
 * Purpose:        Work out which assignments TypeScript allows, and why.
 * Main concept:   Assignability — a value is accepted where every value of its type
 *                 would be valid.
 * Should compile: Yes.
 * Expected output:
 *   Narrow to wide is fine: GET
 *   Everything is assignable to unknown: 42
 *   never is assignable to everything: unreachable
 *
 * Run it:  npm run example 02-Basic-Types/examples/type-compatibility.ts
 */

// Narrow to wide: allowed. Every 'GET' is a string, so nothing can break.
const httpMethod: 'GET' = 'GET';
const asString: string = httpMethod;
console.log(`Narrow to wide is fine: ${asString}`);

// Wide to narrow: rejected. Not every string is 'GET'.
// const backToLiteral: 'GET' = asString;  // Error TS2322

// `unknown` is the top type: anything can be assigned to it.
const anything: unknown = 42;
console.log(`Everything is assignable to unknown: ${anything}`);

// `never` is the bottom type: it is assignable to everything, because there is no value
// of type never that could violate the target type.
function unreachable(): never {
  throw new Error('unreachable');
}

function describe(): string {
  try {
    unreachable();
  } catch {
    return 'unreachable';
  }
}

console.log(`never is assignable to everything: ${describe()}`);

export {};
