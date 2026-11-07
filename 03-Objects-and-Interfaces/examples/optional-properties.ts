/**
 * Purpose:        Allow a property to be missing.
 * Main concept:   `?` marks a property optional, which adds `| undefined` to its type.
 * Should compile: Yes.
 * Expected output:
 *   Laptop — 74999 (no discount)
 *   Phone — 54999 (10% off)
 *   Tablet — 29999 (no discount)
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/optional-properties.ts
 */

interface Product {
  name: string;
  price: number;
  // Optional: a Product may or may not carry a discount.
  discountPercent?: number;
}

function describeProduct(item: Product): string {
  // `discountPercent` is `number | undefined`, so it must be checked before use.
  // Module 02's nullish coalescing is the short way to do that.
  const discount = item.discountPercent ?? 0;

  const label = discount === 0 ? 'no discount' : `${discount}% off`;
  return `${item.name} — ${item.price} (${label})`;
}

// Omitting the optional property is fine.
const laptop: Product = { name: 'Laptop', price: 74999 };
const phone: Product = { name: 'Phone', price: 54999, discountPercent: 10 };

// Explicitly passing `undefined` is also accepted for an optional property.
const tablet: Product = { name: 'Tablet', price: 29999, discountPercent: undefined };

console.log(describeProduct(laptop));
console.log(describeProduct(phone));
console.log(describeProduct(tablet));

export {};
