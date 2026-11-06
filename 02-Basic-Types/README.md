# 02 — Basic Types

## 1. Overview

Module 01 explained *how* TypeScript works. This module gives you the **vocabulary** to use it.

These are the types you will write in nearly every file for the rest of your career:
`string`, `number`, `boolean`, arrays, and the handful of special types that describe absence
and uncertainty — `any`, `unknown`, `void`, `never`, `null`, `undefined`.

Two ideas in here matter more than the rest:

- **`any` versus `unknown`.** One switches type checking off; the other keeps it on. Choosing
  the wrong one is the most common way people accidentally throw away the benefit of
  TypeScript.
- **Literal types and widening.** Why `const method = 'GET'` has the type `'GET'` and not
  `string`. This shows up in error messages constantly, and it is the groundwork for unions in
  Module 06.

## 2. Learning Objectives

After this module you should be able to:

- Use `string`, `number`, and `boolean`, and explain why there is only one number type
- Declare arrays with both `T[]` and `Array<T>`, and say which to prefer
- Explain what `any` does and why it is dangerous
- Explain how `unknown` differs from `any`, and when to reach for it
- Use `void` for functions that return nothing useful
- Explain `never` and name the two ways a function gets it
- Handle `null` and `undefined` under `strictNullChecks`
- Decide when to annotate and when to let inference work
- Use literal types, and predict widening with `const` versus `let`
- Explain assignability, including why `unknown` and `never` sit at the extremes
- Read and fix the six most common basic-type errors

## 3. Prerequisites

| You need | From |
|---|---|
| Annotations, inference, type erasure | [Module 01](../01-Fundamentals/) |
| "TypeScript checks your code, not your data" | [Module 01](../01-Fundamentals/) §4.13 |
| JavaScript arrays and array methods | Your existing JavaScript |
| JavaScript truthiness, `null` vs `undefined` | Your existing JavaScript |

One thing deliberately deferred: this module uses `string | null` in a couple of places
because you cannot discuss `null` honestly without it. The **union** syntax (`A | B`) and the
narrowing rules get their proper treatment in Module 06. Here, just read `string | null` as
"a string, or null".

## 4. Concepts

### 4.1 The three primitives

```ts
const fullName: string = 'Joydeep';
const price: number = 99.99;
const isAvailable: boolean = false;
```

Note the lowercase. `string` is the type; `String` is the JavaScript wrapper object and is
almost never what you want.

**There is only one number type.** No `int`, no `float`, no `double`. TypeScript's `number`
mirrors JavaScript's single numeric type, so `7` and `99.99` are both `number`. If you have
come from Java or C++, that absence is deliberate, not an oversight.

Knowing the type is what unlocks the right methods:

```ts
fullName.toUpperCase(); // fine
price.toFixed(2);       // fine
fullName.toFixed(2);    // Error: not a string method
```

**Interview relevance:** "Does TypeScript have an integer type?" No. There is `number`, and
separately `bigint` for arbitrarily large integers — a distinct type, not an int.

See [`examples/primitive-types.ts`](./examples/primitive-types.ts).

### 4.2 Arrays

Two spellings, the same meaning:

```ts
const scores: number[] = [90, 75, 88];
const subjects: Array<string> = ['Math', 'Physics', 'Chemistry'];
```

`T[]` is shorter and far more common; prefer it. `Array<T>` is generic syntax, which Module 09
explains.

The element type is enforced:

```ts
const ratings: number[] = [5, 4, 'three']; // Error on 'three'
```

**Array methods carry types through**, which is where inference earns its keep:

```ts
const total = scores.reduce((sum, score) => sum + score, 0); // number
const doubled = scores.map((score) => score * 2);            // number[]
```

You annotated nothing inside those callbacks. TypeScript knew `score` was a `number` because
`scores` is a `number[]`. This is **contextual typing**.

**One wrinkle you will meet in this repository.** By default, TypeScript assumes indexing an
array always succeeds:

```ts
const first = scores[0]; // default: number
```

That is a lie — index `0` of an empty array is `undefined`. This repository enables
`noUncheckedIndexedAccess`, which makes TypeScript tell the truth:

```ts
const first = scores[0]; // here: number | undefined

if (first !== undefined) {
  console.log(first.toFixed(0)); // safe
}
```

