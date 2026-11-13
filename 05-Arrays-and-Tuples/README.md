# 05 — Arrays and Tuples

## 1. Overview

Lists are everywhere: products from an API, rows from MongoDB, items in React state. Module 02
introduced `T[]` in passing. This module covers it properly — and then covers the thing most
tutorials skip, **tuples**.

A tuple is a fixed-length array where each position has its own meaning. You have already used
one without knowing it: React's `useState` returns `[value, setValue]`, and the reason you can
destructure it into a value and a function is that its type is a tuple, not an array.

The other idea worth your attention is how **types flow through array methods**. Once you see
that `map` derives its result type from the callback's return, you stop writing annotations you
do not need.

## 2. Learning Objectives

After this module you should be able to:

- Declare typed arrays with `T[]` and `Array<T>`, and say which to prefer
- Type an array holding more than one type, with the parentheses in the right place
- Type arrays of objects, and nested arrays
- Explain what each common array method does to the element type
- Annotate `reduce` when it builds a different shape
- Use `readonly T[]`, and explain why it does not prevent mutation at runtime
- Use `as const` and say what it produces
- Declare tuples, and explain how they differ from arrays
- Label tuple elements, and say what labels do and do not affect
- Use optional and rest tuple elements, including a rest element that is not last
- Explain why indexing a tuple is safe while indexing an array may not be
- Read and fix the eight most common array and tuple errors

## 3. Prerequisites

| You need | From |
|---|---|
| `T[]`, `noUncheckedIndexedAccess`, empty-array inference | [Module 02](../02-Basic-Types/) §4.2, §4.8 |
| Literal types and widening | [Module 02](../02-Basic-Types/) §4.9 |
| Interfaces and object types | [Module 03](../03-Objects-and-Interfaces/) |
| `readonly` properties and erasure | [Module 03](../03-Objects-and-Interfaces/) §4.4 |
| Contextual typing in callbacks | [Module 04](../04-Functions/) §4.8 |
| JavaScript array methods, destructuring, spread | Your existing JavaScript |

Deferred on purpose: unions get their full treatment in Module 06, so `(string | number)[]`
here is used without dwelling on it. `Record` appears in a couple of examples and is explained
properly in Module 10. Generic array helpers are Module 09.

## 4. Concepts

### 4.1 Typed arrays

Two spellings, identical meaning:

```ts
const scores: number[] = [90, 75, 88];
const subjects: Array<string> = ['Math', 'Physics'];
```

**Prefer `T[]`.** It is shorter and far more common. `Array<T>` is generic syntax (Module 09)
and is mainly useful when the element type is itself complex.

**An array of more than one type needs a union — and the parentheses matter:**

```ts
const mixed: (string | number)[] = [1, 'two', 3];  // array of either
const other: string | number[] = [1, 2, 3];        // a string, OR an array of numbers
```

Those two mean completely different things. `(string | number)[]` is almost always what you
want.

**Arrays nest:**

```ts
const grid: number[][] = [[1, 2], [3, 4]];
```

Read `number[][]` right to left: an array of (`number[]`).

**Empty arrays need an annotation**, for the reasons in Module 02 §4.8:

```ts
const tags: string[] = [];
```

See [`examples/typed-arrays.ts`](./examples/typed-arrays.ts).

### 4.2 Arrays of objects

An interface plus `[]` is how most real data gets typed:

```ts
interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { id: 'P1', name: 'Laptop', price: 74999, inStock: true },
  { id: 'P2', name: 'Mouse', price: 4999, inStock: false },
];
```

Every element is checked against `Product` — a missing or misspelled property is an error, and
the excess property check from Module 03 §4.9 applies to each literal in the array.

The payoff is that **callbacks need no annotations**:

```ts
const available = products.filter((product) => product.inStock);
const names = products.map((product) => product.name);
```

`product` is a `Product` because `products` is `Product[]`. Module 04's contextual typing.

