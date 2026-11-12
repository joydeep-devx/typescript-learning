/**
 * Purpose:        Give one function several precise signatures.
 * Main concept:   Overload signatures are what callers see; the implementation
 *                 signature is private to the function.
 * Should compile: Yes.
 * Expected output:
 *   From timestamp: 2026-01-01
 *   From parts: 2026-03-15
 *   Padded: 007
 *   Padded: ***hi
 *
 * Run it:  npm run example 04-Functions/examples/function-overloads.ts
 */

// Two overload signatures: these are the only ways the function may be called.
function makeDate(timestamp: number): string;
function makeDate(year: number, month: number, day: number): string;

// The implementation signature. It must be compatible with every overload, and it is
// NOT callable from outside — `makeDate(1, 2)` is an error even though it would fit
// this signature.
function makeDate(yearOrTimestamp: number, month?: number, day?: number): string {
  if (month === undefined || day === undefined) {
    return new Date(yearOrTimestamp).toISOString().slice(0, 10);
  }
  const paddedMonth = String(month).padStart(2, '0');
  const paddedDay = String(day).padStart(2, '0');
  return `${yearOrTimestamp}-${paddedMonth}-${paddedDay}`;
}

console.log(`From timestamp: ${makeDate(Date.UTC(2026, 0, 1))}`);
console.log(`From parts: ${makeDate(2026, 3, 15)}`);

// makeDate(2026, 3);  // Error TS2575: No overload expects 2 arguments.

// Overloads earn their keep when the RETURN type depends on the arguments.
function pad(value: number, length: number): string;
function pad(value: string, length: number, filler: string): string;
function pad(value: number | string, length: number, filler = '0'): string {
  return String(value).padStart(length, filler);
}

console.log(`Padded: ${pad(7, 3)}`);
console.log(`Padded: ${pad('hi', 5, '*')}`);

export {};