Most tutorials do not enable this, so their array examples look simpler than ours. Ours are
more honest. Module 06 covers the check properly; Module 14 covers the flag.

See [`examples/typed-arrays.ts`](./examples/typed-arrays.ts).

### 4.3 `any` — switching the checker off

`any` means "stop checking this value."

```ts
const risky: any = 42;

risky.toUpperCase();    // allowed
risky.whatever.deep;    // allowed
risky();                // allowed
```

Every one of those compiles. The first crashes at runtime with
`risky.toUpperCase is not a function`.

`any` is **contagious**. Anything you pull out of an `any` is also `any`, so one careless
annotation can quietly disable checking across a whole call chain.

When `any` is defensible:

- Genuinely migrating a large JavaScript codebase, as a temporary marker (Module 12)
- A third-party library with no types, as a short-term bridge

When it is not: because you got an error and wanted it to go away. That is the moment you
needed the checker most.

**Note:** `strict` mode does not ban `any` — it only bans *implicit* `any` (an unannotated
parameter). An explicit `any` you wrote yourself is always allowed. The linter rule
`@typescript-eslint/no-explicit-any` is what teams use to discourage it.

### 4.4 `unknown` — the safe alternative

`unknown` means "I genuinely do not know what this is yet."

You can hold it. You cannot use it until you have proved what it is.

```ts
const careful: unknown = 42;

careful.toUpperCase();  // Error: 'careful' is of type 'unknown'

if (typeof careful === 'number') {
  careful.toFixed(0);   // fine — the check proved it
}
```

| | `any` | `unknown` |
|---|---|---|
| Accepts any value | Yes | Yes |
| Use without checking | Yes | **No** |
| Keeps type checking | No | **Yes** |
| Spreads to other values | Yes | No |
| Right choice for external data | No | **Yes** |

**The rule:** when you do not know a type, reach for `unknown`. It forces exactly one extra
step — a check — and that check is what makes the code correct.

This is the practical answer to Module 01's warning that TypeScript cannot validate runtime
data. Type a `fetch` response as `unknown`, then narrow it. Module 13 builds on this.

**Interview relevance:** `any` versus `unknown` is one of the most common intermediate
questions. The crisp answer: *both accept anything, but `unknown` requires narrowing before
use, so it preserves type safety while `any` abandons it.*

See [`examples/any-vs-unknown.ts`](./examples/any-vs-unknown.ts).

### 4.5 `void`

`void` is the return type of a function that does not return anything useful.

```ts
function logSave(label: string): void {
  console.log(`Saved: ${label}`);
}
```

The function still returns `undefined` at runtime — every JavaScript function does. `void`
means "do not use this return value", and TypeScript enforces that:

```ts
const result: string = logSave('profile'); // Error: 'void' is not assignable to 'string'
```

`void` is inferred, so annotating it is optional. Many codebases write it anyway to make the
intent explicit.

**`void` versus `undefined`:** `undefined` is a value you can hold and compare. `void` is a
statement about a function's return, meaning "ignore this." They are not interchangeable.

### 4.6 `never`

`never` is the type of a value that cannot exist. A function returns `never` when it does not
return **at all**.

Two ways that happens:

```ts
// It always throws.
function fail(message: string): never {
  throw new Error(message);
}

// It never finishes.
function listenForever(): never {
  while (true) {
    // process events
  }
}
```

**`void` versus `never`** is the distinction people get wrong:

| | `void` | `never` |
|---|---|---|
| Finishes normally? | Yes | **No** |
| Returns a value? | No | No |
| Code after the call runs? | Yes | **No** |

Annotating `fail` as `void` would be a lie: `void` promises the function completes.

`never` looks academic now. It becomes genuinely useful in Module 06 for **exhaustiveness
checking** — making the compiler prove you handled every case of a union.

See [`examples/void-and-never.ts`](./examples/void-and-never.ts).

### 4.7 `null` and `undefined`

In JavaScript, `undefined` means "no value was supplied" and `null` means "deliberately
empty."

Without `strictNullChecks`, TypeScript lets you assign either to anything, which makes the
whole type system much weaker. With `strict: true` — this repository, and every sane project —
you must say when a value can be absent:

```ts
function showNickname(nickname: string | null): void {
  if (nickname === null) {
    console.log('Nickname: not set');
    return;
  }
  console.log(`Nickname: ${nickname}`); // narrowed to string
}
```

Remove the check and `nickname.length` is an error: `'nickname' is possibly 'null'`.

An **optional parameter** is automatically `| undefined`:

```ts
function showMiddleName(middleName?: string): void {
  console.log(`Middle name: ${middleName ?? 'none provided'}`);
}
```

`??` (nullish coalescing) supplies a fallback for `null` or `undefined` only — unlike `||`,
which also fires on `0` and `''`. That difference causes real bugs:

```ts
const count = 0;
console.log(count || 10); // 10  — wrong, 0 is a valid count
console.log(count ?? 10); // 0   — right
```

**Interview relevance:** `strictNullChecks` is frequently described as the single most valuable
compiler flag, because it turns "cannot read property of undefined" — the most common
JavaScript runtime error — into a compile-time error.

See [`examples/null-and-undefined.ts`](./examples/null-and-undefined.ts).

### 4.8 Annotations and inference, revisited

Module 01 introduced both. With the type vocabulary in hand, here is the practical guidance:

| Situation | Annotate? | Why |
|---|---|---|
| `const price = 99.99` | No | Inference gives `number` already |
| Function parameters | **Yes** | Nothing to infer from |
| Function return type | Optional | Catches a wrong return at the source, not the call site |
| `let total;` assigned later | Yes | Otherwise it is `any` |
| Empty array | Usually | See the subtlety below |
| Data from outside the program | **Yes** — as `unknown` | Then narrow it |

Empty arrays behave in a way that catches people out, and it is worth getting right because
tutorials routinely state it incorrectly.

A plain `const` or `let` holding an empty array gets an **evolving array type**. TypeScript
watches what you push and builds the element type up as it goes:

```ts
const items = [];     // evolving
items.push('hello');  // allowed — items is now string[]
```

So that compiles. But the evolution only happens for a simple variable declaration. Everywhere
else, an empty array literal is inferred as `never[]` — an array that can never hold anything:

```ts
function createTags() {
  return [];          // never[]
}
const tags = createTags();
tags.push('ts');      // Error: not assignable to parameter of type 'never'

const config = { items: [] };  // config.items is never[]
```

The evolving type also accumulates every type you push, which is rarely what you want:

```ts
const mixed = [];
mixed.push('x');
mixed.push(1);        // mixed is now (string | number)[]
```

**Practical rule:** annotate empty arrays. `const items: string[] = []` states your intent,
avoids `never[]` in the cases that produce it, and stops accidental accumulation.

### 4.9 Literal types

A literal type is a type whose only member is one exact value.

```ts
const method = 'GET';  // type is 'GET', not string
```

This is the **widening** rule from Module 01, stated properly:

- `const` can never be reassigned, so TypeScript infers the narrowest type — the literal.
- `let` can be reassigned, so the type widens to `string`.

```ts
const method = 'GET';   // 'GET'
let page = 'home';      // string
page = 'about';         // allowed
```

On their own, literal types look useless — a variable that can only hold the value it already
has. They become powerful **in a union**:

```ts
function setStatus(status: 'pending' | 'shipped' | 'delivered'): void {
  console.log(`Status: ${status}`);
}

setStatus('pending');   // fine
setStatus('cancelled'); // Error: not one of the three
```

That is a self-documenting, typo-proof set of allowed values, with autocomplete. It is how you
type a React component's `variant` prop or an HTTP method. Module 06 goes further.

Numbers and booleans have literal types too — `6`, `true`.

See [`examples/literal-types.ts`](./examples/literal-types.ts).

### 4.10 Type compatibility (assignability)

TypeScript allows an assignment when **every possible value of the source type would be valid
for the target type.**

```ts
const httpMethod: 'GET' = 'GET';
const asString: string = httpMethod;  // fine: every 'GET' is a string
const back: 'GET' = asString;         // Error: not every string is 'GET'
```

Narrow to wide is safe. Wide to narrow is not. This single rule explains most TS2322 errors you
will ever see.

Two types sit at the extremes:

- **`unknown` is the top type.** Everything is assignable *to* it; it is assignable to nothing
  (without narrowing).
