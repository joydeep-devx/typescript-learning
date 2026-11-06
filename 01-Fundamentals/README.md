# 01 — Fundamentals

## 1. Overview

This module answers one question properly: **what does TypeScript actually do?**

The short version is that TypeScript reads your code before it runs, checks that the values
you are moving around make sense, reports anything suspicious, and then deletes every type you
wrote and hands plain JavaScript to Node or the browser.

Two halves of that sentence matter independently, and most beginner confusion comes from
mixing them up:

- **Compile time** — the types exist, the compiler checks them, errors appear.
- **Runtime** — the types are gone. Only JavaScript runs.

Get this distinction right now and the next fifteen modules are straightforward. Get it wrong
and you will spend months believing TypeScript protects you from things it has never protected
anyone from.

## 2. Learning Objectives

After this module you should be able to:

- Explain what TypeScript is and why it was created
- State the real differences between JavaScript and TypeScript
- Describe TypeScript's genuine advantages and its genuine limitations
- Explain static type checking in plain language
- Write type annotations on variables and functions
- Predict what TypeScript infers when you write no annotation
- Install TypeScript and compile a file with `tsc`
- Describe what happens during compilation, step by step
- Explain type erasure, and prove it by reading the emitted JavaScript
- Explain why TypeScript cannot guarantee runtime safety
- Describe how TypeScript runs under Node.js and how it reaches a browser
- Read the five most common `tsc` error messages and fix them

## 3. Prerequisites

| You need | Why |
|---|---|
| JavaScript variables, `const` / `let` | Annotations attach to ordinary declarations |
| JavaScript functions, parameters, return values | Half this module is typing functions |
| Template literals, `typeof` | Used throughout the examples |
| A terminal, and Node.js installed | To run `tsc` and execute the output |

No prior TypeScript is assumed. This module is the entry point.

Check your Node version:

```bash
node --version
```

Anything from v18 up is fine. This repository is pinned to Node 22 and TypeScript 5.7.

## 4. Concepts

### 4.1 What is TypeScript?

TypeScript is JavaScript with a **type layer** added on top, plus a compiler that checks that
layer and then removes it.

That is close to the whole truth. Every line of valid JavaScript is already valid TypeScript.
If you rename a `.js` file to `.ts`, you have written TypeScript. You have simply not used any
of the new features yet.

What TypeScript adds:

- A syntax for describing what a value is allowed to be (`: string`, `: number`)
- A compiler, `tsc`, that checks those descriptions are consistent
- Editor tooling built on the same engine — autocomplete, inline errors, safe renaming

What TypeScript does **not** add:

- Any new runtime behaviour. No new loops, no new operators, no faster code.
- Any runtime validation. It does not check data while your program runs.

**Interview relevance:** "TypeScript is a statically typed superset of JavaScript that compiles
to plain JavaScript" is the standard one-line answer. Be ready to explain *superset* (all JS is
valid TS) and *compiles to* (the types do not ship).

### 4.2 Why TypeScript exists

JavaScript is dynamically typed. A variable can hold a string now and a number later, and
nothing complains until something breaks — usually at runtime, usually in front of a user.

```js
// JavaScript. Runs fine until it does not.
function getDiscount(price) {
  return price * 0.9;
}

getDiscount('100'); // no error, returns 90
getDiscount('abc'); // no error, returns NaN
getDiscount();      // no error, returns NaN
```

Nothing here throws. You get `NaN` silently flowing through your application until some
unrelated component displays "Total: NaN" to a customer.

TypeScript moves that discovery earlier:

```ts
function getDiscount(price: number): number {
  return price * 0.9;
}

getDiscount('100'); // Error before the code ever runs
```

The problem TypeScript solves is **the cost of finding a bug**. A mistake caught while typing
costs seconds. The same mistake caught in production costs considerably more.

This matters more as projects grow. In a 50-line script you hold everything in your head. In a
Node API with thirty route handlers and a React front end sharing data shapes, you do not — and
the types become the part of the codebase that tells you what shape things are.

