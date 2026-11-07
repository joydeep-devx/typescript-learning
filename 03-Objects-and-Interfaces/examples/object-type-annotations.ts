/**
 * Purpose:        Describe the shape of an object inline, without an interface yet.
 * Main concept:   An object type lists property names and their types.
 * Should compile: Yes.
 * Expected output:
 *   Joydeep (joydeep@example.com)
 *   Active: true
 *   Inferred shape works too: Laptop costs 74999
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/object-type-annotations.ts
 */

// An inline object type. Note the separators are semicolons, not commas — this is a
// type, not an object literal.
const user: { name: string; email: string; isActive: boolean } = {
  name: 'Joydeep',
  email: 'joydeep@example.com',
  isActive: true,
};

console.log(`${user.name} (${user.email})`);
console.log(`Active: ${user.isActive}`);

// Parameters can be typed the same way.
function describeUser(person: { name: string; email: string }): string {
  return `${person.name} <${person.email}>`;
}

// Inference works on objects as well. `product` gets the type
// { name: string; price: number } with no annotation written.
const product = {
  name: 'Laptop',
  price: 74999,
};

console.log(`Inferred shape works too: ${product.name} costs ${product.price}`);

// Referenced so it is not dead code.
void describeUser;

export {};
