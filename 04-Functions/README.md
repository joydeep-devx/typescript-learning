# 04 — Functions

## 1. Overview

Functions are where type annotations do most of their work. A typed signature is a contract:
it tells every caller what to pass and what comes back, and the compiler enforces both ends.

Module 01 covered the basic shape of that contract. This module covers everything else —
optional and default parameters, rest parameters, and the part that matters most for real
work: **typing functions that take other functions**. Every `map`, `filter`, `reduce`, React
event handler, and Express middleware is a callback, and knowing how their types flow is the
difference between writing annotations everywhere and writing almost none.

Two things in here surprise people reliably:

- A function returning a value **is** assignable to a `void`-returning type. That looks wrong
  and is deliberate — it is what makes `forEach((x) => list.push(x))` legal.
- An overloaded function's **implementation signature is not callable**. It exists only to
  satisfy the compiler.

## 2. Learning Objectives

After this module you should be able to:

- Annotate parameters and return types, and say when the return type is worth writing
- Explain why every parameter needs an annotation but most variables do not
- Use optional parameters (`?`) and default parameters (`=`), and choose between them
- Explain why a required parameter cannot follow an optional one
- Use rest parameters, and type them correctly
- Type arrow functions, including returning an object literal concisely
- Write a function type expression (`(a: string) => number`)
- Write a call signature, and say when you need one instead
- Type a callback parameter, and explain contextual typing
- Write function overloads, and explain why the implementation signature is private
- Use `void` and `never` as return types, including the `void` assignability rule
- Read and fix the seven most common function-typing errors

## 3. Prerequisites

| You need | From |
|---|---|
| Annotations and inference | [Module 01](../01-Fundamentals/) |
| `void`, `never`, `undefined` as types | [Module 02](../02-Basic-Types/) §4.5–4.7 |
| Assignability — narrow fits wide | [Module 02](../02-Basic-Types/) §4.10 |
| Interfaces and object types | [Module 03](../03-Objects-and-Interfaces/) |
| JavaScript functions, arrows, rest/spread, `this` | Your existing JavaScript |

Deferred on purpose: generic functions are Module 09, so where a function here is tied to one
concrete type, that is why. `Parameters` and `ReturnType` are Module 10.

## 4. Concepts

### 4.1 Parameter and return types

```ts
function describePerson(name: string, age: number): string {
  return `${name} is ${age} years old.`;
}
```

**Every parameter needs an annotation.** There is no value to infer from — the function body
is written before any caller exists. Under `strict`, an unannotated parameter is an error:
`Parameter 'message' implicitly has an 'any' type` (TS7006).

**The return type is optional**, because it can be inferred from what you return:

```ts
function add(first: number, second: number) {
  return first + second;  // inferred: number
}
```

So should you write it? A reasonable default:

| Write the return type when | Why |
|---|---|
| The function is exported or part of an API | It is documentation, and locks the contract |
| The body has several `return` statements | Prevents one branch quietly widening the type |
| You want errors reported inside the function | Otherwise a wrong return surfaces at the call site |
| The function returns `void` or `never` | Makes intent explicit |

Leave it off for short, obvious, local functions. The real argument for writing it is **where
the error appears**: with an annotation, a wrong return is flagged on the offending line. With
inference, the function silently gets the wrong type and the error surfaces somewhere else
entirely.

See [`examples/parameter-and-return-types.ts`](./examples/parameter-and-return-types.ts).

### 4.2 Optional parameters

`?` lets the caller leave an argument out:

```ts
function greet(name: string, note?: string): string {
  if (note === undefined) {
    return `Hello, ${name}!`;
  }
  return `Hello, ${name}! ${note}`;
}

greet('Joydeep');                  // fine
greet('Joydeep', 'Welcome back.'); // fine
```

Inside the body, `note` is `string | undefined`, so it must be checked — the Module 02 rule
applied to parameters.

**Optional parameters must come last:**

```ts
function wrong(note?: string, name: string): string { }
// Error TS1016: A required parameter cannot follow an optional parameter.
```

Arguments are positional. If `note` could be skipped, there would be no way to tell which
argument you meant.

### 4.3 Default parameters

A default value is usually the better tool when a sensible fallback exists:

```ts
function formatPrice(amount: number, currency: string = '₹'): string {
  return `${currency}${amount}`;
}

formatPrice(499);       // ₹499
formatPrice(499, '$');  // $499
```

