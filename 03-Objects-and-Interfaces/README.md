# 03 — Objects and Interfaces

## 1. Overview

Almost all the data you handle as a full-stack developer is **objects**: React props, Express
request bodies, MongoDB documents, API responses. This module is about describing their shape.

It also introduces the idea that explains most of TypeScript's behaviour with objects:
**structural typing**. TypeScript does not care what you named a type. It compares the
properties. Two unrelated interfaces with matching members are interchangeable, and a type
with *more* properties than required is accepted — except in one specific case that trips up
every beginner.

By the end of this module you can model a realistic domain — users, products, orders, API
envelopes — and have the compiler check every access against it.

## 2. Learning Objectives

After this module you should be able to:

- Write an inline object type annotation
- Explain what TypeScript infers for an object literal
- Mark a property optional with `?`, and explain what that adds to its type
- Use `readonly`, and explain why it does not prevent mutation at runtime
- Type nested objects and arrays of objects
- Declare an `interface` and reuse it for variables, parameters, and returns
- Describe methods in an interface
- Extend an interface with `extends`
- Compose an interface from several smaller ones
- Explain structural typing, and why it is called duck typing
- Explain the excess property check, and why object literals behave differently
- Read and fix the six most common object-type errors

## 3. Prerequisites

| You need | From |
|---|---|
| Annotations, inference, type erasure | [Module 01](../01-Fundamentals/) |
| `strictNullChecks`, `??`, optional values | [Module 02](../02-Basic-Types/) |
| Assignability — narrow fits wide | [Module 02](../02-Basic-Types/) §4.10 |
| Literal types | [Module 02](../02-Basic-Types/) §4.9 |
| JavaScript objects, nesting, `Object.freeze` | Your existing JavaScript |

Deferred on purpose: `type` aliases appear in Module 07, which also covers how they differ
from interfaces. Classes and `implements` are Module 08. `Pick`, `Omit`, and `Partial` are
Module 10 — so where this module repeats a few properties by hand, that is why.

## 4. Concepts

### 4.1 Object types

An object type lists property names and their types:

```ts
const user: { name: string; email: string; isActive: boolean } = {
  name: 'Joydeep',
  email: 'joydeep@example.com',
  isActive: true,
};
```

**Note the separators are semicolons**, not commas. This is a *type*, not an object literal.
Commas are also accepted, and newlines alone are enough in a multi-line type, but semicolons
are the convention.

The same syntax types a parameter:

```ts
function describeUser(person: { name: string; email: string }): string {
  return `${person.name} <${person.email}>`;
}
```

Accessing anything not declared is an error, which is the point:

```ts
console.log(user.age); // Error: Property 'age' does not exist
```

**Inference works on objects too:**

```ts
const product = { name: 'Laptop', price: 74999 };
// inferred as { name: string; price: number }
```

Note what inference did *not* do: `name` is `string`, not the literal `'Laptop'`. Object
literal properties are mutable, so they widen — the Module 02 widening rule again.

Inline types get unreadable fast. Once a shape is used more than once, name it — which is what
an interface is for.

See [`examples/object-type-annotations.ts`](./examples/object-type-annotations.ts).

### 4.2 Interfaces

An `interface` gives an object shape a reusable name:

```ts
interface Product {
  name: string;
  price: number;
}

const laptop: Product = { name: 'Laptop', price: 74999 };

function printProduct(item: Product): void {
  console.log(`${item.name}: ${item.price}`);
}

function cheaper(first: Product, second: Product): Product {
  return first.price <= second.price ? first : second;
}
```

One declaration now types variables, parameters, and return values. Change `Product` and every
use site is re-checked.

Interfaces can describe **methods**:

```ts
interface Labelled {
  label: string;
  describe(): string;
}
```

Like everything type-level, **an interface produces no JavaScript**. It is erased entirely
(Module 01 §4.12). You cannot check `if (x instanceof Product)` — there is no `Product` at
runtime.

**Interview relevance:** "Does an interface exist at runtime?" No. It is purely a compile-time
description. This is why validating API data needs real code, not an interface.