- **`never` is the bottom type.** It is assignable *to* everything; nothing is assignable to
  it. This sounds strange until you see why: there is no value of type `never`, so there is no
  value that could violate the target type.

`any` sits outside this system entirely — assignable both directions, which is exactly why it
is unsafe.

See [`examples/type-compatibility.ts`](./examples/type-compatibility.ts).

### 4.11 A note on `bigint` and `symbol`

For completeness, since they are primitives: `bigint` is for integers beyond `number`'s safe
range (`9007199254740991n`), and `symbol` is for unique keys. Both are real types; neither
comes up in ordinary application code. You will not need them in this handbook.

## 5. Practical Examples

All files are in [`examples/`](./examples/) and open with a header stating purpose, whether
they compile, and expected output. As in Module 01, each ends with `export {};` to keep names
from colliding across files.

| File | Purpose | Main concept | Compiles? |
|---|---|---|---|
| [`primitive-types.ts`](./examples/primitive-types.ts) | The three you use constantly | `string`, `number`, `boolean` | Yes |
| [`typed-arrays.ts`](./examples/typed-arrays.ts) | Arrays of one element type | `T[]`, contextual typing | Yes |
| [`any-vs-unknown.ts`](./examples/any-vs-unknown.ts) | Checking off vs checking on | `any` vs `unknown` | Yes |
| [`void-and-never.ts`](./examples/void-and-never.ts) | Returns nothing vs never returns | `void`, `never` | Yes |
| [`null-and-undefined.ts`](./examples/null-and-undefined.ts) | Absent values under strict mode | `strictNullChecks`, `??` | Yes |
| [`literal-types.ts`](./examples/literal-types.ts) | An exact value as a type | Literal types, widening | Yes |
| [`type-compatibility.ts`](./examples/type-compatibility.ts) | Which assignments are allowed | Assignability, top/bottom types | Yes |
| [`basic-type-errors.intentional-error.ts`](./examples/basic-type-errors.intentional-error.ts) | Six errors in one file | Reading `tsc` messages | **No — by design** |

**Expected output**

```
primitive-types.ts
  JOYDEEP
  7
  99.99
  100
  false
  true

typed-arrays.ts
  [ 90, 75, 88 ]
  3
  253
  [ 180, 150, 176 ]
  First score: 90

any-vs-unknown.ts
  any let this through, and it crashed: risky.toUpperCase is not a function
  unknown forced a check first, so this is safe: 42

void-and-never.ts
  Saved: profile
  Caught: Invalid user id

null-and-undefined.ts
  Nickname: Joy
  Nickname: not set
  Middle name: none provided

literal-types.ts
  Status: pending
  Status: shipped
  Rolled: 6

type-compatibility.ts
  Narrow to wide is fine: GET
  Everything is assignable to unknown: 42
  never is assignable to everything: unreachable
```

**Type-checking behaviour**

The first seven pass `npm run typecheck` cleanly. The eighth is excluded from the build by a
`tsconfig.json` rule. See its errors on demand:

```bash
npx tsc --noEmit --strict 02-Basic-Types/examples/basic-type-errors.intentional-error.ts
```

Several files contain commented-out lines marked `// Error:`. Uncomment them one at a time and
read what the compiler says — that is the fastest way to learn the messages.

**Suggested order:** `primitive-types` → `typed-arrays` → `any-vs-unknown` → `void-and-never`
→ `null-and-undefined` → `literal-types` → `type-compatibility` → `basic-type-errors`.

## 6. Common Mistakes

### Reaching for `any` to silence an error

```ts
// Wrong
const data: any = await response.json();
console.log(data.user.name); // compiles, crashes if shape differs
```

```ts
// Right
const data: unknown = await response.json();
if (typeof data === 'object' && data !== null && 'user' in data) {
  // narrowed — Module 06 covers this properly
}
```

### Using `String`, `Number`, `Boolean` instead of lowercase

```ts
const name: String = 'Joydeep';  // the wrapper object — avoid
const name: string = 'Joydeep';  // the primitive type
```

The uppercase forms are JavaScript wrapper objects. They mostly work and then surprise you.

### Leaving an empty array unannotated

```ts
// Compiles, but the type accumulates whatever you push
const mixed = [];
mixed.push('x');
mixed.push(1);  // now (string | number)[]
```

```ts
// Right — intent stated, accumulation impossible
const tags: string[] = [];
```

