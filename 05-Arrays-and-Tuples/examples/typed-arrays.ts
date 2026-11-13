/**
 * Purpose:        Declare arrays whose elements share one type.
 * Main concept:   T[] and Array<T>, and arrays that hold more than one type.
 * Should compile: Yes.
 * Expected output:
 *   Scores: 90, 75, 88
 *   Subjects: 3
 *   Mixed: 1, two, 3
 *   Nested: 4 rows
 *   Empty arrays need an annotation: 0
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/typed-arrays.ts
 */

// Two spellings, identical meaning. Prefer T[].
const scores: number[] = [90, 75, 88];
const subjects: Array<string> = ['Math', 'Physics', 'Chemistry'];

console.log(`Scores: ${scores.join(', ')}`);
console.log(`Subjects: ${subjects.length}`);

// An array holding more than one type needs a union, and the parentheses matter:
// (string | number)[] is an array of either, while string | number[] would mean
// "a string, or an array of numbers".
const mixed: (string | number)[] = [1, 'two', 3];
console.log(`Mixed: ${mixed.join(', ')}`);

// Arrays nest. number[][] is an array of number arrays.
const grid: number[][] = [
  [1, 2],
  [3, 4],
  [5, 6],
  [7, 8],
];
console.log(`Nested: ${grid.length} rows`);

// From Module 02: an empty array literal needs an annotation, otherwise its element
// type either evolves from later pushes or becomes never[].
const tags: string[] = [];
console.log(`Empty arrays need an annotation: ${tags.length}`);

export {};