**Index access is still checked.** Under this repository's `noUncheckedIndexedAccess`:

```ts
const firstItem = products[0];     // Product | undefined
if (firstItem !== undefined) {
  console.log(firstItem.name);     // safe
}
```

See [`examples/arrays-of-objects.ts`](./examples/arrays-of-objects.ts).

### 4.3 Array methods and how types flow

This is the section that saves you the most typing. Each method's return type is derived from
the callback.

| Method | Element type in | Returns |
|---|---|---|
| `map` | `T` | `U[]` — from what the callback returns |
| `filter` | `T` | `T[]` — unchanged |
| `reduce` | `T` | the accumulator's type |
| `find` | `T` | **`T \| undefined`** |
| `findIndex` | `T` | `number` (`-1` if absent) |
| `some` / `every` | `T` | `boolean` |
| `flatMap` | `T` | `U[]`, flattened one level |
| `sort` | `T` | `T[]` — **and mutates in place** |
| `toSorted` | `T` | `T[]` — a new array, original untouched |
| `includes` | `T` | `boolean` |

Three of these deserve more than a table row.

**`map` changes the element type:**

```ts
const percentages: string[] = scores.map((score) => `${score}%`);
```

`number[]` became `string[]` because the callback returns a string. You did not have to say so.

**`find` returns `T | undefined`**, and TypeScript makes you deal with it:

```ts
const firstHigh = scores.find((score) => score > 85);
if (firstHigh !== undefined) {
  console.log(firstHigh.toFixed(0));
}
```

This is a good thing. In JavaScript the same code silently produces `undefined.toFixed` at
runtime.

**`reduce` needs help when it builds a different shape.** When the accumulator matches the
element type, inference handles it:

```ts
const total = scores.reduce((sum, score) => sum + score, 0); // number
```

When it does not, supply the type — either as a type argument or by annotating the initial
value:

```ts
const passMap = scores.reduce<Record<string, boolean>>((accumulator, score) => {
  accumulator[String(score)] = score >= 80;
  return accumulator;
}, {});
```

Without that, TypeScript infers the accumulator from `{}` and rejects every property you add.

**`sort` mutates.** It sorts the array in place and returns the same reference. If you do not
want that, copy first — `[...items].sort(...)` — or use `toSorted` (ES2023, Node 20+), which
returns a new array. Mutating shared state is a real bug source, especially in React where
mutating state in place will not trigger a re-render.

Also remember `sort`'s JavaScript default converts elements to strings, so `[10, 9].sort()`
gives `[10, 9]`. Always pass a comparator for numbers: `.sort((a, b) => a - b)`.

See [`examples/array-methods.ts`](./examples/array-methods.ts) and
[`examples/practical-array-tasks.ts`](./examples/practical-array-tasks.ts).

### 4.4 Readonly arrays

`readonly T[]` describes an array you may read but not modify:

```ts
const subjects: readonly string[] = ['Math', 'Physics'];

subjects.push('Chemistry'); // Error TS2339: Property 'push' does not exist
subjects[0] = 'Biology';    // Error TS2542: Index signature is readonly
```

`ReadonlyArray<string>` is the same thing.

**The mutating methods are genuinely absent from the type** — `push`, `pop`, `splice`, `sort`,
`reverse`. Methods that return a *new* array still work:

```ts
subjects.map((s) => s.toUpperCase()); // fine
```

**And as with Module 03's `readonly` properties, this is compile-time only:**

```ts
const mutableView = subjects as string[];
mutableView.push('Chemistry');
console.log(subjects.length); // 3 — it really changed
```

`readonly` is erased. `Object.freeze` is the runtime mechanism.

**Assignability runs one way.** A `string[]` is assignable to a `readonly string[]` — giving up
the right to mutate is safe. The reverse is rejected:

```ts
const mutable: string[] = ['a'];
const frozen: readonly string[] = mutable; // fine
const back: string[] = frozen;             // Error
```