And in any position other than a simple variable declaration, an empty array literal is
`never[]`, which cannot hold anything at all:

```ts
function createTags() {
  return [];     // never[]
}
createTags().push('ts'); // Error
```

### Using `void` where you mean `never`

```ts
function fail(msg: string): void {  // wrong: this never completes
  throw new Error(msg);
}
function fail(msg: string): never { // right
  throw new Error(msg);
}
```

### Using `||` for defaults when you mean `??`

```ts
const count = 0;
const shown = count || 10;  // 10 — bug, 0 is valid
const shown = count ?? 10;  // 0  — correct
```

`||` fires on every falsy value, including `0`, `''`, and `false`. `??` fires only on `null`
and `undefined`.

### Expecting a `let` to keep its literal type

```ts
let method = 'GET';
// type is string, not 'GET' — so this compiles even if you did not want it to
method = 'POST';
```

If you want the narrow type, use `const`.

### Assuming array indexing is safe

```ts
const first = scores[0];
first.toFixed(0);  // Error here: possibly undefined
```

Under `noUncheckedIndexedAccess`, check before using. Without the flag this compiles and
crashes on an empty array.

### The six compiler errors in `basic-type-errors.intentional-error.ts`

| # | Code | Message | Cause | Fix |
|---|---|---|---|---|
| 1 | TS2322 | Type 'string' is not assignable to type 'number' | Wrong primitive | `const quantity: number = 5` |
| 2 | TS2322 | Type 'string' is not assignable to type 'number' | Mixed array element | Make it a number, or widen the array type |
| 3 | TS18046 | 'payload' is of type 'unknown' | Used `unknown` without checking | Narrow with `typeof` first |
| 4 | TS18047 | 'text' is possibly 'null' | Used a nullable value directly | Check for `null`, or use `text?.length` |
| 5 | TS2322 | Type 'string' is not assignable to type '"GET"' | Wide assigned to narrow | Declare the source as `const`, or widen the target |
| 6 | TS2322 | Type 'void' is not assignable to type 'string' | Used a `void` return as a value | Return a value, or do not assign the call |

Errors 3 and 4 have their own codes rather than the generic TS2322, because `unknown` misuse
and possible-`null` are common enough that TypeScript gives them dedicated messages.

## 7. Interview Questions

**What are TypeScript's primitive types?**
`string`, `number`, `boolean`, `null`, `undefined`, plus `bigint` and `symbol`. Written
lowercase — the uppercase forms are JavaScript wrapper objects.

**Why is there no `int` type?**
Because JavaScript has a single numeric type. TypeScript describes JavaScript's runtime rather
than inventing types that would not survive compilation. `bigint` exists separately for
integers outside `number`'s safe range.

**What is the difference between `any` and `unknown`?**
Both accept any value. The difference is on use: `any` permits every operation and disables
checking; `unknown` permits none until you narrow it. `unknown` is the safe default for values
of uncertain type; `any` abandons type safety and spreads to anything derived from it.

**When is `any` acceptable?**
Rarely — as a temporary marker while migrating JavaScript, or as a short-term bridge for an
untyped library. Never as a way to silence an error you do not understand.

**Does `strict` mode ban `any`?**
No. It bans *implicit* `any`, such as an unannotated parameter. An explicit `any` is still
allowed; teams use the `no-explicit-any` lint rule to discourage it.

**What is the difference between `void` and `never`?**
`void` means the function completes but returns nothing worth using. `never` means it does not
complete at all — it throws or loops forever. Code after a `never`-returning call is
unreachable; code after a `void` call runs normally.

**What is the difference between `void` and `undefined`?**
`undefined` is a value you can hold, pass, and compare. `void` is a statement about a function's
return type meaning "ignore this". A `void` function does return `undefined` at runtime.

**What is `never` actually used for?**
Functions that always throw or never return, and — more importantly — exhaustiveness checking
over unions, where assigning a leftover case to `never` makes the compiler prove you handled
every variant. Module 06 covers that.

**What does `strictNullChecks` do?**
It stops `null` and `undefined` being assignable to every type. You must declare when a value
can be absent and check before using it. It converts the most common JavaScript runtime error —
reading a property of `undefined` — into a compile-time error.

