/**
 * Purpose:        Write explicit type annotations on variables and functions.
 * Main concept:   An annotation is a promise you make to the compiler about a value.
 * Should compile: Yes.
 * Expected output:
 *   Joydeep is 20 years old.
 *   Next year: 21
 *   Enrolled: true
 *
 * Run it:  npm run example 01-Fundamentals/examples/type-annotations.ts
 */

// Variable annotations: the type goes after the name, before the value.
const studentName: string = "Joydeep";
const studentAge: number = 20;
const isEnrolled: boolean = true;

// Function annotations: each parameter gets one, and the return type goes after the
// parameter list.
function describeStudent(name: string, age: number): string {
  return `${name} is ${age} years old.`;
}

function getNextAge(age: number): number {
  return age + 1;
}

console.log(describeStudent(studentName, studentAge));
console.log(`Next year: ${getNextAge(studentAge)}`);
console.log(`Enrolled: ${isEnrolled}`);

export {};