This makes `readonly T[]` an excellent **parameter** type: it documents that your function will
not modify the caller's array, and callers can pass ordinary arrays without ceremony.

**`as const`** turns an array literal into a `readonly` tuple of literal types:

```ts
const methods = ['GET', 'POST'] as const;
// readonly ['GET', 'POST'] — so methods[0] is the literal 'GET', not string
```

Without `as const` you would get `string[]`. This is the standard way to declare a fixed set of
allowed values, and it pairs with unions in Module 06.

See [`examples/readonly-arrays.ts`](./examples/readonly-arrays.ts).

### 4.5 Tuples

A **tuple** is a fixed-length array where each position has its own type:

```ts
const coordinate: [number, number] = [12.97, 77.59];
const httpStatus: [number, string] = [404, 'Not Found'];
```

Length and order are both enforced:

```ts
const bad: [number, number] = [1, 2, 3];    // too many elements
const alsoBad: [number, string] = ['a', 1]; // positions swapped
```

**Array vs tuple** — the distinction is *position significance*:

| | `number[]` | `[number, number]` |
|---|---|---|
| Length | Any | Exactly 2 |
| Position meaning | None — all elements alike | Each position is distinct |
| `push` allowed | Yes | Yes (a known loophole) |
| Index access type | `T \| undefined` under `noUncheckedIndexedAccess` | `T` — length is known |

That last row is a genuine practical benefit: `coordinate[0]` is simply `number` and needs no
check, because TypeScript knows the element exists.

**Destructuring is the normal way to read one**, and each name gets the right type:

```ts
const person: [string, number] = ['Joydeep', 20];
const [personName, personAge] = person; // string, number
```

**Labels** document each position:

```ts
type Resolution = [width: number, height: number];
```

Labels are for readers and editor hints only. The type is still `[number, number]`, and you
access by index, not by name.

**At runtime a tuple is an ordinary array.** It is a compile-time fiction — `Array.isArray(coordinate)`
is `true`, and the emitted JavaScript is just `[12.97, 77.59]`. Module 01's erasure again.

**Where you have already met tuples:** `useState` returns `[T, (value: T) => void]`. That is
why `const [count, setCount] = useState(0)` gives you a number and a function rather than two
values of the same type. `Object.entries` returns `[string, T][]`.

**The known loophole:** `push` is allowed on a tuple, so `coordinate.push(3)` compiles despite
breaking the fixed length. Use `readonly [number, number]` if that matters.

See [`examples/tuples.ts`](./examples/tuples.ts).

### 4.6 Optional tuple elements

`?` makes a trailing element optional:

```ts
type Point = [number, number, number?];

const flat: Point = [1, 2];
const spatial: Point = [1, 2, 3];
```

The optional element's type becomes `number | undefined`, so it needs a check:

```ts
const [x, y, z] = point;
return z === undefined ? `${x}, ${y}` : `${x}, ${y}, ${z}`;
```

**Optional elements must be trailing**, for the same positional reason as optional parameters in
Module 04:

```ts
type BadTuple = [number, number?, number];
// Error TS1257: A required element cannot follow an optional element.
```

A tuple with an optional element has a **union of lengths** — `Point['length']` is `2 | 3`.

### 4.7 Rest elements in tuples

A rest element absorbs any number of elements:

```ts
type Route = [method: string, path: string, ...middleware: string[]];

const simple: Route = ['GET', '/users'];
const guarded: Route = ['POST', '/login', 'rateLimit', 'validateBody'];
```

This gives you "two fixed things, then any number of extras" — a shape that an array type
cannot express and that occurs constantly in routing and event-handler APIs.

Destructuring works as you would expect:

```ts
const [method, path, ...middleware] = route; // string, string, string[]
```

**A rest element does not have to be last.** This is legal:

```ts
type Totals = [...amounts: number[], label: string];
const quarterly: Totals = [10, 20, 30, 'Q4'];
```

TypeScript matches the fixed trailing element and gives the rest to `amounts`. Only one rest
element is allowed per tuple.