### 4.3 JavaScript vs TypeScript

| | JavaScript | TypeScript |
|---|---|---|
| Typing | Dynamic, checked while running | Static, checked before running |
| When errors surface | Runtime, sometimes never | Compile time |
| Runs directly in browser/Node | Yes | No — must be compiled first |
| File extension | `.js` | `.ts` |
| Editor autocomplete | Limited guessing | Driven by real type information |
| Exists after build | — | No. It becomes JavaScript. |

The last row is the one people forget.

### 4.4 Advantages and limitations

**Genuine advantages**

- Errors caught before running, not after deploying
- Autocomplete that actually knows what properties exist
- Refactoring with confidence — rename a field and every use site reports in
- The types document the code, and unlike comments they cannot silently go stale
- Easier onboarding: function signatures say what they need

**Genuine limitations** — be honest about these in interviews:

- **No runtime safety.** Types vanish. Bad data still crashes your program.
- **A build step.** Node and browsers cannot run `.ts` directly.
- **Learning cost**, and some genuinely cryptic error messages.
- **`any` defeats it.** Code littered with `any` gets you the build step and none of the
  benefit.
- **Third-party types can be wrong.** A `.d.ts` file is a claim, not a proof.
- **Slower feedback on large projects** as type checking takes real time.

### 4.5 Static type checking

**Static** means "without running the program."

A static type checker reads your source code as text, works out what type every expression
should be, and reports contradictions. It never executes anything.

```ts
const age: number = 25;
age.toUpperCase();
// Error: Property 'toUpperCase' does not exist on type 'number'.
```

TypeScript did not run that line to find out. It knew `age` was a `number`, it knows the
methods a `number` has, and `toUpperCase` is not among them.

Contrast with **dynamic** checking, which is what JavaScript does — it finds out by trying, at
the moment the line executes.

### 4.6 Type annotations

An annotation is how you tell TypeScript what a value is allowed to be. It is a colon followed
by a type, written after the name.

```ts
// Variables
const studentName: string = 'Joydeep';
const studentAge: number = 20;
const isEnrolled: boolean = true;

// Function parameters and return type
function describeStudent(name: string, age: number): string {
  return `${name} is ${age} years old.`;
}
```

The return type goes after the parameter list, before the body.

Think of an annotation as a **promise you make to the compiler**. TypeScript holds you to it
everywhere that value is used. It is not a conversion and not a runtime check — writing
`: number` does not turn a string into a number.

See [`examples/type-annotations.ts`](./examples/type-annotations.ts).

### 4.7 Type inference

You usually do not need annotations, because TypeScript works the type out from the value.

```ts
const language = 'TypeScript'; // inferred as string
const price = 29.99;           // inferred as number

function countCharacters(text: string) {
  return text.length;          // return type inferred as number
}
```

These variables are fully typed. `language.toUpperCase()` works; `language.toFixed()` is an
error. Inference is not a weaker form of typing — it produces exactly the same types.

**A detail worth knowing now**, because it shows up in error messages:

```ts
const framework = 'React'; // inferred as the literal type 'React'
let library = 'React';     // inferred as string
```

`const` can never be reassigned, so TypeScript infers the narrowest possible type — the exact
value. `let` can be reassigned, so the type **widens** to `string`. This is why an error about
a `const` sometimes says `type '10'` rather than `type 'number'`.

**When to annotate:**

| Situation | Annotate? |
|---|---|
| Variable initialised with a literal value | No — inference is better |
| Function parameters | **Yes, always.** Nothing to infer from. |
| Function return type | Optional, but useful — it catches wrong returns at the source |
| Variable declared empty, assigned later | Yes |
| Data from outside your program | Yes, and validate it (Module 13) |

Over-annotating is noise. `const name: string = 'Joydeep'` says nothing the value did not
already say.

See [`examples/type-inference.ts`](./examples/type-inference.ts).

### 4.8 Type checking

Type checking is the pass where the compiler compares everything you declared and inferred and
looks for contradictions. It produces errors; it does not change your code.