The crucial difference: **a defaulted parameter is not `| undefined` inside the body.** It is
plain `string`, so no check is needed. The type is also inferred from the default, so
`currency = '₹'` alone would have been enough.

| | Optional `?` | Default `=` |
|---|---|---|
| Type inside the body | `T \| undefined` | `T` |
| Needs a check before use | Yes | No |
| Caller may omit it | Yes | Yes |
| Passing `undefined` explicitly | Stays `undefined` | **Triggers the default** |
| Must come last | Yes | No (but conventionally does) |

That fourth row matters: `formatPrice(499, undefined)` uses `₹`, because a default fires on
`undefined`. Reach for `?` when "absent" is meaningfully different from any fallback value;
reach for `=` otherwise.

See [`examples/optional-and-default-parameters.ts`](./examples/optional-and-default-parameters.ts).

### 4.4 Rest parameters

A rest parameter collects every remaining argument into an array:

```ts
function sum(...values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

sum();        // 0
sum(1, 2, 3); // 6
```

**The annotation must be an array type.** `...values: number[]` means each individual argument
is a `number`. Writing `...values: number` is an error.

It may follow fixed parameters, and must be last:

```ts
function reportScores(studentName: string, ...scores: number[]): string {
  return `${studentName} scored ${scores.join(', ')}`;
}
```

Spreading an existing array in works as expected: `sum(...existingScores)`.

See [`examples/rest-parameters.ts`](./examples/rest-parameters.ts).

### 4.5 Arrow functions

Arrows are typed identically; only the syntax differs:

```ts
const double = (value: number): number => value * 2;

const fullName = (first: string, last: string): string => {
  return `${first} ${last}`;
};
```

Two practical notes.

**Returning an object literal needs parentheses:**

```ts
const makeProduct = (name: string) => ({ name, inStock: true });
```

Without them, `{` starts a function body rather than an object.

**Inside a callback, you usually annotate nothing:**

```ts
const doubled = numbers.map((value) => value * 2);
```

`value` is a `number` because `numbers` is a `number[]`. That is contextual typing — §4.8.

Arrows also differ from `function` declarations in how they treat `this`, which is a JavaScript
difference rather than a TypeScript one. It matters most in classes (Module 08).

See [`examples/arrow-functions.ts`](./examples/arrow-functions.ts).

### 4.6 Function type expressions

A **function type expression** describes a function's type, separately from any
implementation:

```ts
type StringMeasurer = (text: string) => number;

const characterCount: StringMeasurer = (text) => text.length;
const wordCount: StringMeasurer = (text) => text.split(' ').length;
```

Read `(text: string) => number` as "takes a string, returns a number".

**Note the arrow.** A function *type* uses `=>` before its return type; a function
*declaration* uses `:`. Mixing these up is a very common early mistake:

```ts
type Wrong = (text: string): number;   // not valid
type Right = (text: string) => number; // correct
```

Notice that `text` needed no annotation in the implementations — the variable's declared type
supplied it. Information flowed from the type *into* the function, the opposite direction from
ordinary inference.

The parameter name in a function type is **documentation only**. It need not match the
implementation.

Their main use is as parameter types — functions that take functions:

```ts
function applyTwice(value: number, transform: (input: number) => number): number {
  return transform(transform(value));
}

applyTwice(5, (n) => n + 10); // 25
```

See [`examples/function-type-expressions.ts`](./examples/function-type-expressions.ts).

### 4.7 Call signatures

A function type expression cannot carry properties. In JavaScript a function *is* an object,
so sometimes you need both — a thing that is callable **and** has fields.

That requires a **call signature**: a member with no name, just a parameter list and return
type, inside an object type.

```ts
interface Logger {
  (message: string): void;  // the call signature — makes the object callable

  description: string;      // ordinary members alongside it
  callCount: number;
}
```

Now a `Logger` can be called *and* has `.description`.

Note the syntax difference once more: inside an object type the return is introduced with `:`,
while a standalone function type uses `=>`.

| Form | Syntax | Can hold properties? |
|---|---|---|
| Function type expression | `(a: string) => void` | No |
| Call signature | `{ (a: string): void; prop: number }` | **Yes** |

In everyday code the function type expression is what you want. Reach for a call signature
when modelling something like Express's `app` — callable, with methods attached — or a
function with a `.cache` property.

A related form, the **construct signature** (`new (...) => T`), describes something callable
with `new`. That belongs with classes in Module 08.