Rest tuple elements are also what make variadic function signatures work — a function's
parameter list is itself a tuple type under the hood. That connection matters in Module 09.

See [`examples/optional-and-rest-tuple-elements.ts`](./examples/optional-and-rest-tuple-elements.ts).

## 5. Practical Examples

All files are in [`examples/`](./examples/), each with a header stating purpose, whether it
compiles, and expected output. Each ends with `export {};`.

| File | Purpose | Main concept | Compiles? |
|---|---|---|---|
| [`typed-arrays.ts`](./examples/typed-arrays.ts) | Declaring arrays | `T[]`, unions, nesting | Yes |
| [`arrays-of-objects.ts`](./examples/arrays-of-objects.ts) | Lists of records | Interface + `[]` | Yes |
| [`array-methods.ts`](./examples/array-methods.ts) | How types flow through methods | `map`, `filter`, `reduce`, `find` | Yes |
| [`readonly-arrays.ts`](./examples/readonly-arrays.ts) | Arrays you may not modify | `readonly T[]`, `as const` | Yes |
| [`tuples.ts`](./examples/tuples.ts) | Fixed-length, position-typed | Tuples, labels, destructuring | Yes |
| [`optional-and-rest-tuple-elements.ts`](./examples/optional-and-rest-tuple-elements.ts) | Varying tuple length | `?` and `...` in tuples | Yes |
| [`practical-array-tasks.ts`](./examples/practical-array-tasks.ts) | The module applied | Grouping, sorting, tuple pairs | Yes |
| [`array-and-tuple-errors.intentional-error.ts`](./examples/array-and-tuple-errors.intentional-error.ts) | Eight errors in one file | Reading `tsc` messages | **No — by design** |

**Expected output**

```
typed-arrays.ts
  Scores: 90, 75, 88
  Subjects: 3
  Mixed: 1, two, 3
  Nested: 4 rows
  Empty arrays need an annotation: 0

arrays-of-objects.ts
  3 product(s) loaded
  In stock: Laptop, Keyboard
  Cheapest in stock: Keyboard
  Names only: Laptop, Mouse, Keyboard
  Grouped first item: Laptop

array-methods.ts
  map to string[]: 90%, 75%, 88%
  filter keeps number[]: 90, 88
  reduce to a number: 253
  reduce to a different type: {"75":false,"88":true,"90":true}
  find returns number | undefined: 90
  some/every return boolean: true false
  sort mutates, toSorted does not: 75,88,90 and 90,75,88
  flatMap flattens one level: 1,2,3,4

readonly-arrays.ts
  Allowed subjects: Math, Physics
  Reading is fine: 2
  Non-mutating methods still work: MATH, PHYSICS
  readonly is erased, so this mutation succeeded: 3
  as const gives a readonly tuple of literals: GET

tuples.ts
  Coordinate: 12.97, 77.59
  Status: 404 Not Found
  Destructured: Joydeep is 20
  Named tuple elements read better: 1920x1080
  Tuples survive as plain arrays at runtime: true

optional-and-rest-tuple-elements.ts
  Point 2D: 1, 2, no z
  Point 3D: 1, 2, 3
  Route: GET /users
  Route with middleware: POST /login (2 middleware)
  Rest at the start: total 60 for Q4
  Length range: 2 | 3

practical-array-tasks.ts
  Total revenue: 112996
  Electronics: 2 item(s)
  Stationery: 1 item(s)
  Top seller: Laptop
  Sorted by price: Notebook, Keyboard, Laptop
  Name/price pairs: Laptop=74999 | Keyboard=29999 | Notebook=7998
```

One output is worth a note: in `array-methods.ts` the `reduce` result prints its keys as
`75, 88, 90` rather than insertion order. That is a **JavaScript** rule — integer-like string
keys are ordered numerically — not anything to do with types.

**Type-checking behaviour**

The first seven pass `npm run typecheck` cleanly. The eighth is excluded from the build:

```bash
npx tsc --noEmit --strict --noUncheckedIndexedAccess 05-Arrays-and-Tuples/examples/array-and-tuple-errors.intentional-error.ts
```

**Note the extra flag.** `noUncheckedIndexedAccess` is **not** part of `strict` — it must be
enabled separately, as this repository's `tsconfig.json` does. Error 8 in that file only appears
with it on. That is a useful thing to know about `strict` generally: it is a bundle of specific
flags, not "every check TypeScript has".

**Suggested order:** `typed-arrays` → `arrays-of-objects` → `array-methods` → `readonly-arrays`
→ `tuples` → `optional-and-rest-tuple-elements` → `practical-array-tasks` →
`array-and-tuple-errors`.

## 6. Common Mistakes

### Putting the union in the wrong place

```ts
const mixed: string | number[] = [];   // a string OR a number array
const mixed: (string | number)[] = []; // an array of either — usually what you want
```

### Forgetting that `find` can return `undefined`

```ts
const found = products.find((p) => p.id === 'P9');
console.log(found.name);        // Error: possibly undefined
console.log(found?.name);       // right
```

### Letting `sort` mutate shared state

```ts
const sorted = products.sort((a, b) => a.price - b.price); // mutates products
const sorted = [...products].sort((a, b) => a.price - b.price); // right
```

In React, mutating state in place will not trigger a re-render — a bug that looks like the UI
simply ignoring you.

### Forgetting `sort`'s comparator

```ts
[10, 9, 100].sort();              // [10, 100, 9] — string comparison
[10, 9, 100].sort((a, b) => a - b); // [9, 10, 100]
```

A JavaScript trap, not a TypeScript one, but it bites constantly.

### Not annotating `reduce` when the shape changes

```ts
// Wrong — accumulator inferred from {}
const grouped = items.reduce((acc, item) => { acc[item.key] = item; return acc; }, {});
```

```ts
// Right
const grouped = items.reduce<Record<string, Item>>((acc, item) => {
  acc[item.key] = item;
  return acc;
}, {});
```

### Expecting `readonly` to work at runtime

```ts
const view = subjects as string[];
view.push('x'); // no error, and it really changes
```

### Using an array where a tuple is required

```ts
const loose: number[] = [1, 2];
const strict: [number, number] = loose; // Error — length is not guaranteed
```

A `number[]` *may* have two elements; a tuple *must*. The reverse direction is fine.

### Putting a required tuple element after an optional one

```ts
type Bad = [number, number?, number];  // TS1257
type Good = [number, number, number?]; // right
```

### Assuming array indexing is safe

```ts
const first: number = scores[0];       // Error under noUncheckedIndexedAccess
const first = scores[0];               // number | undefined — then check it
```

### The eight compiler errors in `array-and-tuple-errors.intentional-error.ts`

| # | Code | Message | Cause | Fix |
|---|---|---|---|---|
| 1 | TS2322 | Type 'string' is not assignable to type 'number' | Wrong element type in a literal | Use a number, or widen to `(string \| number)[]` |
| 2 | TS2345 | Argument of type 'number' is not assignable to parameter of type 'string' | Pushed the wrong type | Push a string |
| 3 | TS2339 | Property 'push' does not exist on type 'readonly string[]' | Mutating a readonly array | Build a new array, or drop `readonly` |
| 4 | TS2322 | Source has 3 element(s) but target allows only 2 | Tuple too long | Match the declared length |
| 5 | TS2322 ×2 | Type 'string' is not assignable to type 'number' (and the reverse) | Tuple positions swapped | Reorder — note it reports **both** positions |
| 6 | TS1257 | A required element cannot follow an optional element | Bad tuple element order | Put optional elements last |
| 7 | TS2322 | Target requires 2 element(s) but source may have fewer | Array assigned to a tuple | Use a tuple literal, or `as const` |
| 8 | TS2322 | Type 'number \| undefined' is not assignable to type 'number' | Unchecked index access | Check for `undefined` first |