See [`examples/interfaces.ts`](./examples/interfaces.ts).

### 4.3 Optional properties

`?` marks a property that may be absent:

```ts
interface Product {
  name: string;
  price: number;
  discountPercent?: number;
}

const laptop: Product = { name: 'Laptop', price: 74999 }; // fine
```

`discountPercent?: number` means its type is `number | undefined`. So under
`strictNullChecks` you must handle the absence before using it:

```ts
function describeProduct(item: Product): string {
  const discount = item.discountPercent ?? 0;  // Module 02's ??
  // ...
}
```

Reading it directly is an error: `'item.discountPercent' is possibly 'undefined'` (TS18048).

**`?` versus `| undefined`** — a distinction worth knowing:

```ts
interface A { value?: number }           // may be omitted entirely
interface B { value: number | undefined } // must be present, may be undefined
```

```ts
const a: A = {};                 // fine
const b: B = {};                 // Error: 'value' is missing
const b2: B = { value: undefined }; // fine
```

`?` makes the *key* optional. `| undefined` makes only the *value* nullable. In practice `?` is
what you want; `| undefined` is for when a key must be explicitly acknowledged.

See [`examples/optional-properties.ts`](./examples/optional-properties.ts).

### 4.4 Readonly properties

`readonly` stops reassignment after the object is created:

```ts
interface UserAccount {
  readonly id: number;
  name: string;
}

const account: UserAccount = { id: 101, name: 'Joydeep' };

account.name = 'Joy';  // fine
account.id = 202;      // Error TS2540: Cannot assign to 'id' because it is read-only
```

**`readonly` is a compile-time rule only.** Module 01's type erasure applies: it is checked,
then deleted. It cannot stop a mutation the compiler never sees:

```ts
const sameObject = account as { id: number; name: string };
sameObject.id = 999;   // no error, and it really changes
console.log(account.id); // 999
```

For genuine runtime immutability you need JavaScript:

```ts
const frozen = Object.freeze({ id: 1, name: 'Frozen' });
```

Note also that `readonly` is **shallow** — a `readonly` property holding an object does not
freeze that object's contents.

**Interview relevance:** "Does `readonly` make an object immutable?" No — it prevents
reassignment through that type at compile time, nothing more. `Object.freeze` is the runtime
mechanism. A clean answer here demonstrates you understand erasure.

See [`examples/readonly-properties.ts`](./examples/readonly-properties.ts).

### 4.5 Nested objects

Object types nest naturally. You *can* inline them:

```ts
interface Order {
  reference: string;
  shippingAddress: { city: string; postalCode: string };
}
```

But naming the inner shapes is better — reusable, and far more readable:

```ts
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
  shippingAddress: Address;   // nested object
  items: OrderItem[];         // array of objects
}
```

Access is checked all the way down — `order.shippingAddress.city` is a `string`, and
`order.shippingAddress.cty` is an error.

Arrays of objects combine with Module 02's contextual typing, so callbacks need no annotation:

```ts
const total = order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
```

`item` is an `OrderItem` because `items` is `OrderItem[]`.

See [`examples/nested-objects.ts`](./examples/nested-objects.ts).

### 4.6 Extending interfaces

`extends` builds a specific shape on a general one:

```ts
interface Event {
  id: string;
  title: string;
}

interface OnlineEvent extends Event {
  joinUrl: string;
}
```

`OnlineEvent` now requires `id`, `title`, and `joinUrl`.

Anywhere an `Event` is expected, an `OnlineEvent` is accepted — it has everything `Event`
needs. That is Module 02's assignability rule applied to objects: narrow fits wide.

```ts
function printEvent(event: Event): void { /* ... */ }
printEvent(workshop); // workshop is an OnlineEvent — fine
```

An interface may extend **several** at once, which is the next section.

You can also *narrow* a property type when extending, as long as the new type is assignable to
the old one — e.g. redeclaring `status: string` as `status: 'draft' | 'live'`. Widening it
instead is an error.

See [`examples/extending-interfaces.ts`](./examples/extending-interfaces.ts).

### 4.7 Interface composition

Rather than one large interface, describe one concern per interface and combine:

```ts
interface Identifiable { id: string }
interface Timestamped { createdAt: string; updatedAt: string }
interface ContactDetails { name: string; email: string }

interface UserRecord extends Identifiable, Timestamped, ContactDetails {}
```

`UserRecord` requires all five properties. The empty body is normal — composition is the whole
purpose of the declaration.

This is how real API types get built:

```ts
interface ApiMeta { ok: boolean; requestId: string }

interface UserListResponse extends ApiMeta {
  data: UserRecord[];
}
```

`Timestamped` and `ApiMeta` are now reusable across every entity and endpoint. Compare that to
repeating `createdAt` and `updatedAt` in fifteen interfaces.

**Conflicting members are an error.** If two parents declare the same property with
incompatible types, the extending interface is rejected — TypeScript will not silently pick one.

Module 07 shows the other way to do this, with intersection types (`A & B`), and when each is
preferable.

See [`examples/interface-composition.ts`](./examples/interface-composition.ts).

### 4.8 Structural typing

**TypeScript compares shapes, not names.** This is the most important idea in the module.

```ts
interface Point { x: number; y: number }
interface Vector { x: number; y: number }

function printPoint(point: Point): void { /* ... */ }

const vector: Vector = { x: 1, y: 2 };
printPoint(vector); // accepted
```

`Vector` and `Point` were never declared as related. They are interchangeable because their
members match. This is often called **duck typing** — if it has the right shape, it qualifies.

Languages like Java use **nominal typing**, where a class must explicitly declare that it
implements an interface. TypeScript does not, and that is deliberate: it has to describe
JavaScript, where objects are just bags of properties with no declared lineage.

**Extra properties are fine** — a value with more than required still satisfies the
requirement:

```ts
const detailedUser = { name: 'Joydeep', email: 'joydeep@example.com', age: 20 };
greet(detailedUser); // greet wants { name: string } — accepted
```

Nothing can break: `greet` only touches `name`, which is present.

### 4.9 The excess property check

Here is the exception that confuses everyone. The *same* extra property is **rejected** when
written as an object literal:

```ts
greet({ name: 'Joydeep', email: 'joydeep@example.com' });
// Error TS2353: Object literal may only specify known properties,
// and 'email' does not exist in type 'UserSummary'.
```

Structurally this is identical to the accepted case. So why reject it?

Because an object literal written on the spot has no other purpose. If it carries a key the
target type does not know about, you almost certainly made a **typo** or targeted the wrong
type — and TypeScript would rather tell you:

```ts
const misspelled: Product = { name: 'Phone', price: 54999, discountPrecent: 10 };
// Error TS2561: ... Did you mean to write 'discountPercent'?
```

That error has caught a real bug. Without the excess property check, the typo would be silently
accepted and `discountPercent` would be `undefined` forever.

**The rule:** object literals assigned or passed *directly* get the strict check. Once the
value is in a variable, ordinary structural rules apply.

Workarounds, in order of preference: fix the typo; add the property to the interface; assign to
a variable first. An `as` assertion also silences it, and is the worst option — Module 01
explains why.

**Interview relevance:** this is a favourite question because it looks like an inconsistency
and is actually a deliberate safety feature. Being able to explain *why* the two cases differ
is the answer they are looking for.

See [`examples/structural-typing.ts`](./examples/structural-typing.ts).

## 5. Practical Examples

All files are in [`examples/`](./examples/), each opening with a header stating purpose, whether
it compiles, and expected output. Each ends with `export {};` to keep names from colliding.

