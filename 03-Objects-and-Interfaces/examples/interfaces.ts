/**
 * Purpose:        Give an object shape a reusable name.
 * Main concept:   An interface is a named object type. It disappears at compile time.
 * Should compile: Yes.
 * Expected output:
 *   Laptop: 74999
 *   Phone: 54999
 *   Cheapest: Phone
 *   Methods can be part of the shape: LAPTOP
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/interfaces.ts
 */

interface Product {
  name: string;
  price: number;
}

// The same interface types variables, parameters, and return values.
const laptop: Product = { name: 'Laptop', price: 74999 };
const phone: Product = { name: 'Phone', price: 54999 };

function printProduct(item: Product): void {
  console.log(`${item.name}: ${item.price}`);
}

function cheaper(first: Product, second: Product): Product {
  return first.price <= second.price ? first : second;
}

printProduct(laptop);
printProduct(phone);
console.log(`Cheapest: ${cheaper(laptop, phone).name}`);

// An interface can describe methods as well as data.
interface Labelled {
  label: string;
  describe(): string;
}

const item: Labelled = {
  label: 'Laptop',
  describe() {
    return this.label.toUpperCase();
  },
};

console.log(`Methods can be part of the shape: ${item.describe()}`);

export {};