**What is the difference between `null` and `undefined`?**
A JavaScript distinction TypeScript preserves: `undefined` is "no value supplied", `null` is
"deliberately empty". Optional parameters and missing properties produce `undefined`; `null` is
usually something you or an API set on purpose.

**What is a literal type?**
A type whose only member is one exact value, such as `'GET'` or `6`. Useful in a union to
describe a closed set of allowed values, giving autocomplete and typo-proofing.

**Why does `const` infer a literal type but `let` infer a wider one?**
A `const` can never be reassigned, so the narrowest correct type is the value itself. A `let`
can be reassigned, so TypeScript widens to the general type. This is called widening.

**What is type compatibility / assignability?**
TypeScript allows an assignment when every possible value of the source type would be valid for
the target. Narrow to wide is safe; wide to narrow is rejected. This is the rule behind most
TS2322 errors.

**What are the top and bottom types?**
`unknown` is the top type — everything is assignable to it. `never` is the bottom type — it is
assignable to everything, because no value of type `never` exists to violate anything. `any`
sits outside the hierarchy, assignable in both directions, which is why it is unsafe.

**How would you type a `fetch` response in Node or React?**
As `unknown`, then validate before use — with manual `typeof`/`in` checks or a runtime
validation library. An interface describing the response is a claim about data you have not
inspected; typing it directly as that interface is the mistake from Module 01 §4.13.

**What is `never[]` and why might you get it accidentally?**
An array type that can never hold a value. You get it from an empty array literal in any
position other than a simple variable declaration — a function's inferred return type, or an
object literal property. A plain `const items = []` is a special case: it gets an *evolving*
array type that TypeScript builds up from later `push` calls. Annotating empty arrays avoids
both the `never[]` and the accidental accumulation the evolving type allows.

## 8. Practice Questions

Attempt everything before reading section 10.

### Conceptual

1. Explain the difference between `any` and `unknown` in one sentence each.
2. Why is `unknown` the right type for a `fetch` response?
3. Give one case for `void` and one for `never`.
4. Why does `const x = 'GET'` have a different type from `let x = 'GET'`?
5. Why is `never` assignable to every type?
6. What does `strictNullChecks` change, in practical terms?

### Predict the output

**Q7**

```ts
const count = 0;
console.log(count || 10);
console.log(count ?? 10);
```

**Q8**

```ts
const method = 'GET';
let page = 'home';
console.log(typeof method, typeof page);
```

**Q9** — does this compile, and what does it print?

```ts
const value: any = 'hello';
console.log(value.toFixed(2));
```

**Q10** — what is the inferred type of `result`?

```ts
const prices: number[] = [10, 20, 30];
const result = prices.map((p) => `₹${p}`);
```

### Fix the error

**Q11**

```ts
function createTags() {
  return [];
}
const tags = createTags();
tags.push('typescript');
```

**Q12**

```ts
function getInitial(name: string | null): string {
  return name.charAt(0);
}
```

**Q13**

```ts
const input: unknown = '42';
console.log(input.length);
```

**Q14**

```ts
function crash(message: string): void {
  throw new Error(message);
}
```

### Coding exercises

**Q15** — Write `describeTemperature(celsius: number)` returning `'cold'`, `'mild'`, or
`'hot'`. Make the return type a union of those three literals rather than `string`.

**Q16** — Write `safeLength(value: unknown): number` that returns the length if `value` is a
string or an array, and `0` otherwise. Do not use `any`.

**Q17** — Write a function taking `scores: number[]` and returning the highest score, or
`null` for an empty array. Make the signature honest about the `null`.

## 9. Summary

- `string`, `number`, `boolean` — lowercase. One numeric type; no `int`.
- Arrays: `T[]` preferred over `Array<T>`. Methods carry element types through.
- `any` disables checking and spreads. `unknown` accepts anything but demands a check first.
  **Prefer `unknown`.**
- `void` — returns nothing useful. `never` — does not return at all.
- Under `strictNullChecks`, declare absence explicitly and check before use.
- `??` falls back only on `null`/`undefined`; `||` falls back on every falsy value.
- `const` infers a literal type; `let` widens. Literals shine inside unions.
- Assignability: narrow to wide is safe, wide to narrow is not.
- `unknown` is the top type, `never` the bottom, `any` outside the system.
- Annotate parameters and empty arrays. Let inference handle initialised values.
- An empty array literal is `never[]` except in a plain variable declaration, where it evolves.

