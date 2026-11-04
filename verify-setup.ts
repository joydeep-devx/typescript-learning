/**
 * Purpose:        Confirm the repository toolchain works before Module 01 begins.
 * Should compile: Yes.
 * Expected output:
 *   TypeScript toolchain is working.
 *   Node.js <your version>
 *
 * This file is repository setup, not lesson material. Once Module 01 has examples of its
 * own you can delete it.
 *
 * Try it:
 *   npm run typecheck                  -> reports no errors
 *   npm run example verify-setup.ts    -> prints the two lines above
 *   npm run build                      -> writes dist/verify-setup.js, which you can open
 *                                         to see that the type annotations are gone
 */

const message: string = 'TypeScript toolchain is working.';

console.log(message);
console.log(`Node.js ${process.version}`);
