/**
 * Purpose:        Describe something that is callable AND has properties.
 * Main concept:   A call signature inside an object type.
 * Should compile: Yes.
 * Expected output:
 *   [log] Saving record
 *   Description: writes a timestamped line
 *   Calls so far: 1
 *   Sum via construct-free callable: 30
 *
 * Run it:  npm run example 04-Functions/examples/call-signatures.ts
 */

// A function type expression cannot carry properties. When you need both, write a call
// signature — a member with no name, just a parameter list and return type.
interface Logger {
  // This is the call signature: it makes the object itself callable.
  (message: string): void;

  // Ordinary members alongside it.
  description: string;
  callCount: number;
}

// In JavaScript a function IS an object, so properties can be attached to one.
const log = ((message: string): void => {
  log.callCount += 1;
  console.log(`[log] ${message}`);
}) as Logger;

log.description = 'writes a timestamped line';
log.callCount = 0;

log('Saving record');
console.log(`Description: ${log.description}`);
console.log(`Calls so far: ${log.callCount}`);

// A call signature can also appear in a plain object type, which is how you write the
// same idea inline.
type Adder = {
  (first: number, second: number): number;
};

const add: Adder = (first, second) => first + second;

console.log(`Sum via construct-free callable: ${add(10, 20)}`);

export {};