This is worth stating clearly because of a surprise waiting in section 4.11: **type checking
and producing JavaScript are separate jobs.** By default `tsc` still emits JavaScript even when
it reports errors. The errors are advice, not a locked gate — unless you configure it to stop.

### 4.9 The TypeScript compiler, and installing it

The compiler is `tsc`. It reads `.ts` files, type-checks them, and writes `.js` files.

**Install it per project** (what this repository does, and what real projects do):

```bash
npm install --save-dev typescript
```

A project-local install pins the version, so your build does not change because a teammate
upgraded something globally.

Check it:

```bash
npx tsc --version
```

A global install (`npm install -g typescript`) is also possible but is generally discouraged
for exactly that reason.

### 4.10 Creating and compiling a TypeScript file

Create `hello.ts`:

```ts
const greeting: string = 'Hello, TypeScript!';
console.log(greeting);
```

Compile it:

```bash
npx tsc hello.ts
```

You now have `hello.js` next to it. Run it:

```bash
node hello.js
```

In this repository the scripts wrap that for you:

```bash
npm run typecheck   # check everything, emit nothing
npm run build       # compile everything into dist/
npm run example 01-Fundamentals/examples/hello-typescript.ts   # run one file directly
```

### 4.11 What happens during compilation

When you run `tsc`, three things happen in order:

**1. Parse.** The source is read and turned into a syntax tree.

**2. Type-check.** Types are inferred, annotations are verified, contradictions are reported.
This is the entire point of TypeScript, and it happens only here.

**3. Emit.** The types are **stripped out** and JavaScript is written, downlevelled to whatever
`target` says.

Step 3 is mechanical. It deletes annotations and rewrites modern syntax; it never uses type
information to change behaviour.

**The surprise:** steps 2 and 3 are independent. If type checking fails, `tsc` reports the
errors *and still writes the JavaScript*. Set `"noEmitOnError": true` if you want it to stop.
Tools like `tsx`, esbuild, Babel and Vite go further — they do step 3 only and **skip type
checking entirely**, which is why they are fast and why you still need `tsc --noEmit` in CI.

### 4.12 TypeScript to JavaScript: type erasure

Here is the same code before and after. Input:

```ts
function addPrices(first: number, second: number): number {
  return first + second;
}

const total: number = addPrices(100, 50);
```

Output, from this repository's actual `npm run build`:

```js
function addPrices(first, second) {
    return first + second;
}
const total = addPrices(100, 50);
```

Every annotation is gone. The logic is byte-for-byte the same.

This is **type erasure**, and it is the mechanism behind every "limitation" in section 4.4.
You cannot check a type at runtime because there is nothing left to check.

Things that disappear completely: type annotations, `interface`, `type` aliases, generic type
parameters, `as` assertions, `private` / `public` / `readonly` modifiers.

Things that survive, because they are real JavaScript: classes, `enum`, and anything you
actually wrote as a value.

Prove it yourself with
[`examples/compilation-and-type-erasure.ts`](./examples/compilation-and-type-erasure.ts).

### 4.13 What happens at runtime

At runtime there is no TypeScript. Node or the browser is executing plain JavaScript that
knows nothing about your types.

The consequence is the most important sentence in this module:

> **A program that type-checks cleanly can still crash on data that does not match its
> declared types.**

```ts
const rawValue = JSON.parse('42') as string;
const userName: string = rawValue;

userName.toUpperCase();
// Compiles without complaint.
// Crashes at runtime: userName.toUpperCase is not a function
```

TypeScript checked *your code* and found it consistent. It never saw the data, because the data
did not exist until the program ran. The `as string` assertion told the compiler to stop asking
questions, and it obeyed.

This is not a bug or a gap in TypeScript. It is the design. Types describe your intentions; they
are not a runtime firewall.

Everywhere data enters your program — `fetch` responses, `JSON.parse`, form inputs, database
reads, environment variables, `localStorage` — the declared type is a **claim**, not a
guarantee. Module 13 covers validating these properly.

See [`examples/runtime-behavior-limits.ts`](./examples/runtime-behavior-limits.ts).

