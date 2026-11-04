/**
 * Purpose:        The smallest useful TypeScript file.
 * Main concept:   TypeScript is JavaScript plus type annotations.
 * Should compile: Yes.
 * Expected output:
 *   Hello, TypeScript!
 *   Remove the types and this file is already valid JavaScript.
 *
 * Run it:  npm run example 01-Fundamentals/examples/hello-typescript.ts
 */

// `: string` is the annotation. Delete it and you have ordinary JavaScript.
const greeting: string = 'Hello, TypeScript!';

console.log(greeting);
console.log('Remove the types and this file is already valid JavaScript.');

// Marks this file as a module so its names do not clash with the other examples.
// Module 11 explains imports and exports properly.
export {};