| File | Purpose | Main concept | Compiles? |
|---|---|---|---|
| [`object-type-annotations.ts`](./examples/object-type-annotations.ts) | Describe a shape inline | Object types, inference | Yes |
| [`optional-properties.ts`](./examples/optional-properties.ts) | Let a property be absent | `?`, `??` | Yes |
| [`readonly-properties.ts`](./examples/readonly-properties.ts) | Prevent reassignment | `readonly`, erasure | Yes |
| [`nested-objects.ts`](./examples/nested-objects.ts) | Objects inside objects | Nesting, arrays of objects | Yes |
| [`interfaces.ts`](./examples/interfaces.ts) | Name a shape | `interface`, methods | Yes |
| [`extending-interfaces.ts`](./examples/extending-interfaces.ts) | Specific from general | `extends` | Yes |
| [`interface-composition.ts`](./examples/interface-composition.ts) | Assemble from small pieces | Multiple `extends` | Yes |
| [`structural-typing.ts`](./examples/structural-typing.ts) | Shape beats name | Structural typing, excess property check | Yes |
| [`object-type-errors.intentional-error.ts`](./examples/object-type-errors.intentional-error.ts) | Six errors in one file | Reading `tsc` messages | **No — by design** |

**Expected output**

```
object-type-annotations.ts
  Joydeep (joydeep@example.com)
  Active: true
  Inferred shape works too: Laptop costs 74999

optional-properties.ts
  Laptop — 74999 (no discount)
  Phone — 54999 (10% off)
  Tablet — 29999 (no discount)

readonly-properties.ts
  User 101: Joydeep
  Renamed to: Joy
  readonly is gone at runtime, so this mutation succeeded: 999

nested-objects.ts
  Order ORD-5501 for Joydeep
  Ships to: Kolkata, 700001
  2 item(s), total 79998

interfaces.ts
  Laptop: 74999
  Phone: 54999
  Cheapest: Phone
  Methods can be part of the shape: LAPTOP

extending-interfaces.ts
  [EVT-1] Team Standup
  [EVT-2] TypeScript Workshop (online, https://meet.example.com/ts)
  [EVT-3] Annual Meetup (venue: Science City)

interface-composition.ts
  USR-7 created 2026-01-10, updated 2026-02-02
  Joydeep (joydeep@example.com)
  API ok=true, 2 user(s)

structural-typing.ts
  Point accepted: 3, 4
  A Vector fits Point because the shape matches: 1, 2
  Point accepted: 1, 2
  Extra properties are fine when passing a variable: Joydeep
```

**Type-checking behaviour**

The first eight pass `npm run typecheck` cleanly. The ninth is excluded from the build. See its
errors on demand:

```bash
npx tsc --noEmit --strict 03-Objects-and-Interfaces/examples/object-type-errors.intentional-error.ts
```

Several files have commented-out lines marked `// Error:`. Uncomment them one at a time and
read the message — the fastest way to learn them.

The most instructive file is `readonly-properties.ts`: it compiles, and then mutates a
`readonly` property at runtime. If that surprises you, re-read Module 01 §4.12.

**Suggested order:** `object-type-annotations` → `interfaces` → `optional-properties` →
`readonly-properties` → `nested-objects` → `extending-interfaces` → `interface-composition` →
`structural-typing` → `object-type-errors`.

## 6. Common Mistakes

### Using commas instead of semicolons, or vice versa

```ts
// Type — semicolons
interface User { name: string; age: number }

// Value — commas
const user = { name: 'Joydeep', age: 20 };
```

Commas in a type are legal, so this is a style issue rather than an error — but mixing them
reads badly.

### Reading an optional property without checking

```ts
// Wrong
function applyDiscount(item: Product): number {
  return item.price * (1 - item.discountPercent / 100); // possibly undefined
}
```

```ts
// Right
function applyDiscount(item: Product): number {
  const discount = item.discountPercent ?? 0;
  return item.price * (1 - discount / 100);
}
```

### Expecting `readonly` to work at runtime

```ts
const sameObject = account as { id: number; name: string };
sameObject.id = 999; // no error, and it really changes
```

`readonly` is erased. Use `Object.freeze` if you need runtime enforcement.

### Fighting the excess property check with `as`

```ts
// Wrong — silences a real typo
const p = { name: 'Phone', price: 1, discountPrecent: 10 } as Product;
```

```ts
// Right — fix the typo
const p: Product = { name: 'Phone', price: 1, discountPercent: 10 };
```

### Expecting an interface at runtime

```ts
if (data instanceof Product) { }  // Error: 'Product' only refers to a type
```

Interfaces are erased. Check shape instead — `'price' in data` — or validate properly
(Module 13).

