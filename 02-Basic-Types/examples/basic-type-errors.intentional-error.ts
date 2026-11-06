/**
 * Purpose:        The basic-type errors a beginner meets, in one place.
 * Main concept:   Reading tsc messages about primitives, arrays, unknown and null.
 * Should compile: NO. Every numbered block below is a deliberate error.
 *
 * Excluded from the build by tsconfig.json. To see the errors:
 *
 *   npx tsc --noEmit --strict 02-Basic-Types/examples/basic-type-errors.intentional-error.ts
 *
 * Each error is explained in the module README under "Common Mistakes".
 */

// 1. Wrong primitive.
const quantity: number = 'five';

// 2. Mixed element in a typed array.
const ratings: number[] = [5, 4, 'three'];

// 3. Using an `unknown` value without checking it first.
const payload: unknown = 'hello';
payload.toUpperCase();

// 4. Possibly-null value used directly.
function getLength(text: string | null): number {
  return text.length;
}

// 5. Assigning a wide type to a narrow literal type.
const requestMethod: string = 'GET';
const typedMethod: 'GET' = requestMethod;

// 6. Treating a `void` return as a value.
function saveRecord(): void {
  console.log('saved');
}
const saveResult: string = saveRecord();

export { quantity, ratings, getLength, typedMethod, saveResult };