See [`examples/call-signatures.ts`](./examples/call-signatures.ts).

### 4.8 Callback types and contextual typing

This is the section that pays off daily.

**Built-in array methods already carry their callback types**, so you annotate nothing:

```ts
const names = users.map((user) => user.name);
const available = products.filter((product) => product.inStock);
const total = products.reduce((sum, product) => sum + product.price, 0);
```

`user` is inferred from the array's element type, and `map`'s result from what the callback
returns. This is **contextual typing**: TypeScript types an expression from the position it
appears in, rather than from its own contents.

**Your own functions get the same behaviour** once the callback parameter is typed:

```ts
function forEachProduct(items: Product[], action: (item: Product) => void): void {
  for (const item of items) {
    action(item);
  }
}

forEachProduct(products, (item) => console.log(item.name));
//                        ^^^^ no annotation needed — it is a Product
```

**Annotating a callback parameter is usually a mistake.** It is noise at best, and at worst you
annotate it *wrongly* and get a confusing error:

```ts
names.map((name: number) => name * 2);
// Error TS2345: Argument of type '(name: number) => number' is not assignable to
// parameter of type '(value: string, index: number, array: string[]) => number'.
```

Read that message carefully — it is comparing two whole *function types*, which is why it looks
intimidating. The useful part is the last line: `Type 'string' is not assignable to type
'number'`.

Note too that `map`'s real callback takes three parameters (`value`, `index`, `array`), yet
supplying one is fine. **A function with fewer parameters is assignable to a type expecting
more.** The extra arguments are simply ignored — exactly as in JavaScript, where
`['a'].map(x => x)` works.

See [`examples/callback-types.ts`](./examples/callback-types.ts).

### 4.9 Function overloads

Sometimes one function supports genuinely different call shapes. **Overloads** give it several
precise signatures:

```ts
function makeDate(timestamp: number): string;              // overload 1
function makeDate(year: number, month: number, day: number): string;  // overload 2

function makeDate(yearOrTimestamp: number, month?: number, day?: number): string {
  // implementation
}

makeDate(Date.UTC(2026, 0, 1)); // fine
makeDate(2026, 3, 15);          // fine
makeDate(2026, 3);              // Error TS2575: No overload expects 2 arguments
```

The key rule: **the implementation signature is not callable.** It exists only to be
compatible with the overloads. Even though `(number, number?, number?)` would accept two
arguments, callers only ever see the two overload signatures above.

Overloads earn their keep when the **return type depends on the arguments**:

```ts
function pad(value: number, length: number): string;
function pad(value: string, length: number, filler: string): string;
function pad(value: number | string, length: number, filler = '0'): string {
  return String(value).padStart(length, filler);
}
```

**Prefer a union parameter or an optional parameter when you can.** Overloads are more code
and worse error messages; use them only when a single signature genuinely cannot express the
relationship. In modern TypeScript, generics (Module 09) often replace overloads entirely.

See [`examples/function-overloads.ts`](./examples/function-overloads.ts).

### 4.10 `void` and `never` as return types

Module 02 introduced both. Two function-specific points matter.

**The `void` assignability rule.** A function that returns a value *is* assignable to a
`void`-returning type:

```ts
type Handler = (item: string) => void;

const collected: string[] = [];
const handle: Handler = (item) => collected.push(item); // push returns number — allowed
```

That looks like a hole and is deliberate. `void` as a return type means **"I will ignore
whatever you return"**, not "you must return nothing". Without this rule,
`items.forEach((x) => list.push(x))` would be an error and you would have to add braces
everywhere.

Note the asymmetry: a *direct* function declaration annotated `(): void` still cannot
`return 5`. The rule applies to assigning a function to a `void`-returning type.

**`never` and unreachable code.** Because a `never`-returning function does not come back,
TypeScript knows what follows it cannot run:

```ts
function fail(message: string): never {
  throw new Error(message);
}

function afterNever(): string {
  fail('stop');
  return 'unreachable'; // flagged as unreachable
}
```

Note the function above compiles without a `return` on every path — calling `fail()` satisfies
the `string` return type, because control never reaches the end.

Also note: `never` is only inferred for a `function` declaration if you *annotate* it. An
unannotated function that always throws infers `void`, not `never`.

See [`examples/void-and-never-returns.ts`](./examples/void-and-never-returns.ts).

## 5. Practical Examples

