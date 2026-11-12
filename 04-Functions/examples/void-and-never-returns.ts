/**
 * Purpose:        Use `void` and `never` as return types, and see the one surprising
 *                 rule about `void` callbacks.
 * Main concept:   `void` means "ignore the result", not "must return nothing".
 * Should compile: Yes.
 * Expected output:
 *   Saved: profile
 *   Pushed 2 item(s)
 *   Caught: Invalid order id
 *   Unreachable code after a never call is flagged by the compiler.
 *
 * Run it:  npm run example 04-Functions/examples/void-and-never-returns.ts
 */

function logSave(label: string): void {
  console.log(`Saved: ${label}`);
}

logSave('profile');

// The surprising rule: a function that DOES return a value is assignable to a `void`
// returning type. The contract is "I will ignore whatever you return", not "you must
// return nothing".
type Handler = (item: string) => void;

const collected: string[] = [];

// `push` returns a number, yet this is accepted — the return value is simply discarded.
const handle: Handler = (item) => collected.push(item);

handle('first');
handle('second');
console.log(`Pushed ${collected.length} item(s)`);

// This rule is what makes `items.forEach((x) => list.push(x))` legal. Without it, you
// would have to wrap the body in braces to discard the result manually.

// `never`: the function does not return at all.
function fail(message: string): never {
  throw new Error(message);
}

try {
  fail('Invalid order id');
} catch (error) {
  console.log(`Caught: ${(error as Error).message}`);
}

// Because `fail` returns `never`, TypeScript knows anything after calling it is
// unreachable. Uncommenting the line below gives an "unreachable code" hint.
function afterNever(): string {
  fail('stop');
  // return 'this line can never run';
}

void afterNever;
console.log('Unreachable code after a never call is flagged by the compiler.');

export {};
