/**
 * Purpose:        Declare an array that cannot be modified through that reference.
 * Main concept:   readonly T[] removes the mutating methods — at compile time only.
 * Should compile: Yes.
 * Expected output:
 *   Allowed subjects: Math, Physics
 *   Reading is fine: 2
 *   Non-mutating methods still work: MATH, PHYSICS
 *   readonly is erased, so this mutation succeeded: 3
 *   as const gives a readonly tuple of literals: GET
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/readonly-arrays.ts
 */

// Two spellings, identical meaning.
const subjects: readonly string[] = ['Math', 'Physics'];
const alsoReadonly: ReadonlyArray<string> = ['Math', 'Physics'];

console.log(`Allowed subjects: ${subjects.join(', ')}`);
console.log(`Reading is fine: ${subjects.length}`);

// Mutating methods are simply absent from the type:
// subjects.push('Chemistry');  // Error TS2339: Property 'push' does not exist
// subjects[0] = 'Biology';     // Error TS2542: Index signature is readonly

// Methods that return a new array are still available.
console.log(`Non-mutating methods still work: ${subjects.map((s) => s.toUpperCase()).join(', ')}`);

// Same lesson as Module 03's readonly properties: this is a compile-time rule, erased
// before the code runs. Reaching the array through a mutable type mutates it.
const mutableView = subjects as string[];
mutableView.push('Chemistry');
console.log(`readonly is erased, so this mutation succeeded: ${subjects.length}`);

// `as const` makes an array literal a readonly tuple of literal types, rather than a
// mutable array of widened types. Useful for fixed configuration lists.
const methods = ['GET', 'POST'] as const;
// methods is readonly ['GET', 'POST'], so methods[0] is the literal 'GET'
console.log(`as const gives a readonly tuple of literals: ${methods[0]}`);

void alsoReadonly;

export {};