All files are in [`examples/`](./examples/), each with a header stating purpose, whether it
compiles, and expected output. Each ends with `export {};`.

| File | Purpose | Main concept | Compiles? |
|---|---|---|---|
| [`parameter-and-return-types.ts`](./examples/parameter-and-return-types.ts) | The basic contract | Annotations, inferred returns | Yes |
| [`optional-and-default-parameters.ts`](./examples/optional-and-default-parameters.ts) | Letting arguments be omitted | `?` vs `=` | Yes |
| [`rest-parameters.ts`](./examples/rest-parameters.ts) | Any number of arguments | `...values: T[]` | Yes |
| [`arrow-functions.ts`](./examples/arrow-functions.ts) | Arrow syntax | Concise bodies, object returns | Yes |
| [`function-type-expressions.ts`](./examples/function-type-expressions.ts) | A function's type, alone | `(a: T) => U` | Yes |
| [`call-signatures.ts`](./examples/call-signatures.ts) | Callable with properties | Call signatures | Yes |
| [`callback-types.ts`](./examples/callback-types.ts) | Functions taking functions | Contextual typing | Yes |
| [`function-overloads.ts`](./examples/function-overloads.ts) | Several precise signatures | Overloads | Yes |
| [`void-and-never-returns.ts`](./examples/void-and-never-returns.ts) | Returns nothing vs never returns | `void` assignability, `never` | Yes |
| [`function-type-errors.intentional-error.ts`](./examples/function-type-errors.intentional-error.ts) | Seven errors in one file | Reading `tsc` messages | **No — by design** |

**Expected output**

```
parameter-and-return-types.ts
  Joydeep is 20 years old.
  Area: 78.54
  Inferred return type works the same: 15

optional-and-default-parameters.ts
  Hello, Joydeep!
  Hello, Joydeep! Welcome back.
  ₹499
  $499
  Optional params are `| undefined`: no suffix supplied

rest-parameters.ts
  Sum of nothing: 0
  Sum of 1,2,3: 6
  Joydeep scored 90, 75, 88
  Spread works too: 253

arrow-functions.ts
  Doubled: 20
  Full name: Joydeep Das
  Contextual typing means no annotation is needed: [20,40,60]
  Returning an object literal needs parentheses: Laptop

function-type-expressions.ts
  Length of TypeScript: 10
  Words in hello there: 2
  Applied: 25
  Parameter names in the type are documentation only: 7

call-signatures.ts
  [log] Saving record
  Description: writes a timestamped line
  Calls so far: 1
  Sum via construct-free callable: 30

callback-types.ts
  Names: Joydeep, Asha
  In stock: 2
  Total: 109997
  Each: Laptop
  Each: Mouse
  Each: Keyboard
  Done: processed 3 product(s)

function-overloads.ts
  From timestamp: 2026-01-01
  From parts: 2026-03-15
  Padded: 007
  Padded: ***hi

void-and-never-returns.ts
  Saved: profile
  Pushed 2 item(s)
  Caught: Invalid order id
  Unreachable code after a never call is flagged by the compiler.
```

**Type-checking behaviour**

The first nine pass `npm run typecheck` cleanly. The tenth is excluded from the build. See its
errors on demand:

```bash
npx tsc --noEmit --strict 04-Functions/examples/function-type-errors.intentional-error.ts
```

The most interesting file is `void-and-never-returns.ts` — it compiles, and demonstrates a rule
most people assume is a bug until they learn why it exists.

**Suggested order:** `parameter-and-return-types` → `optional-and-default-parameters` →
`rest-parameters` → `arrow-functions` → `function-type-expressions` → `callback-types` →
`call-signatures` → `function-overloads` → `void-and-never-returns` → `function-type-errors`.

## 6. Common Mistakes

### Forgetting to annotate a parameter

```ts
function shout(message) { }          // TS7006 under strict
function shout(message: string) { }  // right
```

### Using `:` instead of `=>` in a function type

```ts
type Wrong = (text: string): number;   // not valid
type Right = (text: string) => number; // correct
```

But inside an object type or interface, a call signature *does* use `:`:

```ts
interface Logger { (message: string): void }
```

### Putting a required parameter after an optional one

```ts
function bad(note?: string, name: string) { }  // TS1016
function good(name: string, note?: string) { } // right
```

### Reading an optional parameter without checking

```ts
function f(note?: string) {
  return note.length;        // possibly undefined
  return note?.length ?? 0;  // right
}
```