### Repeating the same properties in many interfaces

Compose instead:

```ts
interface Timestamped { createdAt: string; updatedAt: string }
interface UserRecord extends Identifiable, Timestamped, ContactDetails {}
```

### Inlining deeply nested types

```ts
// Hard to read, impossible to reuse
const order: { items: { product: { name: string; price: number } }[] } = /* ... */;
```

Name each level.

### The six compiler errors in `object-type-errors.intentional-error.ts`

| # | Code | Message | Cause | Fix |
|---|---|---|---|---|
| 1 | TS2741 | Property 'price' is missing in type '{ name: string; }' but required in type 'Product' | Required property omitted | Add it, or make it optional |
| 2 | TS2561 | 'discountPrecent' does not exist in type 'Product'. Did you mean to write 'discountPercent'? | Misspelled key, caught by the excess property check | Fix the spelling |
| 3 | TS2322 | Type 'string' is not assignable to type 'number' | Property has the wrong type | `price: 29999`, not `'29999'` |
| 4 | TS18048 | 'item.discountPercent' is possibly 'undefined' | Optional property read without a check | `item.discountPercent ?? 0` |
| 5 | TS2540 | Cannot assign to 'token' because it is a read-only property | Assigned to `readonly` | Create a new object instead |
| 6 | TS2339 | Property 'email' does not exist on type '{ name: string; }' | Read a property the type does not declare | Add it to the type, or do not read it |

Error 2 is worth dwelling on: TypeScript spotted the typo **and suggested the correct name**.
That is the excess property check (§4.9) paying for itself. Note it is TS2561 — the
"did you mean" variant — because `discountPrecent` is close enough to a real property to guess;
an unrecognisable key gives the plainer TS2353 instead.

## 7. Interview Questions

**How do you describe an object's shape in TypeScript?**
With an inline object type (`{ name: string; price: number }`) or, preferably once reused, a
named `interface`. Both list property names with their types, and both are erased at compile
time.

**What is an interface?**
A named description of an object's shape — properties, their types, and optionally methods. It
is purely compile-time and produces no JavaScript.

**Does an interface exist at runtime?**
No. It is erased entirely, so `instanceof` against an interface is impossible. Runtime shape
checks need real code, such as `in` checks or a validation library.

**How do you make a property optional, and what type does it get?**
With `?`. The property's type becomes `T | undefined`, and under `strictNullChecks` it must be
checked before use.

**What is the difference between `value?: number` and `value: number | undefined`?**
`?` makes the key itself optional, so `{}` is valid. `| undefined` requires the key to be
present but allows the value to be `undefined`, so `{}` is an error and `{ value: undefined }`
is fine.

**What does `readonly` do? Does it make an object immutable?**
It prevents reassignment of that property through that type, at compile time only. It does not
make the object immutable: it is erased, so a differently-typed reference can still mutate it,
and it is shallow. `Object.freeze` is the runtime mechanism.

**What is structural typing?**
TypeScript decides compatibility by comparing members, not by checking declared names or
inheritance. Two unrelated interfaces with the same shape are interchangeable. Often called
duck typing.

