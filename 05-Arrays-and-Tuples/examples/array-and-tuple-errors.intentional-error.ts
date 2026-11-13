/**
 * Purpose:        The array and tuple errors a beginner meets, in one place.
 * Main concept:   Reading tsc messages about element types, length, and readonly.
 * Should compile: NO. Every numbered block below is a deliberate error.
 *
 * Excluded from the build by tsconfig.json. To see the errors:
 *
 *   npx tsc --noEmit --strict --noUncheckedIndexedAccess 05-Arrays-and-Tuples/examples/array-and-tuple-errors.intentional-error.ts
 *
 * Note the extra flag. `noUncheckedIndexedAccess` is NOT part of `strict`, and error 8
 * below only appears when it is on — which it is in this repository's tsconfig.json.
 *
 * Each error is explained in the module README under "Common Mistakes".
 */

// 1. Wrong element type in an array literal.
const scores: number[] = [90, 'seventy-five', 88];

// 2. Pushing the wrong type.
const names: string[] = ['Joydeep'];
names.push(42);

// 3. Mutating a readonly array.
const subjects: readonly string[] = ['Math'];
subjects.push('Physics');

// 4. Tuple with too many elements.
const coordinate: [number, number] = [1, 2, 3];

// 5. Tuple elements in the wrong order.
const status: [number, string] = ['Not Found', 404];

// 6. A required tuple element after an optional one.
type BadTuple = [number, number?, number];

// 7. Passing a mutable array where a tuple is required.
const loose: number[] = [1, 2];
const strict: [number, number] = loose;

// 8. Using an array index result without checking, under noUncheckedIndexedAccess.
const first: number = scores[0];

export { scores, names, subjects, coordinate, status, strict, first };
export type { BadTuple };