Error 5 is instructive: swapping two positions produces **two** errors, one per position, which
is why a small tuple mistake can look like a wall of output.

## 7. Interview Questions

**What is the difference between `T[]` and `Array<T>`?**
Nothing — they are identical. `T[]` is shorter and conventional; `Array<T>` is generic syntax,
occasionally clearer when the element type is complex.

**How do you type an array that holds strings and numbers?**
`(string | number)[]`. The parentheses are essential: `string | number[]` means "a string, or an
array of numbers".

**What is the difference between an array and a tuple?**
An array has any length and all elements share a type. A tuple has a fixed length and each
position has its own type and meaning. Tuples are position-significant; arrays are not.

**Do tuples exist at runtime?**
No. A tuple is a compile-time constraint on an ordinary JavaScript array. `Array.isArray` on a
tuple returns `true`, and the emitted JavaScript is a plain array literal.

**Where have you used a tuple without realising?**
React's `useState`, which returns `[T, (value: T) => void]`. That tuple type is why
destructuring gives you a value and a setter rather than two values of one type.
`Object.entries` returns `[string, T][]`.

**Why is `tuple[0]` safe when `array[0]` may be `undefined`?**
Because TypeScript knows a tuple's length, so element 0 is guaranteed to exist. For an array it
cannot know, so under `noUncheckedIndexedAccess` the index result includes `undefined`.

**Is `noUncheckedIndexedAccess` part of `strict`?**
No. `strict` is a bundle of specific flags and this is not one of them; it must be enabled
separately. Worth knowing because `strict: true` does not mean "every check is on".

**What does `readonly T[]` do? Does it make the array immutable?**
It removes the mutating methods from the type, so `push`, `splice` and `sort` are compile
errors. It does not make the array immutable: it is erased at compile time, so a reference typed
`T[]` can still mutate the same array. `Object.freeze` is the runtime mechanism.

**Why is `readonly T[]` a good parameter type?**
It documents that the function will not modify the caller's array, and a plain `T[]` is
assignable to it, so callers need do nothing. The reverse assignment is rejected, which is
exactly the guarantee you want.

**What does `as const` do to an array literal?**
Makes it a `readonly` tuple of literal types. `['GET', 'POST'] as const` becomes
`readonly ['GET', 'POST']` rather than `string[]`, so each element keeps its literal type.

**What does `map` return, and do you need to annotate it?**
An array whose element type is whatever the callback returns, derived automatically. You do not
need to annotate it, or the callback parameter.

**Why does `find` return `T | undefined`?**
Because it may find nothing. Forcing you to handle that is the point — the same JavaScript code
would silently produce `undefined` and crash on the next property access.

**When do you need to annotate `reduce`?**
When the accumulator's type differs from the element type. Supply a type argument —
`reduce<Record<string, boolean>>(...)` — or annotate the initial value. Otherwise TypeScript
infers the accumulator from `{}` and rejects every assignment.

**What is wrong with `items.sort(...)`?**
`sort` mutates in place and returns the same reference, so it modifies the caller's array. Copy
first with `[...items].sort(...)`, or use `toSorted`. In React, mutating state in place does not
trigger a re-render.

**Can a tuple's rest element appear anywhere?**
Yes — `[...number[], string]` is valid, with the fixed element trailing. Only one rest element
is allowed per tuple.

**Can you `push` onto a tuple?**
Yes, which is a known loophole — it compiles despite breaking the declared length. Use
`readonly [...]` to close it.

## 8. Practice Questions

Attempt everything before reading section 10.

### Conceptual

1. Give two differences between an array and a tuple.
2. Why is indexing a tuple safe when indexing an array may not be?
3. Does `readonly T[]` prevent mutation at runtime? Explain.
4. Why is `readonly T[]` a better parameter type than `T[]`?
5. Why does `find` return `T | undefined` while `filter` returns `T[]`?
6. What does `as const` do to `['GET', 'POST']`?