**Interview relevance:** "Does TypeScript provide runtime type safety?" The answer is **no**,
and being able to explain *why* — type erasure — separates people who have used TypeScript
from people who have understood it.

### 4.14 TypeScript and Node.js

Node runs JavaScript. It does not run `.ts` files the way you might hope.

Three practical approaches:

**1. Compile, then run.** The explicit version.

```bash
npx tsc && node dist/index.js
```

**2. A dev runner such as `tsx` or `ts-node`.** Compiles in memory, no `dist/` folder.

```bash
npx tsx src/index.ts
```

`tsx` — the one this repository uses — strips types and runs the result. **It does not type
check.** Fast feedback while developing; pair it with `tsc --noEmit`.

**3. Node's built-in type stripping.** Recent Node versions can run `.ts` files directly by
removing the types. Node 22.6+ offers it behind `--experimental-strip-types`, and it is enabled
by default from Node 23.6. Like `tsx`, it only strips — **no type checking** — and syntax that
needs real transformation (such as `enum`) is restricted.

Notice the pattern: every fast approach skips type checking. Running your code and checking
your types are separate activities. Do both.

### 4.15 TypeScript and browser applications

Browsers run JavaScript and nothing else. A `.ts` file must become `.js` before it reaches one.

In practice a bundler handles it. With Vite, Next.js, or Create React App you write `.ts` /
`.tsx`, the bundler strips the types (usually with esbuild or SWC, for speed), and the browser
receives JavaScript.

**The catch, and it bites people:** Vite's dev server does **not** type check. It strips types
and moves on. Your app can run perfectly in the browser while `tsc` would report twenty errors.

This is why a real project runs type checking as a separate command:

```bash
tsc --noEmit
```

in a `npm run typecheck` script, in CI, and in your editor. Module 14 goes deeper.

### 4.16 The TypeScript development workflow

What a normal day looks like:

1. **Write** `.ts` files. Your editor type-checks as you type, using the same engine as `tsc`.
2. **Fix errors inline** — red squiggles appear before you save.
3. **Run** the code with `tsx` or a dev server for fast feedback.
4. **Type-check** with `tsc --noEmit`, in watch mode or before committing.
5. **Build** for production with `tsc` or a bundler.
6. **Enforce** in CI, so broken types cannot merge.

The editor is doing most of the work. `tsc` on the command line is the authoritative check that
your editor and CI agree.

## 5. Practical Examples

Every file lives in [`examples/`](./examples/) and starts with a header stating its purpose,
whether it should compile, and its expected output.

Each file ends with `export {};`. That marks it as a module so names in one example do not
collide with names in another. Module 11 explains it properly; ignore it for now.

| File | Purpose | Main concept | Compiles? |
|---|---|---|---|
| [`hello-typescript.ts`](./examples/hello-typescript.ts) | Smallest useful TypeScript file | Annotations on top of plain JS | Yes |
| [`type-annotations.ts`](./examples/type-annotations.ts) | Annotate variables and functions | Explicit types | Yes |
| [`type-inference.ts`](./examples/type-inference.ts) | Types with no annotations written | Inference, `const` vs `let` widening | Yes |
| [`compilation-and-type-erasure.ts`](./examples/compilation-and-type-erasure.ts) | Compare source to emitted JS | Type erasure | Yes |
| [`runtime-behavior-limits.ts`](./examples/runtime-behavior-limits.ts) | Clean build, runtime crash | No runtime safety | Yes |
| [`common-type-errors.intentional-error.ts`](./examples/common-type-errors.intentional-error.ts) | Five beginner errors in one file | Reading `tsc` messages | **No — by design** |

**Expected output**

```
hello-typescript.ts
  Hello, TypeScript!
  Remove the types and this file is already valid JavaScript.

type-annotations.ts
  Joydeep is 20 years old.
  Next year: 21
  Enrolled: true

type-inference.ts
  TYPESCRIPT
  29.99
  3
  Next.js

compilation-and-type-erasure.ts
  Total: 150
  typeof total at runtime: number
  Annotations in the running code: none

runtime-behavior-limits.ts
  Declared type says: string
  Actual runtime type: number
  Crash: userName.toUpperCase is not a function
```

