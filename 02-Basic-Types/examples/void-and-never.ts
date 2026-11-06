/**
 * Purpose:        Distinguish "returns nothing" from "never returns at all".
 * Main concept:   void is the absence of a useful return value; never is the absence of
 *                 any return, because control flow does not reach the end.
 * Should compile: Yes.
 * Expected output:
 *   Saved: profile
 *   Caught: Invalid user id
 *
 * Run it:  npm run example 02-Basic-Types/examples/void-and-never.ts
 */

// `void`: the function does its work and returns nothing worth using.
function logSave(label: string): void {
  console.log(`Saved: ${label}`);
}

logSave('profile');

// `never`: this function always throws, so it never returns a value of any type.
// Annotating it `void` would be wrong — `void` claims it finishes normally.
function fail(message: string): never {
  throw new Error(message);
}

try {
  fail('Invalid user id');
} catch (error) {
  console.log(`Caught: ${(error as Error).message}`);
}

// An infinite loop is the other way a function gets the type `never`.
function listenForever(): never {
  while (true) {
    // in a real program this would process events
  }
}

// Referenced so the example does not look like dead code. Never called, by definition.
void listenForever;

export {};
