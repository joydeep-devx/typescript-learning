/**
 * Purpose:        The object and interface errors a beginner meets, in one place.
 * Main concept:   Reading tsc messages about missing, extra, and misspelled properties.
 * Should compile: NO. Every numbered block below is a deliberate error.
 *
 * Excluded from the build by tsconfig.json. To see the errors:
 *
 *   npx tsc --noEmit --strict 03-Objects-and-Interfaces/examples/object-type-errors.intentional-error.ts
 *
 * Each error is explained in the module README under "Common Mistakes".
 */

interface Product {
  name: string;
  price: number;
  discountPercent?: number;
}

// 1. A required property is missing.
const incomplete: Product = { name: 'Laptop' };

// 2. Excess property on an object literal (a misspelled key).
const misspelled: Product = { name: 'Phone', price: 54999, discountPrecent: 10 };

// 3. A property has the wrong type.
const wrongType: Product = { name: 'Tablet', price: '29999' };

// 4. Reading an optional property without checking it first.
function applyDiscount(item: Product): number {
  return item.price * (1 - item.discountPercent / 100);
}

// 5. Assigning to a readonly property.
interface Session {
  readonly token: string;
}
const session: Session = { token: 'abc' };
session.token = 'xyz';

// 6. Reading a property that the type does not declare.
const user: { name: string } = { name: 'Joydeep' };
console.log(user.email);

export { incomplete, misspelled, wrongType, applyDiscount, session };