**Type-checking behaviour**

The first five pass `npm run typecheck` with no errors. The sixth is excluded from the build by
a `tsconfig.json` rule, so a deliberately broken example never breaks the project. See its
errors on demand:

```bash
npx tsc --noEmit --strict 01-Fundamentals/examples/common-type-errors.intentional-error.ts
```

**Suggested order:** `hello-typescript` → `type-annotations` → `type-inference` →
`compilation-and-type-erasure` → `runtime-behavior-limits` → `common-type-errors`.

For the fourth one, run `npm run build` and open
`dist/01-Fundamentals/examples/compilation-and-type-erasure.js`. Reading that file teaches more
than this README can.

## 6. Common Mistakes

### Thinking an annotation converts a value

```ts
// Wrong
const age: number = '25' as unknown as number;
console.log(age + 1); // "251" — string concatenation at runtime
```

```ts
// Right
const age: number = Number('25');
console.log(age + 1); // 26
```

An annotation describes; it does not convert. Only a runtime function like `Number()` converts.

### Expecting TypeScript to validate API data

```ts
// Wrong — this interface is a hope, not a check
const user = (await response.json()) as { name: string };
console.log(user.name.toUpperCase()); // crashes if the API sent null
```

```ts
// Better — check before trusting
const data: unknown = await response.json();
if (typeof data === 'object' && data !== null && 'name' in data) {
  // narrowed, safe to use — Module 06 covers this properly
}
```

### Reaching for `as` to silence an error

An `as` assertion does not fix anything. It tells the compiler to stop checking, which means
you have removed the safety net precisely where you were unsure. Fix the underlying type, or
validate the value.

### Assuming a clean build means working code

Type checking proves internal consistency. It proves nothing about data arriving from outside.
See `runtime-behavior-limits.ts`.

### Thinking the dev server type checks

`tsx`, Vite, esbuild and Node's `--experimental-strip-types` all strip types without checking
them. Run `tsc --noEmit` separately.

### Annotating everything

```ts
const city: string = 'Delhi';  // noisy
const city = 'Delhi';          // identical type, less to read
```

Annotate parameters. Let inference handle initialised variables.

### The five compiler errors in `common-type-errors.intentional-error.ts`

| # | Code | Message | Cause | Fix |
|---|---|---|---|---|
| 1 | TS2322 | Type 'number' is not assignable to type 'string' | Value does not match annotation | Match the type, or convert with `String()` |
| 2 | TS2339 | Property 'toUpperCase' does not exist on type '10' | String method on a number | Use a number method, or convert first |
| 3 | TS2345 | Argument of type 'string' is not assignable to parameter of type 'number' | Wrong argument type | Pass a number, or `Number('5')` |
| 4 | TS2322 | Type 'number' is not assignable to type 'string' | Return does not match declared return type | Return a string, or change the signature |
| 5 | TS7006 | Parameter 'input' implicitly has an 'any' type | Unannotated parameter under `strict` | Annotate it |

Error #2 says type `'10'`, not `'number'`, because `const score = 10` infers the literal type.
That is section 4.7's widening rule showing up in a real message.

## 7. Interview Questions

**What is TypeScript?**
A statically typed superset of JavaScript that compiles to plain JavaScript. It adds a type
layer checked before the code runs; that layer is removed during compilation, so the output is
ordinary JavaScript with no runtime overhead.

**Why does TypeScript exist? What problem does it solve?**
JavaScript only reports type mistakes when a line executes, so bugs reach production. TypeScript
moves that detection to compile time, where a bug costs seconds instead of an incident. It also
gives editors real type information for autocomplete and safe refactoring, and the types
document data shapes in a way comments cannot.

**Is TypeScript a superset of JavaScript? What does that mean?**
Yes. Every valid JavaScript program is a valid TypeScript program. Renaming `.js` to `.ts`
gives you working TypeScript that simply uses none of the new features. Note that `strict`
mode can produce errors on existing JavaScript — the code is still valid TypeScript, it just
fails the stricter check.

