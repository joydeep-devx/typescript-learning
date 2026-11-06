/**
 * Purpose:        Declare arrays whose elements all share a type.
 * Main concept:   T[] and Array<T>, and what array methods infer.
 * Should compile: Yes.
 * Expected output:
 *   [ 90, 75, 88 ]
 *   3
 *   253
 *   [ 180, 150, 176 ]
 *   First score: 90
 *
 * Run it:  npm run example 02-Basic-Types/examples/typed-arrays.ts
 */

// Two spellings, identical meaning. T[] is the common one.
const scores: number[] = [90, 75, 88];
const subjects: Array<string> = ['Math', 'Physics', 'Chemistry'];

console.log(scores);
console.log(subjects.length);

// Array methods carry the element type through, so `total` and `sum` are both `number`
// without any annotation.
const total = scores.reduce((sum, score) => sum + score, 0);
console.log(total);

// `doubled` is inferred as number[].
const doubled = scores.map((score) => score * 2);
console.log(doubled);

// This repository enables `noUncheckedIndexedAccess`, which makes TypeScript admit an
// uncomfortable truth: index 0 might not exist, so `scores[0]` is `number | undefined`,
// not `number`. The check below is what makes it safe to use.
// Module 06 covers this narrowing properly.
const firstScore = scores[0];
if (firstScore !== undefined) {
  console.log(`First score: ${firstScore}`);
}

export {};
