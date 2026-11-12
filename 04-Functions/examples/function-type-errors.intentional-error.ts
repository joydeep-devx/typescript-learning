/**
 * Purpose:        The function-typing errors a beginner meets, in one place.
 * Main concept:   Reading tsc messages about arguments, returns, and callbacks.
 * Should compile: NO. Every numbered block below is a deliberate error.
 *
 * Excluded from the build by tsconfig.json. To see the errors:
 *
 *   npx tsc --noEmit --strict 04-Functions/examples/function-type-errors.intentional-error.ts
 *
 * Each error is explained in the module README under "Common Mistakes".
 */

// 1. An unannotated parameter, under strict mode.
function shout(message) {
  return String(message).toUpperCase();
}

// 2. Wrong argument type.
function double(value: number): number {
  return value * 2;
}
double('5');

// 3. Too few arguments.
function describe(name: string, age: number): string {
  return `${name} ${age}`;
}
describe('Joydeep');

// 4. A required parameter after an optional one.
function badOrder(note?: string, name: string): string {
  return `${note} ${name}`;
}

// 5. Not every code path returns a value.
function grade(score: number): string {
  if (score >= 50) {
    return 'pass';
  }
}

// 6. Callback has the wrong parameter type.
const names: string[] = ['Joydeep', 'Asha'];
names.map((name: number) => name * 2);

// 7. Calling the implementation signature of an overloaded function.
function makeId(prefix: string): string;
function makeId(prefix: string, suffix: string): string;
function makeId(prefix: string, suffix?: string, internal?: boolean): string {
  return `${prefix}${suffix ?? ''}${internal === true ? '!' : ''}`;
}
makeId('a', 'b', true);

export { shout, double, describe, badOrder, grade, makeId };
