/**
 * Purpose:        Use an exact value as a type.
 * Main concept:   Literal types, and the widening rule that decides when you get one.
 * Should compile: Yes.
 * Expected output:
 *   Status: pending
 *   Status: shipped
 *   Rolled: 6
 *
 * Run it:  npm run example 02-Basic-Types/examples/literal-types.ts
 */

// The type of `method` is not `string`. It is the literal 'GET' — the only value it can
// ever hold.
const method = 'GET';

// `let` widens to `string`, which is why reassignment is allowed here but would be
// impossible above.
let currentPage = 'home';
currentPage = 'about';

// Literal types become genuinely useful when combined into a union: this parameter
// accepts three specific strings and nothing else. Module 06 goes further.
function setStatus(status: 'pending' | 'shipped' | 'delivered'): void {
  console.log(`Status: ${status}`);
}

setStatus('pending');
setStatus('shipped');

// setStatus('cancelled');  // Error: not one of the three allowed values.

// Numbers and booleans have literal types too.
function rollSix(): 6 {
  return 6;
}

console.log(`Rolled: ${rollSix()}`);

// Referenced so they are not unused.
void method;
void currentPage;

export {};