### Using `?` when you wanted a default

```ts
function f(currency?: string) {
  const c = currency ?? '₹';  // extra work every call
}
function f(currency = '₹') {   // simpler, and the type stays `string`
}
```

### Annotating callback parameters unnecessarily

```ts
names.map((name: string) => name.length);  // noise
names.map((name) => name.length);          // contextual typing handles it
```

And annotating one *wrongly* produces an alarming error comparing whole function types —
read the last line of the message, which is the actual mismatch.

### Missing a return on some code path

```ts
function grade(score: number): string {
  if (score >= 50) return 'pass';
  // TS2366: Function lacks ending return statement
}
```

### Calling an overload's implementation signature

```ts
function makeId(prefix: string): string;
function makeId(prefix: string, suffix: string): string;
function makeId(prefix: string, suffix?: string, internal?: boolean): string { }

makeId('a', 'b', true);  // TS2554 — the implementation signature is not callable
```

### Expecting `void` to forbid returning a value

```ts
type Handler = (x: string) => void;
const h: Handler = (x) => list.push(x);  // allowed, and intentionally so
```

### The seven compiler errors in `function-type-errors.intentional-error.ts`

| # | Code | Message | Cause | Fix |
|---|---|---|---|---|
| 1 | TS7006 | Parameter 'message' implicitly has an 'any' type | No annotation under `strict` | Annotate it |
| 2 | TS2345 | Argument of type 'string' is not assignable to parameter of type 'number' | Wrong argument type | Pass a number |
| 3 | TS2554 | Expected 2 arguments, but got 1 | Too few arguments | Pass both, or make the second optional |
| 4 | TS1016 | A required parameter cannot follow an optional parameter | Bad parameter order | Put required parameters first |
| 5 | TS2366 | Function lacks ending return statement and return type does not include 'undefined' | A code path returns nothing | Return on every path |
| 6 | TS2345 | Argument of type '(name: number) => number' is not assignable to… | Callback parameter annotated wrongly | Drop the annotation |
| 7 | TS2554 | Expected 1-2 arguments, but got 3 | Called the implementation signature | Use a declared overload |

Errors 3 and 7 share a code but differ in cause. In 7, the message says "1-2 arguments"
because TypeScript is reporting the range across the *overloads* — proof that the
implementation signature is invisible to callers. Calling with an argument count matching no
overload at all gives the more specific TS2575 instead.

## 7. Interview Questions

**Why must function parameters be annotated when variables usually need not be?**
A variable is initialised with a value to infer from. A parameter has no value at the point of
declaration — the function body is written before any caller exists. Under `strict`, an
unannotated parameter is an implicit `any` error.

**Should you always annotate return types?**
No. Inference is reliable. Annotate exported functions, functions with several `return`
statements, and `void`/`never` returns. The practical benefit is *where the error appears*: an
annotation flags a wrong return inside the function rather than at a distant call site.

**What is the difference between an optional parameter and a default parameter?**
`?` makes the type `T | undefined` inside the body, so it must be checked. `=` supplies a
fallback and the type stays `T`. Passing `undefined` explicitly leaves an optional parameter
`undefined` but *triggers* a default.

**Why can't a required parameter follow an optional one?**
Arguments are positional. If an earlier one could be omitted, there would be no way to tell
which parameter a given argument was meant for.

**How do you type a function that takes any number of arguments?**
A rest parameter, annotated with an array type: `function sum(...values: number[])`. It must be
last.

**What is a function type expression?**
A type describing a function's shape — `(text: string) => number`. It uses `=>` before the
return type, unlike a declaration which uses `:`. The parameter names in it are documentation
only.

**What is a call signature, and when do you need one?**
A member inside an object type with no name, just parameters and a return type, making the
object itself callable. You need it when something must be both callable and carry properties —
a function type expression cannot do that.

**What is contextual typing?**
TypeScript inferring an expression's type from the position it appears in, rather than its
contents. It is why `numbers.map((n) => n * 2)` needs no annotation: `n` comes from the array's
element type.

**Why should you avoid annotating callback parameters?**
Contextual typing already supplies the correct type, so an annotation is noise — and a wrong
one produces a confusing error comparing entire function types.

**Can you pass a callback with fewer parameters than expected?**
Yes. A function with fewer parameters is assignable to a type expecting more; extra arguments
are ignored. This mirrors JavaScript, and is why `arr.map(x => x)` works although `map` passes
three arguments.

