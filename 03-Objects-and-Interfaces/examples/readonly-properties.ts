/**
 * Purpose:        Stop a property being reassigned after creation.
 * Main concept:   `readonly` is a compile-time rule. It leaves no trace at runtime.
 * Should compile: Yes.
 * Expected output:
 *   User 101: Joydeep
 *   Renamed to: Joy
 *   readonly is gone at runtime, so this mutation succeeded: 999
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/readonly-properties.ts
 */

interface UserAccount {
  readonly id: number;
  name: string;
}

const account: UserAccount = { id: 101, name: 'Joydeep' };

console.log(`User ${account.id}: ${account.name}`);

// Allowed: `name` is a normal property.
account.name = 'Joy';
console.log(`Renamed to: ${account.name}`);

// Not allowed: `id` is readonly.
// account.id = 202;  // Error TS2540: Cannot assign to 'id' because it is read-only.

// Module 01's type erasure has a consequence here. `readonly` is checked by the
// compiler and then deleted, so it cannot stop a mutation that the compiler never saw.
// Here the object is reached through a type that does not mention readonly at all.
const sameObject = account as { id: number; name: string };
sameObject.id = 999;

console.log(`readonly is gone at runtime, so this mutation succeeded: ${account.id}`);

// For genuine runtime immutability you need JavaScript, not types:
const frozen = Object.freeze({ id: 1, name: 'Frozen' });
void frozen;

export {};
