/**
 * Purpose:        Type an object that contains other objects and arrays of objects.
 * Main concept:   Object types nest. Name the inner shapes rather than inlining them.
 * Should compile: Yes.
 * Expected output:
 *   Order ORD-5501 for Joydeep
 *   Ships to: Kolkata, 700001
 *   2 item(s), total 79998
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/nested-objects.ts
 */

interface Address {
  city: string;
  postalCode: string;
}

interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

interface Order {
  reference: string;
  customerName: string;
  // A nested object.
  shippingAddress: Address;
  // An array of objects.
  items: OrderItem[];
}

const order: Order = {
  reference: 'ORD-5501',
  customerName: 'Joydeep',
  shippingAddress: {
    city: 'Kolkata',
    postalCode: '700001',
  },
  items: [
    { productName: 'Laptop', quantity: 1, unitPrice: 74999 },
    { productName: 'Mouse', quantity: 1, unitPrice: 4999 },
  ],
};

console.log(`Order ${order.reference} for ${order.customerName}`);
console.log(`Ships to: ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}`);

// The callback parameter is typed automatically, because `items` is OrderItem[].
const total = order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

console.log(`${order.items.length} item(s), total ${total}`);

export {};