### Predict the output

**Q7**

```ts
console.log([10, 9, 100].sort());
```

**Q8** — what are the types of `a` and `b`?

```ts
const nums: number[] = [1, 2, 3];
const a = nums.map((n) => `#${n}`);
const b = nums.find((n) => n > 10);
```

**Q9** — does this compile?

```ts
const loose: number[] = [1, 2];
const strict: [number, number] = loose;
```

**Q10** — what prints?

```ts
const subjects: readonly string[] = ['Math'];
const view = subjects as string[];
view.push('Physics');
console.log(subjects.length);
```

### Fix the error

**Q11**

```ts
const mixed: string | number[] = ['a', 1];
```

**Q12**

```ts
type Point = [number, number?, number];
```

**Q13**

```ts
const products = [{ id: 'P1', name: 'Laptop' }];
const found = products.find((p) => p.id === 'P9');
console.log(found.name);
```

**Q14**

```ts
const items = [{ key: 'a', value: 1 }];
const grouped = items.reduce((acc, item) => {
  acc[item.key] = item.value;
  return acc;
}, {});
```

### Coding exercises

**Q15** — Given `OrderLine[]` with `product`, `unitPrice`, `quantity`, write `lineTotals`
returning an array of `[product, total]` tuples.

**Q16** — Write `summarise(scores: readonly number[])` returning a tuple of
`[lowest, highest, average]`. Use a `readonly` parameter and explain why in a comment.

**Q17** — Write `firstMatch(items, predicate)` over a `string[]` returning the matching value
or `null`. Do not use `find`.

**Q18** — Declare a type for an Express-style route: an HTTP method restricted to `'GET'`,
`'POST'`, or `'DELETE'`, a path string, then any number of middleware names. Create one valid
value of it with no middleware and one with two.

## 9. Summary

- `T[]` and `Array<T>` are identical; prefer `T[]`.
- `(string | number)[]` is an array of either; `string | number[]` is something else entirely.
- Interface + `[]` types most real data, and makes every callback annotation-free.
- `map` derives its element type from the callback; `filter` keeps it; `find` adds `| undefined`.
- Annotate `reduce` when the accumulator differs from the element type.
- `sort` mutates — copy first, or use `toSorted`. Always pass a numeric comparator.
- `readonly T[]` removes mutating methods at compile time only; `T[]` is assignable to it, not
  the reverse. Ideal as a parameter type.
- `as const` makes an array literal a readonly tuple of literal types.
- A tuple has fixed length and per-position types; at runtime it is a plain array.
- Indexing a tuple is safe; indexing an array is `T | undefined` under
  `noUncheckedIndexedAccess`, which is **not** part of `strict`.
- Optional tuple elements must be trailing; rest elements may be positioned anywhere, one per
  tuple.
- `useState` returns a tuple — that is why destructuring it works.

The line to remember: **arrays are about *how many*; tuples are about *which position*.**

## 10. Solutions

Attempt section 8 first.

**1.** Any two of: an array has arbitrary length, a tuple has a fixed length; array elements all
share one type, each tuple position has its own; indexing a tuple at a known position is safe,
indexing an array may be `undefined`.

**2.** Because the tuple's length is part of its type, so TypeScript knows the element exists.
An array's length is unknown at compile time, so under `noUncheckedIndexedAccess` the result
includes `undefined`.

**3.** No. It removes the mutating methods from that *type*, which is a compile-time check, and
then it is erased. A reference typed `T[]` pointing at the same array can still mutate it.
`Object.freeze` enforces at runtime.

**4.** It documents that the function will not modify the caller's array, and it costs callers
nothing because `T[]` is assignable to `readonly T[]`. The reverse is rejected, which is the
guarantee being made.

**5.** `find` returns a single element and may find none, so `undefined` is a genuine possible
result. `filter` returns a collection, and "none matched" is expressed as an empty array — no
`undefined` needed.

**6.** It becomes `readonly ['GET', 'POST']`: a readonly tuple whose elements keep their literal
types, instead of `string[]`.

**7.** `[ 10, 100, 9 ]`. `sort` with no comparator converts elements to strings, and `'100' <
'9'`. A JavaScript trap — fix with `.sort((a, b) => a - b)`.

**8.** `a` is `string[]` — `map` takes its element type from the callback's return. `b` is
`number | undefined` — `find` may find nothing.

**9.** No. `Target requires 2 element(s) but source may have fewer` (TS2322). A `number[]`
*might* have two elements; the tuple *must*. Assignment in the other direction is fine.

**10.** `2`. The `as` assertion produced a reference whose type permits `push`, and `readonly`
does not exist at runtime to stop it. Both names refer to the same array.

**11.** The union is in the wrong place — this says "a string, or an array of numbers".

```ts
const mixed: (string | number)[] = ['a', 1];
```

**12.** A required element follows an optional one (TS1257).

```ts
type Point = [number, number, number?];
```

**13.** `find` may return `undefined` (TS18048).

```ts
const found = products.find((p) => p.id === 'P9');
console.log(found?.name);
```

Or check explicitly with `if (found !== undefined)`.

**14.** The accumulator is inferred from `{}`, so assigning to `acc[item.key]` is rejected.

```ts
const grouped = items.reduce<Record<string, number>>((acc, item) => {
  acc[item.key] = item.value;
  return acc;
}, {});
```

**15.**

```ts
interface OrderLine {
  product: string;
  unitPrice: number;
  quantity: number;
}

