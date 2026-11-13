/**
 * Purpose:        Put the module together on realistic list work.
 * Main concept:   Typed transformations over an array of records.
 * Should compile: Yes.
 * Expected output:
 *   Total revenue: 112996
 *   Electronics: 2 item(s)
 *   Stationery: 1 item(s)
 *   Top seller: Laptop
 *   Sorted by price: Notebook, Keyboard, Laptop
 *   Name/price pairs: Laptop=74999 | Keyboard=29999 | Notebook=7998
 *
 * Run it:  npm run example 05-Arrays-and-Tuples/examples/practical-array-tasks.ts
 */

interface OrderLine {
  product: string;
  category: 'Electronics' | 'Stationery';
  unitPrice: number;
  quantity: number;
}

const lines: OrderLine[] = [
  { product: 'Laptop', category: 'Electronics', unitPrice: 74999, quantity: 1 },
  { product: 'Keyboard', category: 'Electronics', unitPrice: 29999, quantity: 1 },
  { product: 'Notebook', category: 'Stationery', unitPrice: 3999, quantity: 2 },
];

// 1. Sum a derived value.
const totalRevenue = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
console.log(`Total revenue: ${totalRevenue}`);

// 2. Group into a Record. Annotating the accumulator is what makes this type-safe.
const byCategory = lines.reduce<Record<string, OrderLine[]>>((groups, line) => {
  const existing = groups[line.category] ?? [];
  existing.push(line);
  groups[line.category] = existing;
  return groups;
}, {});

console.log(`Electronics: ${byCategory['Electronics']?.length ?? 0} item(s)`);
console.log(`Stationery: ${byCategory['Stationery']?.length ?? 0} item(s)`);

// 3. Find the maximum by a derived value.
const topSeller = lines.reduce((best, line) =>
  line.unitPrice * line.quantity > best.unitPrice * best.quantity ? line : best,
);
console.log(`Top seller: ${topSeller.product}`);

// 4. Sort a copy, never the original. Spreading first avoids mutating `lines`.
const byLineTotal = [...lines].sort(
  (a, b) => a.unitPrice * a.quantity - b.unitPrice * b.quantity,
);
console.log(`Sorted by price: ${byLineTotal.map((line) => line.product).join(', ')}`);

// 5. Build an array of tuples — a common shape when feeding Object.fromEntries or a Map.
const pairs: [string, number][] = lines.map((line) => [
  line.product,
  line.unitPrice * line.quantity,
]);

console.log(
  `Name/price pairs: ${pairs.map(([name, value]) => `${name}=${value}`).join(' | ')}`,
);

export {};