**What are function overloads? Why is the implementation signature not callable?**
Several signatures for one function, used when the valid call shapes — or the return type's
dependence on arguments — cannot be expressed in one signature. The implementation signature
exists only to be compatible with all overloads; exposing it would let callers use combinations
no overload permits.

**When should you prefer a union or optional parameter over overloads?**
Almost always. Overloads are more code and produce worse error messages. Use them only when one
signature genuinely cannot express the relationship between arguments and return type — and
consider generics (Module 09) first.

**Why is a function returning a value assignable to a `void`-returning type?**
Because `void` as a return type means "the caller will ignore the result", not "nothing may be
returned". Without this, `forEach((x) => arr.push(x))` would be an error, since `push` returns
a number.

**What is the difference between `void` and `never` as return types?**
`void` means the function completes and returns nothing useful. `never` means it does not
complete — it throws or loops forever. Code after a `never`-returning call is unreachable, and
a function calling one satisfies any declared return type.

**How do you type an Express middleware or a React event handler?**
Both are callbacks, so type the parameters and return `void`: `(req: Request, res: Response,
next: NextFunction) => void`. In React you usually rely on contextual typing from the JSX prop
rather than annotating the handler yourself.

## 8. Practice Questions

Attempt everything before reading section 10.

### Conceptual

1. Why must parameters be annotated when most variables need not be?
2. Give one case for an optional parameter and one for a default parameter.
3. What is contextual typing, in one sentence?
4. Why is an overload's implementation signature not callable?
5. Why is a value-returning function assignable to a `void`-returning type?
6. What is the syntactic difference between a function type expression and a call signature?

### Predict the output

**Q7**

```ts
function formatPrice(amount: number, currency = '₹'): string {
  return `${currency}${amount}`;
}
console.log(formatPrice(499, undefined));
```

**Q8** — does this compile, and what prints?

```ts
const collected: string[] = [];
const handle: (item: string) => void = (item) => collected.push(item);
handle('a');
handle('b');
console.log(collected.length);
```

**Q9** — does this compile?

```ts
const names: string[] = ['Joydeep', 'Asha'];
const lengths = names.map((name, index) => `${index}:${name.length}`);
console.log(lengths);
```

**Q10** — what is the inferred return type?

```ts
function pick(flag: boolean) {
  if (flag) return 'yes';
  return 42;
}
```

### Fix the error

**Q11**

```ts
function greet(greeting?: string, name: string): string {
  return `${greeting} ${name}`;
}
```

**Q12**

```ts
function grade(score: number): string {
  if (score >= 50) {
    return 'pass';
  }
}
```

**Q13**

```ts
const scores: number[] = [90, 75];
scores.map((score: string) => score.length);
```

**Q14**

```ts
type Measurer = (text: string): number;
```

### Coding exercises

**Q15** — Write `applyToEach(items, transform)` taking a `string[]` and a function from
`string` to `string`, returning a new `string[]`. Do not use generics.

**Q16** — Write `createCounter()` returning a function that increments and returns a count
each time it is called. Type the returned function.

**Q17** — Write `findFirst(items, predicate)` taking a `number[]` and a function from `number`
to `boolean`, returning the first match or `null`. Make the return type honest.

**Q18** — Write an interface for a `retry` utility that is callable as
`retry(operation, attempts)` and also has a `defaultAttempts: number` property.

## 9. Summary

- Every parameter needs an annotation; return types are inferred but worth writing on exported
  or multi-return functions.
- `?` makes a parameter `T | undefined` and requires a check; `=` gives a fallback and keeps
  the type `T`.
- Explicit `undefined` triggers a default but not an optional.
- Required parameters cannot follow optional ones.
- Rest parameters are annotated with an array type and must be last.
- Arrows type identically to declarations; wrap a returned object literal in parentheses.
- A function type expression uses `=>`; a call signature inside an object type uses `:`.
- Use a call signature when something must be callable *and* carry properties.
- **Contextual typing** supplies callback parameter types — do not annotate them.
- A callback may take fewer parameters than the type expects.
- Overloads give several precise signatures; the implementation signature is not callable.
  Prefer unions, optionals, or generics first.
- A value-returning function is assignable to a `void`-returning type, by design.
- A `never`-returning call makes following code unreachable and satisfies any return type.

The line to remember: **annotate what goes in; let TypeScript work out what comes out.**

## 10. Solutions

