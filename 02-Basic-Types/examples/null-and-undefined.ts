/**
 * Purpose:        Handle missing values with strictNullChecks switched on.
 * Main concept:   Under strict mode, null and undefined are not silently allowed
 *                 everywhere — you must say when a value can be absent, then check.
 * Should compile: Yes.
 * Expected output:
 *   Nickname: Joy
 *   Nickname: not set
 *   Middle name: none provided
 *
 * Run it:  npm run example 02-Basic-Types/examples/null-and-undefined.ts
 */

// Saying "this can also be null" is a union. Module 06 covers unions in full; here it
// is only used to show why checking is required.
function showNickname(nickname: string | null): void {
  // Without this check, `nickname.length` would be an error: it might be null.
  if (nickname === null) {
    console.log('Nickname: not set');
    return;
  }
  console.log(`Nickname: ${nickname}`);
}

showNickname('Joy');
showNickname(null);

// `undefined` means "no value was supplied". An optional parameter is automatically
// `string | undefined`.
function showMiddleName(middleName?: string): void {
  // `??` supplies a fallback when the value is null or undefined.
  console.log(`Middle name: ${middleName ?? 'none provided'}`);
}

showMiddleName();

export {};
