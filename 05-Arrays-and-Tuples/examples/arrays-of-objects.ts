/**
 * Purpose:        Model a realistic list of records.
 * Main concept:   An interface plus `[]` is how most real data gets typed.
 * Should compile: Yes.
 * Expected output:
 *   3 product(s) loaded
 *   In stock: Laptop, Keyboard
 *   Cheapest in stock: Keyboard
 *   Names only: Laptop, Mouse, Keyboard
 *   Grouped first item: Laptop
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/arrays-of-objects.ts
 */

interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { id: 'P1', name: 'Laptop', price: 74999, inStock: true },
  { id: 'P2', name: 'Mouse', price: 4999, inStock: false },
  { id: 'P3', name: 'Keyboard', price: 2999, inStock: true },
];

console.log(`${products.length} product(s) loaded`);

// Every callback parameter below is typed automatically, because `products` is
// Product[]. This is Module 04's contextual typing doing the work.
const available = products.filter((product) => product.inStock);
console.log(`In stock: ${available.map((product) => product.name).join(', ')}`);

// `reduce` keeps the element type through the accumulator too.
const cheapest = available.reduce((lowest, product) =>
  product.price < lowest.price ? product : lowest,
);
console.log(`Cheapest in stock: ${cheapest.name}`);

// `map` changes the element type: Product[] becomes string[].
const names: string[] = products.map((product) => product.name);
console.log(`Names only: ${names.join(', ')}`);

// An array of objects nested inside another object.
interface Category {
  label: string;
  items: Product[];
}

const electronics: Category = { label: 'Electronics', items: products };
// Index access is checked: `items[0]` is Product | undefined under this repository's
// noUncheckedIndexedAccess setting, so it needs a check before use.
const firstItem = electronics.items[0];
if (firstItem !== undefined) {
  console.log(`Grouped first item: ${firstItem.name}`);
}

export {};