Attempt section 8 first.

**1.** A variable is declared with a value, so there is something to infer from. A parameter has
no value at declaration — the body is written before any caller exists — so TypeScript has
nothing to work with, and `strict` rejects the implicit `any`.

**2.** Optional: a `note` that is genuinely absent rather than defaulted, where "no note" and
"empty note" mean different things. Default: a `currency` that should be `'₹'` unless stated,
because a sensible fallback exists and the body should not have to check.

**3.** TypeScript inferring an expression's type from the position it appears in rather than
from its own contents.

**4.** Because it exists only to be compatible with every overload, so it is necessarily wider
than any of them. Exposing it would let callers use argument combinations that no overload
permits, which is exactly what the overloads were written to prevent.

**5.** Because `void` as a return type means the caller will ignore the result, not that nothing
may be returned. Without the rule, `forEach((x) => arr.push(x))` would fail, since `push`
returns a number.

**6.** A function type expression uses `=>` before the return type — `(a: string) => number`. A
call signature sits inside an object type and uses `:` — `{ (a: string): number }`. Only the
latter can carry additional properties.

**7.** `₹499`. Passing `undefined` explicitly **triggers the default**. Had `currency` been
declared `currency?: string` instead, it would have stayed `undefined`.

**8.** It compiles and prints `2`. `collected.push(item)` returns a `number`, but the target
type returns `void`, and a value-returning function is assignable to a `void`-returning type.
This is the rule from §4.10 — it looks like a hole and is deliberate.

**9.** Yes. `map`'s callback supplies `value`, `index`, and `array`; taking two of them is fine
because a function with fewer parameters is assignable to a type expecting more. `name` is
`string` and `index` is `number`, both from contextual typing.

**10.** `string | number`. With no annotation, TypeScript unions the types of all `return`
statements. This is a good argument for annotating the return type: if you meant it to return
only `string`, inference silently accepted the mistake and the error will surface at some call
site instead.

**11.** A required parameter follows an optional one (TS1016).

```ts
function greet(name: string, greeting?: string): string {
  return `${greeting ?? 'Hello'} ${name}`;
}
```

**12.** Not every path returns (TS2366).

```ts
function grade(score: number): string {
  if (score >= 50) {
    return 'pass';
  }
  return 'fail';
}
```

**13.** The callback parameter is annotated wrongly — `score` is a `number` (TS2345).

```ts
scores.map((score) => score.toFixed(1));
```

Dropping the annotation is the fix. Contextual typing supplies `number`, and `.length` had to
go too, since numbers do not have it.

**14.** A function type expression uses `=>`, not `:`.

```ts
type Measurer = (text: string) => number;
```

**15.**

```ts
function applyToEach(items: string[], transform: (item: string) => string): string[] {
  return items.map((item) => transform(item));
}

console.log(applyToEach(['a', 'b'], (s) => s.toUpperCase())); // ['A', 'B']
```

`items.map(transform)` would also work and is shorter — `map` passes extra arguments, but
`transform` ignores them.

**16.**

```ts
function createCounter(): () => number {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

const next = createCounter();
console.log(next(), next(), next()); // 1 2 3
```

The return type `() => number` is a function type expression — a function returning a function.
It could be inferred, but writing it documents the API.

**17.**

```ts
function findFirst(items: number[], predicate: (item: number) => boolean): number | null {
  for (const item of items) {
    if (predicate(item)) {
      return item;
    }
  }
  return null;
}

console.log(findFirst([1, 4, 9], (n) => n > 3)); // 4
console.log(findFirst([1, 2], (n) => n > 99));   // null
```

`number | null` is what makes the signature honest — the caller must handle "not found".
Returning `number` and using `-1` as a sentinel is the dishonest version, and the caller will
eventually forget to check for it.

**18.**

```ts
interface Retry {
  (operation: () => string, attempts: number): string;
  defaultAttempts: number;
}
```

A call signature is required here: the value must be callable *and* carry
`defaultAttempts`, which a function type expression cannot express.

## 11. Official References

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Function Type Expressions](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions)
- [Call Signatures](https://www.typescriptlang.org/docs/handbook/2/functions.html#call-signatures)
- [Optional and Default Parameters](https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters)
- [Rest Parameters and Arguments](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
- [Function Overloads](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads)
- [Assignability of Functions (`void` returns)](https://www.typescriptlang.org/docs/handbook/2/functions.html#assignability-of-functions)