**What is static type checking?**
Verifying types by analysing source code without executing it. The opposite is dynamic
checking, which is what JavaScript does at the moment a line runs.

**What is the difference between a type annotation and type inference?**
An annotation is a type you write explicitly (`const x: number = 5`). Inference is TypeScript
deducing it from the value (`const x = 5`). Both produce the same type. Annotate function
parameters, since there is nothing to infer from; let inference handle initialised variables.

**What happens when TypeScript compiles?**
Parse, type-check, then emit. Emit strips all type syntax and downlevels to the configured
`target`. Checking and emitting are independent — by default `tsc` writes JavaScript even when
errors are reported, unless `noEmitOnError` is set.

**What is type erasure?**
Removing all type information during compilation. Annotations, interfaces, type aliases,
generics and `as` assertions produce no JavaScript at all. It is why types cost nothing at
runtime and why they cannot protect you at runtime.

**Does TypeScript exist at runtime? Does it provide runtime type safety?**
No to both. The running program is plain JavaScript with no type information. A clean build
does not prevent a crash on malformed data — which is exactly what happens with API responses
and `JSON.parse`. Runtime safety requires explicit validation.

**Which TypeScript features survive compilation?**
Only ones that are real JavaScript: classes, `enum`, and values you wrote. Purely type-level
constructs — interfaces, type aliases, annotations, generic parameters, access modifiers —
vanish entirely.

**What are TypeScript's limitations?**
No runtime safety; a required build step; a learning curve; `any` silently disables checking;
third-party type definitions can be inaccurate; type checking adds time on large codebases.

**How do you run TypeScript in Node.js?**
Compile with `tsc` then run the output; or use `tsx` / `ts-node` to compile in memory; or use
Node's native type stripping (`--experimental-strip-types` on 22.6+, default from 23.6). The
in-memory and native options **do not type check** — run `tsc --noEmit` alongside them.

**How does TypeScript reach a browser?**
It is compiled to JavaScript first, normally by a bundler like Vite or Next.js using esbuild or
SWC. Those strip types without checking them, so type checking stays a separate `tsc --noEmit`
step in CI.

**Why would a project run `tsc --noEmit` if the bundler already handles TypeScript?**
Because the bundler only strips types. `--noEmit` runs the real check and produces no output
files — the standard way to validate types in CI.

**If TypeScript compiles to JavaScript, why not just write JavaScript?**
Because the value is in the checking, not the output. The compiler catches a class of bug
before the code runs, and the type information powers editor tooling across a whole codebase.
On anything beyond a small script, that pays for the build step.

## 8. Practice Questions

Attempt everything before reading section 11.

### Conceptual

1. In one sentence each, define *compile time* and *runtime*.
2. Why can TypeScript not validate an API response at runtime?
3. Give one case where you should annotate and one where you should not.
4. Why does a fast dev server not catch type errors?
5. Name three TypeScript constructs that produce no JavaScript at all.

### Predict the output

**Q6**

```ts
const total: number = 10;
console.log(typeof total);
```

**Q7**

```ts
const value = JSON.parse('"hello"') as number;
console.log(typeof value);
```

**Q8**

```ts
let count = 5;
count = 10;
console.log(count);
```

**Q9** — what JavaScript does this emit?

```ts
function greet(name: string): string {
  return `Hi, ${name}`;
}
```

### Fix the error

**Q10**

```ts
const price: number = '499';
```

**Q11**

```ts
function multiply(a: number, b) {
  return a * b;
}
```

**Q12**

```ts
function getYear(): string {
  return 2026;
}
```

### Coding exercises

**Q13** — Write `formatPrice` taking `amount: number` and `currency: string`, returning a
string like `₹499`. Annotate everything.

**Q14** — Write `isAdult` taking `age: number` and returning a boolean. Do not annotate the
return type; confirm by hovering that TypeScript inferred `boolean`.

