/**
 * Purpose:        Show that TypeScript matches types by shape, not by name.
 * Main concept:   Structural typing, and the excess property check that makes object
 *                 literals behave differently from variables.
 * Should compile: Yes.
 * Expected output:
 *   Point accepted: 3, 4
 *   A Vector fits Point because the shape matches: 1, 2
 *   Point accepted: 1, 2
 *   Extra properties are fine when passing a variable: Joydeep
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/structural-typing.ts
 */

interface Point {
  x: number;
  y: number;
}

// A completely unrelated interface that happens to have the same shape.
interface Vector {
  x: number;
  y: number;
}

function printPoint(point: Point): void {
  console.log(`Point accepted: ${point.x}, ${point.y}`);
}

printPoint({ x: 3, y: 4 });

// `Vector` and `Point` were never declared as related, but a Vector is accepted
// anywhere a Point is required: the members match. This is structural typing, and it
// is why TypeScript is said to use "duck typing".
const vector: Vector = { x: 1, y: 2 };
console.log(`A Vector fits Point because the shape matches: ${vector.x}, ${vector.y}`);
printPoint(vector);

interface UserSummary {
  name: string;
}

function greet(person: UserSummary): void {
  console.log(`Extra properties are fine when passing a variable: ${person.name}`);
}

// Passing a *variable* with extra properties is allowed: it has everything
// UserSummary needs, so nothing can break.
const detailedUser = { name: 'Joydeep', email: 'joydeep@example.com', age: 20 };
greet(detailedUser);

// Passing an object *literal* with extra properties is rejected. This is the excess
// property check — a deliberate exception to structural typing, because a literal
// written on the spot with an unexpected key is almost always a typo.
// greet({ name: 'Joydeep', emial: 'typo@example.com' });  // Error TS2353

export {};