function lineTotals(lines: OrderLine[]): [string, number][] {
  return lines.map((line) => [line.product, line.unitPrice * line.quantity]);
}
```

The return annotation is what tells TypeScript the inner arrays are tuples — without it, `map`
would infer `(string | number)[][]`, which is both less precise and awkward to destructure.
That is a good illustration of annotations guiding inference rather than merely restating it.

**16.**

```ts
// `readonly` because this function only reads: it promises not to modify the caller's
// array, and a plain number[] is still accepted.
function summarise(scores: readonly number[]): [number, number, number] {
  const lowest = Math.min(...scores);
  const highest = Math.max(...scores);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return [lowest, highest, average];
}

console.log(summarise([90, 75, 88])); // [75, 90, 84.33...]
```

Note what an empty array produces: `[Infinity, -Infinity, NaN]`, because `Math.min()` with no
arguments is `Infinity`, `Math.max()` is `-Infinity`, and dividing by a length of `0` is `NaN`.
The signature claims it always returns three numbers, and technically it does — they are just
useless. A more honest version returns `[number, number, number] | null` and handles the empty
case, the same point as Module 04's `findFirst`.

**17.**

```ts
function firstMatch(items: string[], predicate: (item: string) => boolean): string | null {
  for (const item of items) {
    if (predicate(item)) {
      return item;
    }
  }
  return null;
}
```

A `for...of` loop is the straightforward answer. Note that `items[i]` in an index-based loop
would be `string | undefined` under `noUncheckedIndexedAccess`, so `for...of` avoids a check
you do not need.

**18.**

```ts
type Route = [method: 'GET' | 'POST' | 'DELETE', path: string, ...middleware: string[]];

const listUsers: Route = ['GET', '/users'];
const login: Route = ['POST', '/login', 'rateLimit', 'validateBody'];
```

The union of literal types restricts the method to three values with autocomplete and
typo-proofing, and the rest element allows any number of middleware. Labels make the positions
readable. Module 06 covers that union properly.

## 11. Official References

- [Everyday Types — Arrays](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays)
- [Object Types — Arrays](https://www.typescriptlang.org/docs/handbook/2/objects.html#the-array-type)
- [`ReadonlyArray`](https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types)
- [`readonly` Tuple Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-tuple-types)
- [Rest Elements in Tuples](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
- [`noUncheckedIndexedAccess`](https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess)
- [`const` Assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions)
