/**
 * Purpose:        Accept any number of arguments.
 * Main concept:   A rest parameter collects the remaining arguments into an array.
 * Should compile: Yes.
 * Expected output:
 *   Sum of nothing: 0
 *   Sum of 1,2,3: 6
 *   Joydeep scored 90, 75, 88
 *   Spread works too: 253
 *
 * Run it:  npm run example 04-Functions/examples/rest-parameters.ts
 */

// `...values` collects every remaining argument. Its type must be an array type —
// here `number[]`, so each individual argument must be a number.
function sum(...values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

console.log(`Sum of nothing: ${sum()}`);
console.log(`Sum of 1,2,3: ${sum(1, 2, 3)}`);

// A rest parameter can follow fixed parameters, and must be last.
function reportScores(studentName: string, ...scores: number[]): string {
  return `${studentName} scored ${scores.join(', ')}`;
}

console.log(reportScores('Joydeep', 90, 75, 88));

// Spreading an existing array into a rest parameter works as you would expect.
const existingScores: number[] = [90, 75, 88];
console.log(`Spread works too: ${sum(...existingScores)}`);

export {};