**How does structural typing differ from nominal typing?**
Nominal systems (Java, C#) require a type to declare that it implements an interface.
Structural systems only require the shape to match. TypeScript is structural because it
describes JavaScript, where objects have no declared lineage.

**Why does passing an object literal with an extra property fail, when passing a variable with
the same extra property succeeds?**
The excess property check. A literal written directly at the assignment or call site has no
other use, so an unknown key is almost certainly a typo or a wrong target type — TypeScript
flags it. Once the value is in a variable, normal structural rules apply, and extra properties
are harmless because the consumer only reads what it declared.

**How do you extend an interface?**
`interface OnlineEvent extends Event { joinUrl: string }`. The child requires everything the
parent did plus its own members, and is accepted anywhere the parent is expected.

**Can an interface extend more than one interface?**
Yes — `extends A, B, C`. Conflicting members with incompatible types are an error rather than
silently resolved.

**Why compose small interfaces instead of writing one large one?**
Reuse and single responsibility. `Timestamped` and `ApiMeta` can be shared across every entity
and endpoint, instead of repeating `createdAt`/`updatedAt` in fifteen places.

**If an API returns JSON, is typing it with an interface enough?**
No. The interface is a claim about data the program has not inspected; it is erased before the
response arrives. Type it `unknown` and validate, or use a runtime validation library. This is
Module 01's "TypeScript checks your code, not your data" applied to objects.

**How would you type React props?**
As an interface or type alias describing the props object, with `?` for optional props. The
excess property check helps here: JSX attributes are checked like an object literal, so a
misspelled prop name is caught.

## 8. Practice Questions

Attempt everything before reading section 10.

### Conceptual

1. What does structural typing mean, in one sentence?
2. Why does TypeScript use structural rather than nominal typing?
3. Why is an object literal with an extra property rejected when a variable with the same extra
   property is accepted?
4. Does `readonly` prevent mutation at runtime? Explain.
5. What is the difference between `name?: string` and `name: string | undefined`?
6. Why can you not write `if (x instanceof MyInterface)`?

### Predict the output

**Q7** — does this compile?

```ts
interface A { x: number }
interface B { x: number; y: number }

const b: B = { x: 1, y: 2 };
const a: A = b;
```

**Q8** — does this compile?

```ts
interface A { x: number }
const a: A = { x: 1, y: 2 };
```

**Q9** — what prints?

```ts
interface Session { readonly token: string }
const s: Session = { token: 'abc' };
const loose = s as { token: string };
loose.token = 'xyz';
console.log(s.token);
```

**Q10** — what is the inferred type of `config`?

```ts
const config = { retries: 3, host: 'localhost' };
```

### Fix the error

**Q11**

```ts
interface Product { name: string; price: number }
const item: Product = { name: 'Laptop' };
```

**Q12**

```ts
interface Product { name: string; discountPercent?: number }
function finalPrice(item: Product, base: number): number {
  return base * (1 - item.discountPercent / 100);
}
```

**Q13**

```ts
interface User { name: string; email: string }
const user: User = { name: 'Joydeep', emali: 'typo@example.com' };
```

### Coding exercises

**Q14** — Model a blog post: required `id` (string), `title` (string), `publishedAt` (string);
optional `subtitle`; `readonly` `id`. Then write `summarise(post)` returning
`"title — subtitle"` when a subtitle exists and just `"title"` otherwise.

**Q15** — Model an API response for a product list. Build it from two interfaces: one for the
envelope (`ok`, `requestId`) and one for the payload (`data: Product[]`). Compose them with
`extends`.

**Q16** — Model a `Cart` with `items` (each having `productName`, `quantity`, `unitPrice`) and
a nested `customer` object (`name`, optional `email`). Write `cartTotal(cart)` returning the
sum of `quantity * unitPrice`.

**Q17** — Write two unrelated interfaces with identical shapes and a function accepting one of
them. Pass a value of the other type. Explain in a comment why it is accepted.

## 9. Summary

- An object type lists property names and types; semicolons separate members.
- An `interface` names a shape so it can be reused — and is erased at compile time.
- Interfaces can describe methods, not just data.
- `?` makes a key optional and adds `| undefined`; check before use.
- `| undefined` alone requires the key but allows an undefined value.
- `readonly` is compile-time and shallow. `Object.freeze` is the runtime version.
- Name nested shapes rather than inlining them; arrays of objects get contextual typing free.
- `extends` builds specific from general; a child is accepted where the parent is expected.
- An interface can extend several others — compose from small, single-purpose pieces.
- **Structural typing**: compatibility is decided by shape, not name. Extra properties are fine.
- **Except** for object literals assigned or passed directly, where the excess property check
  catches typos.
- An interface describing an API response is a claim, not a verification.

The line to remember: **TypeScript cares what an object has, not what you called it.**

## 10. Solutions

Attempt section 8 first.

**1.** Two types are compatible if their members match; the declared names and any declared
inheritance are irrelevant.

**2.** Because it must describe JavaScript, where an object is a bag of properties with no
declared lineage. A nominal system would reject perfectly valid JavaScript patterns — object
literals, duck-typed arguments, objects assembled at runtime.

**3.** The excess property check. A literal written directly at the site has no other purpose,
so an unknown key is almost certainly a typo or the wrong target type. A variable may
legitimately be richer than what a consumer needs, and the consumer only reads declared
properties, so nothing can break.

**4.** No. It is checked at compile time and then erased. A reference typed without the
`readonly` can mutate the same object freely, and it is shallow, so a nested object's contents
are unprotected. `Object.freeze` enforces at runtime.

**5.** `name?: string` makes the key optional — `{}` is valid. `name: string | undefined`
requires the key to be present — `{}` is an error, `{ name: undefined }` is fine.

**6.** Because an interface produces no JavaScript. `instanceof` is a runtime operator needing
a real constructor, and the interface no longer exists when the code runs.

**7.** Yes, it compiles. `B` has everything `A` requires, plus more. Narrow fits wide — Module
02's assignability rule. The extra `y` is harmless because anything using `a` can only touch
`x`.

**8.** No. `Object literal may only specify known properties, and 'y' does not exist in type
'A'` (TS2353). Structurally identical to Q7, but this is a literal assigned directly, so the
excess property check applies. The contrast between Q7 and Q8 is the whole point.

**9.** `xyz`. The `as` assertion produced a reference whose type says nothing about `readonly`,
and `readonly` does not exist at runtime to stop the write. Both objects are the same object.

**10.** `{ retries: number; host: string }` — not the literal types `3` and `'localhost'`.
Object literal properties are mutable, so they widen.

**11.** `price` is missing (TS2741).

```ts
const item: Product = { name: 'Laptop', price: 74999 };
```

Or make it optional in the interface if a price genuinely may be absent.

**12.** `item.discountPercent` is possibly `undefined` (TS18048).

```ts
function finalPrice(item: Product, base: number): number {
  const discount = item.discountPercent ?? 0;
  return base * (1 - discount / 100);
}
```

**13.** `emali` is a typo, caught by the excess property check — and because it is close to a
real property, TypeScript suggests the fix (TS2561).

```ts
const user: User = { name: 'Joydeep', email: 'typo@example.com' };
```

**14.**

```ts
interface BlogPost {
  readonly id: string;
  title: string;
  subtitle?: string;
  publishedAt: string;
}

function summarise(post: BlogPost): string {
  if (post.subtitle === undefined) {
    return post.title;
  }
  return `${post.title} — ${post.subtitle}`;
}
```

The explicit `undefined` check is what makes the optional property safe to read. `post.subtitle
? ... : ...` would also work but would treat an empty string as absent — the Module 02
truthiness trap.

**15.**

```ts
interface Product {
  name: string;
  price: number;
}

interface ApiMeta {
  ok: boolean;
  requestId: string;
}

interface ProductListResponse extends ApiMeta {
  data: Product[];
}
```

`ApiMeta` is now reusable for every endpoint, which is the point of composing rather than
writing one flat interface.

**16.**

```ts
interface CartItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

interface Customer {
  name: string;
  email?: string;
}

interface Cart {
  items: CartItem[];
  customer: Customer;
}

function cartTotal(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}
```

No annotation was needed on `sum` or `item`: `items` is `CartItem[]`, so contextual typing
supplies both.

**17.**

```ts
interface Celsius { degrees: number }
interface Fahrenheit { degrees: number }

function report(temp: Celsius): void {
  console.log(temp.degrees);
}

const f: Fahrenheit = { degrees: 98.6 };

// Accepted: TypeScript compares members, not names. Fahrenheit has a `degrees: number`,
// which is everything Celsius requires, so the two types are interchangeable.
report(f);
```

This example is also a fair criticism of structural typing — the two types mean different
things and TypeScript cannot tell. The usual fix is *branding*: adding a unique marker property
so the shapes genuinely differ. That is beyond this module, but worth knowing the term.

## 11. Official References

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Everyday Types — Object Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#object-types)
- [Optional Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)
- [`readonly` Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties)
- [Extending Interfaces](https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types)
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
- [Excess Property Checks](https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks)
