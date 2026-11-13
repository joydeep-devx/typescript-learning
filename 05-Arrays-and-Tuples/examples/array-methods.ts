/**
 * Purpose:        See how types flow through the array methods you use daily.
 * Main concept:   Each method's return type is derived from the callback.
 * Should compile: Yes.
 * Expected output:
 *   map to string[]: 90%, 75%, 88%
 *   filter keeps number[]: 90, 88
 *   reduce to a number: 253
 *   reduce to a different type: {"75":false,"88":true,"90":true}
 *   find returns number | undefined: 90
 *   some/every return boolean: true false
 *   sort mutates, toSorted does not: 75,88,90 and 90,75,88
 *   flatMap flattens one level: 1,2,3,4
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/array-methods.ts
 */

const scores: number[] = [90, 75, 88];

// map: the result's element type comes from what the callback returns.
const percentages: string[] = scores.map((score) => `${score}%`);
console.log(`map to string[]: ${percentages.join(', ')}`);

// filter: the element type is unchanged.
const passing: number[] = scores.filter((score) => score >= 80);
console.log(`filter keeps number[]: ${passing.join(', ')}`);

// reduce: the accumulator type is inferred from the initial value.
const total: number = scores.reduce((sum, score) => sum + score, 0);
console.log(`reduce to a number: ${total}`);

// reduce can build a completely different shape. The initial value's annotation is
// what tells TypeScript the accumulator type.
const passMap = scores.reduce<Record<string, boolean>>((accumulator, score) => {
  accumulator[String(score)] = score >= 80;
  return accumulator;
}, {});
// Note the printed key order is 75, 88, 90 rather than insertion order: JavaScript
// orders integer-like string keys numerically. A JavaScript rule, not a TypeScript one.
console.log(`reduce to a different type: ${JSON.stringify(passMap)}`);

// find returns `T | undefined` — it may not find anything, and TypeScript says so.
const firstHigh = scores.find((score) => score > 85);
if (firstHigh !== undefined) {
  console.log(`find returns number | undefined: ${firstHigh}`);
}

// some and every return plain booleans.
console.log(`some/every return boolean: ${scores.some((s) => s > 85)} ${scores.every((s) => s > 85)}`);

// sort mutates in place. toSorted (ES2023) returns a new array and leaves the original
// alone — safer, and available on Node 20+.
const copy = [...scores];
copy.sort((a, b) => a - b);
console.log(`sort mutates, toSorted does not: ${copy.join(',')} and ${scores.join(',')}`);

// flatMap maps then flattens one level.
const pairs: number[] = [1, 3].flatMap((n) => [n, n + 1]);
console.log(`flatMap flattens one level: ${pairs.join(',')}`);

export {};
