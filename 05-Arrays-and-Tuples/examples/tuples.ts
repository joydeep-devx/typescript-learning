/**
 * Purpose:        Fix an array's length and give each position its own type.
 * Main concept:   A tuple is position-significant; an array is not.
 * Should compile: Yes.
 * Expected output:
 *   Coordinate: 12.97, 77.59
 *   Status: 404 Not Found
 *   Destructured: Joydeep is 20
 *   Named tuple elements read better: 1920x1080
 *   Tuples survive as plain arrays at runtime: true
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/tuples.ts
 */

// A tuple type: exactly two numbers, in that order.
const coordinate: [number, number] = [12.97, 77.59];
console.log(`Coordinate: ${coordinate[0]}, ${coordinate[1]}`);

// Each position may have a different type.
const httpStatus: [number, string] = [404, 'Not Found'];
console.log(`Status: ${httpStatus[0]} ${httpStatus[1]}`);

// Wrong length or wrong order is an error:
// const bad: [number, number] = [1, 2, 3];       // too many elements
// const alsoBad: [number, string] = ['a', 1];    // positions swapped

// Destructuring is the usual way to read a tuple, and each name gets the right type.
const person: [string, number] = ['Joydeep', 20];
const [personName, personAge] = person;
console.log(`Destructured: ${personName} is ${personAge}`);

// Labels document each position. They are for readers and editor hints only — the
// type is still [number, number].
type Resolution = [width: number, height: number];
const screen: Resolution = [1920, 1080];
console.log(`Named tuple elements read better: ${screen[0]}x${screen[1]}`);

// Note that indexing a tuple at a known position is NOT `| undefined`, unlike an
// array — TypeScript knows the length, so `coordinate[0]` is simply `number`. That is
// why no check was needed above.

// A tuple is a compile-time fiction. At runtime it is an ordinary array.
console.log(`Tuples survive as plain arrays at runtime: ${Array.isArray(coordinate)}`);

export {};