The line to remember: **`unknown` is what `any` should have been.**

## 10. Solutions

Attempt section 8 first.

**1.** `any` accepts any value and permits any operation on it, switching off type checking.
`unknown` accepts any value but permits no operation until you narrow it, keeping type checking
intact.

**2.** Because a response's shape is not known at compile time — the data does not exist until
the program runs. `unknown` forces a check, which is the only thing that actually establishes
the shape. Typing it directly as an interface is a claim, not a verification.

**3.** `void`: a logging or saving function whose return value is meaningless. `never`: a
function that always throws, such as a `fail(message)` helper.

**4.** `const` can never be reassigned, so the narrowest correct type is the exact value `'GET'`.
`let` can be reassigned, so the type widens to `string`.

**5.** Because no value of type `never` exists. Assignability asks "could any value of the
source type be invalid for the target?" — and with no values at all, the answer is vacuously no.

**6.** It removes `null` and `undefined` from every other type's domain. You must write
`string | null` to allow absence, and check before using it — turning "cannot read property of
undefined" into a compile-time error.

**7.**

```
10
0
```

`count` is `0`, which is falsy, so `||` falls through to `10`. `??` only falls through on
`null`/`undefined`, so it keeps `0`. This is a real source of bugs.

**8.** `string string`. The important part is that `typeof` is a *runtime* JavaScript operator,
so it reports the runtime type of the value. It cannot see that `method`'s compile-time type is
the literal `'GET'` — that information was erased. Straight from Module 01.

**9.** It compiles, then crashes: `value.toFixed is not a function`. `any` allowed a number
method on a string with no complaint. With `unknown`, the compiler would have rejected it.

**10.** `string[]`. The callback returns a template literal, so `map` produces an array of
strings. Nothing was annotated — contextual typing gave `p` the type `number`, and inference
did the rest.

**11.** `createTags` has an inferred return type of `never[]`, because an empty array literal
in a return position does not get the evolving treatment. So `tags` cannot hold anything:
`Argument of type '"typescript"' is not assignable to parameter of type 'never'` (TS2345).

```ts
function createTags(): string[] {
  return [];
}
const tags = createTags();
tags.push('typescript');
```

Note that writing `const tags = []; tags.push('typescript');` directly would have compiled
fine — that is the evolving-array special case. The error only appears because the empty array
crossed a function boundary.

**12.** `name` might be `null` (TS18047).

```ts
function getInitial(name: string | null): string {
  if (name === null) {
    return '';
  }
  return name.charAt(0);
}
```

Or more concisely, `return name?.charAt(0) ?? '';`

**13.** `input` is `unknown`, so it has no `.length` (TS18046).

```ts
const input: unknown = '42';
if (typeof input === 'string') {
  console.log(input.length);
}
```

**14.** The function always throws, so it never completes — `void` is a false claim.

```ts
function crash(message: string): never {
  throw new Error(message);
}
```

**15.**

```ts
function describeTemperature(celsius: number): 'cold' | 'mild' | 'hot' {
  if (celsius < 15) {
    return 'cold';
  }
  if (celsius < 30) {
    return 'mild';
  }
  return 'hot';
}
```

The union return type means a caller gets autocomplete for the three results, and a typo like
`'Cold'` is a compile error. Returning `string` would throw all of that away.

**16.**

```ts
function safeLength(value: unknown): number {
  if (typeof value === 'string') {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}
```

Both checks are required: `unknown` gives you nothing until you prove the type. `Array.isArray`
is the narrowing check for arrays.

**17.**

```ts
function highestScore(scores: number[]): number | null {
  if (scores.length === 0) {
    return null;
  }
  return Math.max(...scores);
}
```

The `number | null` return type is what makes the signature honest — the caller is now forced
to handle the empty case. Returning `number` and quietly producing `-Infinity`
(`Math.max()` with no arguments) would be the dishonest version.

## 11. Official References

- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [`unknown` in the 3.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-0.html#new-unknown-top-type)
- [Literal Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
- [`strictNullChecks`](https://www.typescriptlang.org/tsconfig/#strictNullChecks)
- [`noUncheckedIndexedAccess`](https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess)
