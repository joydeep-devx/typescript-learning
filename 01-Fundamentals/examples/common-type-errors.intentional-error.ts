/**
 * Purpose:        Collect the type errors a beginner meets first, in one place.
 * Main concept:   Reading and understanding tsc error messages.
 * Should compile: NO. Every numbered block below is a deliberate error.
 *
 * Files named *.intentional-error.ts are excluded from the build by tsconfig.json, so
 * this file will never break `npm run typecheck`. To see the errors for yourself:
 *
 *   npx tsc --noEmit --strict 01-Fundamentals/examples/common-type-errors.intentional-error.ts
 *
 * Each error is explained in the module README under "Common Mistakes".
 */

// 1. Assigning a value of the wrong type.
//    TS2322: Type 'number' is not assignable to type 'string'.
const city: string = 42;

// 2. Calling a string method on a number.
//    TS2339: Property 'toUpperCase' does not exist on type '10'.
//    Note the type is '10', not 'number'. `const` infers the literal value as the type.
const score = 10;
score.toUpperCase();

// 3. Passing an argument of the wrong type.
//    TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
function double(value: number): number {
  return value * 2;
}
double('5');

// 4. Returning the wrong type from a function.
//    TS2322: Type 'number' is not assignable to type 'string'.
function getLabel(): string {
  return 99;
}

// 5. A parameter with no annotation, under strict mode.
//    TS7006: Parameter 'input' implicitly has an 'any' type.
function shout(input) {
  return input;
}

export { city, double, getLabel, shout };
