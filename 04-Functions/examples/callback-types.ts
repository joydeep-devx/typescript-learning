/**
 * Purpose:        Type functions that receive other functions, over arrays and objects.
 * Main concept:   Callback parameters, and why array methods need no annotations.
 * Should compile: Yes.
 * Expected output:
 *   Names: Joydeep, Asha
 *   In stock: 2
 *   Total: 109997
 *   Each: Laptop
 *   Each: Mouse
 *   Each: Keyboard
 *   Done: processed 3 product(s)
 *
 * Run it:  npm run example 04-Functions/examples/callback-types.ts
 */

interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { name: 'Laptop', price: 74999, inStock: true },
  { name: 'Mouse', price: 4999, inStock: false },
  { name: 'Keyboard', price: 29999, inStock: true },
];

const users = [
  { name: 'Joydeep', age: 20 },
  { name: 'Asha', age: 24 },
];

// Built-in array methods already carry callback types. `user` is inferred from the
// array, and the result of map is inferred from what the callback returns.
const names = users.map((user) => user.name);
console.log(`Names: ${names.join(', ')}`);

const available = products.filter((product) => product.inStock);
console.log(`In stock: ${available.length}`);

const total = products.reduce((sum, product) => sum + product.price, 0);
console.log(`Total: ${total}`);

// Writing your own function that takes a callback: annotate the callback parameter
// with a function type.
function forEachProduct(items: Product[], action: (item: Product) => void): void {
  for (const item of items) {
    action(item);
  }
}

// `item` needs no annotation here — contextual typing supplies Product.
forEachProduct(products, (item) => console.log(`Each: ${item.name}`));

// A callback that itself receives a result, which is the shape of most Node-style and
// event-driven APIs.
function processAll(
  items: Product[],
  onComplete: (count: number) => string,
): void {
  console.log(onComplete(items.length));
}

processAll(products, (count) => `Done: processed ${count} product(s)`);

export {};