**Q15** — Write a file that type-checks cleanly but throws at runtime. Explain in a comment
which line the compiler trusted and why it was wrong.

## 9. Summary

- TypeScript is JavaScript plus a type layer, checked before running and removed afterwards.
- **Static** checking means analysis without execution.
- **Annotations** are types you write; **inference** is types TypeScript deduces. Same result.
- Annotate parameters. Let inference handle initialised variables.
- `const` infers a literal type; `let` widens.
- Compilation is parse → type-check → emit. Emit strips types and downlevels.
- Checking and emitting are independent; `tsc` emits on errors unless told otherwise.
- **Type erasure**: nothing type-level survives into the JavaScript.
- Therefore **no runtime type safety**. External data must be validated.
- Node needs `tsc`, `tsx`, or native stripping. Browsers need a bundler.
- Fast tools skip type checking. Run `tsc --noEmit` separately.

The one line to remember: **TypeScript checks your code, not your data.**

## 10. Solutions

Attempt section 8 first.

**1.** Compile time is while `tsc` reads and checks your source, before anything executes.
Runtime is while Node or the browser executes the emitted JavaScript.

**2.** Because types are erased during compilation. At the moment the response arrives there is
no type information left to compare it against — the running program is plain JavaScript.

**3.** Annotate function parameters: there is no value to infer from. Do not annotate a variable
initialised with a literal (`const city = 'Delhi'`): inference already produces the exact type.

**4.** Tools like `tsx`, esbuild, SWC and Node's native stripping only remove type syntax. They
never run the checker, which is what makes them fast.

**5.** Any three of: type annotations, `interface`, `type` aliases, generic type parameters,
`as` assertions, `private` / `public` / `protected` / `readonly` modifiers.

**6.** `number` — correct, but for a JavaScript reason. `typeof` reports the runtime type of the
value `10`. It is not reading the annotation; the annotation no longer exists.

**7.** `string`. `JSON.parse('"hello"')` produces the string `"hello"` at runtime. The
`as number` assertion changed what the compiler believed and nothing about the actual value.
This is the module's core lesson in two lines.

**8.** `10`. Because `count` is declared with `let`, its inferred type widens from the literal
`5` to `number`, so assigning `10` is allowed. Had it been `const`, the type would be the
literal `5` — and reassignment would be a JavaScript error anyway.

**9.**

```js
function greet(name) {
    return `Hi, ${name}`;
}
```

The parameter annotation and return type are gone; the body is unchanged.

**10.** The annotation says `number` but the value is a string (TS2322). Either fix the value:

```ts
const price: number = 499;
```

or convert it, if a string genuinely is what you start with:

```ts
const price: number = Number('499');
```

**11.** `b` has no annotation, so under `strict` it is an implicit `any` (TS7006).

```ts
function multiply(a: number, b: number) {
  return a * b;
}
```

**12.** The declared return type is `string` but a number is returned (TS2322).

```ts
function getYear(): number {
  return 2026;
}
// or
function getYear(): string {
  return '2026';
}
```

**13.**

```ts
function formatPrice(amount: number, currency: string): string {
  return `${currency}${amount}`;
}

console.log(formatPrice(499, '₹')); // ₹499
```

**14.**

```ts
function isAdult(age: number) {
  return age >= 18;
}
```

Hovering `isAdult` shows `(age: number) => boolean`. The return type was inferred from the
comparison, which is why annotating it would add nothing.

**15.** One valid answer:

```ts
const parsed = JSON.parse('null') as { name: string };

// The compiler trusted this line because `as` told it to stop checking.
// At runtime `parsed` is null, so reading `.name` throws.
console.log(parsed.name);
```

Any example using `as` or `any` to make a false claim about external data is correct. The
explanation must identify the assertion as the point where checking was abandoned.

## 11. Official References

- [TypeScript Handbook — Introduction](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)
- [The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [tsc CLI Options](https://www.typescriptlang.org/docs/handbook/compiler-options.html)
- [Node.js — Running TypeScript](https://nodejs.org/api/typescript.html)
