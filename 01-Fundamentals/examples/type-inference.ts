/**
 * Purpose:        See what TypeScript works out on its own, with no annotations.
 * Main concept:   Type inference — TypeScript reads the value and assigns the type.
 * Should compile: Yes.
 * Expected output:
 *   TYPESCRIPT
 *   29.99
 *   3
 *   Next.js
 *
 * Hover over each variable in your editor. Everything below has a type, even though
 * nothing below is annotated.
 *
 * Run it:  npm run example 01-Fundamentals/examples/type-inference.ts
 */

// Inferred as `string`. Writing `: string` here would add nothing.
const language = 'TypeScript';

// Inferred as `number`.
const price = 29.99;

// A return type is inferred from what the function returns. This one returns `number`.
function countCharacters(text: string) {
  return text.length;
}

// `const` can never be reassigned, so TypeScript infers the narrow literal type
// 'React'. `let` can be reassigned, so its type widens to `string` instead — which is
// why the next line is allowed.
let framework = 'React';
framework = 'Next.js';

console.log(language.toUpperCase());
console.log(price);
console.log(countCharacters('abc'));
console.log(framework);

export {};
