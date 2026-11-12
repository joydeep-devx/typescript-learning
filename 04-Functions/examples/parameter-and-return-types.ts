/**
 * Purpose:        Annotate what a function takes and what it gives back.
 * Main concept:   Parameters must be annotated; return types are usually inferred.
 * Should compile: Yes.
 * Expected output:
 *   Joydeep is 20 years old.
 *   Area: 78.54
 *   Inferred return type works the same: 15
 *
 * Run it:  npm run example 04-Functions/examples/parameter-and-return-types.ts
 */

// Every parameter needs an annotation. There is no value to infer from, and under
// `strict` an unannotated parameter is an error (TS7006).
function describePerson(name: string, age: number): string {
  return `${name} is ${age} years old.`;
}

console.log(describePerson('Joydeep', 20));

// An explicit return type is optional, but it catches a wrong return at the source
// rather than at some distant call site.
function circleArea(radius: number): number {
  return Math.PI * radius * radius;
}

console.log(`Area: ${circleArea(5).toFixed(2)}`);

// Without an annotation the return type is inferred. This one is `number`.
function add(first: number, second: number) {
  return first + second;
}

console.log(`Inferred return type works the same: ${add(10, 5)}`);

export {};
