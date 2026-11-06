# Roadmap

The learning sequence for this handbook, plus a checklist for every module.

Modules are written **one at a time**. A module moves from *Planned* to *Written* only after
its README and examples exist, have been reviewed for accuracy, and have been taught
interactively.

## Progress

| # | Module | Status |
|---|---|---|
| — | Repository setup | ✅ Done |
| 01 | Fundamentals | ✅ Written |
| 02 | Basic Types | ✅ Written |
| 03 | Objects and Interfaces | ⬜ Planned |
| 04 | Functions | ⬜ Planned |
| 05 | Arrays and Tuples | ⬜ Planned |
| 06 | Union and Narrowing | ⬜ Planned |
| 07 | Type Aliases and Interfaces | ⬜ Planned |
| 08 | Classes and OOP | ⬜ Planned |
| 09 | Generics | ⬜ Planned |
| 10 | Utility Types | ⬜ Planned |
| 11 | Modules and Imports | ⬜ Planned |
| 12 | TypeScript with JavaScript | ⬜ Planned |
| 13 | Async and API Types | ⬜ Planned |
| 14 | Configuration and Compilation | ⬜ Planned |
| 15 | Interview Questions | ⬜ Planned |
| 16 | Mini Projects | ⬜ Planned |

Status key: ⬜ Planned · 🟨 In progress · ✅ Written

## Learning Phases

The sixteen modules fall into five natural phases. Useful if you want a sense of how far along
you are rather than just which folder is next.

**Phase 1 — Foundations (01–02)**
How TypeScript works at all, and the basic type vocabulary. Nothing here is hard; everything
here is assumed later.

**Phase 2 — Describing Data (03–05)**
Objects, functions, arrays, tuples. After this phase you can type most everyday JavaScript.

**Phase 3 — Type Logic (06–07)**
Unions and narrowing — the first point where TypeScript does something JavaScript cannot. Then
naming and composing types.

**Phase 4 — Reusable and Real-World Types (08–13)**
Classes, generics, utility types, modules, interop with plain JavaScript, and async/API data.
This is the phase that maps directly onto React and Node work.

**Phase 5 — Tooling and Consolidation (14–16)**
Compiler configuration, the interview handbook, and projects to build yourself.

## Module Checklists

Tick items as you complete them. Each module is finished when every box is ticked.

### 01 — Fundamentals

- [ ] Explain what TypeScript is and why it exists
- [ ] State the differences between JavaScript and TypeScript
- [ ] List real advantages and real limitations
- [ ] Explain static type checking
- [ ] Write type annotations
- [ ] Predict what TypeScript infers without annotations
- [ ] Explain what type checking does and does not catch
- [ ] Install TypeScript and run the compiler
- [ ] Create and compile a `.ts` file
- [ ] Describe what happens during compilation
- [ ] Describe what happens at runtime, and why types are absent
- [ ] Explain how TypeScript runs under Node.js
- [ ] Explain how TypeScript reaches a browser
- [ ] Describe a normal TypeScript development workflow
- [ ] Run every example in `examples/`
- [ ] Answer the module's interview questions out loud
- [ ] Complete the practice questions

### 02 — Basic Types

- [ ] Use `string`, `number`, `boolean`
- [ ] Type arrays
- [ ] Explain `any` and why it defeats type checking
- [ ] Explain `unknown` and how it differs from `any`
- [ ] Use `void`
- [ ] Explain `never`
- [ ] Handle `null` and `undefined` under `strictNullChecks`
- [ ] Decide when to annotate and when to rely on inference
- [ ] Use literal types
- [ ] Explain type compatibility
- [ ] Read and fix basic type errors
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 03 — Objects and Interfaces

- [ ] Write object type annotations
- [ ] Use optional properties
- [ ] Use `readonly` properties
- [ ] Type nested objects
- [ ] Declare interfaces
- [ ] Extend an interface
- [ ] Compose interfaces
- [ ] Explain structural typing
- [ ] Type a realistic user, product, event, and API payload
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 04 — Functions

- [ ] Type parameters and return values
- [ ] Use optional parameters
- [ ] Use default parameters
- [ ] Use rest parameters
- [ ] Type arrow functions
- [ ] Write function type expressions
- [ ] Write call signatures
- [ ] Type callbacks
- [ ] Write function overloads
- [ ] Use `void` as a return type correctly
- [ ] Use `never` as a return type correctly
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 05 — Arrays and Tuples

- [ ] Type arrays both ways (`T[]` and `Array<T>`)
- [ ] Type arrays of objects
- [ ] Keep types through `map`, `filter`, `reduce`
- [ ] Use readonly arrays
- [ ] Declare tuples
- [ ] Use optional tuple elements
- [ ] Use rest elements in tuples
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 06 — Union and Narrowing

- [ ] Declare union types
- [ ] Combine literal types into a union
- [ ] Narrow with `typeof`
- [ ] Narrow by equality
- [ ] Narrow by truthiness, and name the pitfall
- [ ] Narrow with `in`
- [ ] Narrow with `instanceof`
- [ ] Write a type predicate
- [ ] Write a custom type guard
- [ ] Build a discriminated union
- [ ] Enforce exhaustiveness with `never`
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 07 — Type Aliases and Interfaces

- [ ] Declare type aliases
- [ ] State the real differences between `type` and `interface`
- [ ] Extend interfaces
- [ ] Use intersection types
- [ ] Compose types from smaller types
- [ ] Explain declaration merging
- [ ] Give a defensible rule for choosing between the two
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 08 — Classes and OOP

- [ ] Declare classes with typed properties
- [ ] Type constructors
- [ ] Use `public`, `private`, `protected`
- [ ] Use `readonly` on class properties
- [ ] Say which modifiers exist at runtime and which do not
- [ ] Use inheritance
- [ ] Write an abstract class
- [ ] Use `implements`
- [ ] Use static members
- [ ] Use parameter properties
- [ ] Write getters and setters
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 09 — Generics

- [ ] Explain what a generic is in plain language
- [ ] Explain the problem generics solve
- [ ] Write a generic function
- [ ] Write a generic interface
- [ ] Write a generic type alias
- [ ] Write a generic class
- [ ] Apply a constraint with `extends`
- [ ] Use `keyof`
- [ ] Use multiple type parameters
- [ ] Use a default type parameter
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 10 — Utility Types

- [ ] `Partial` and `Required`
- [ ] `Readonly`
- [ ] `Pick` and `Omit`
- [ ] `Record`
- [ ] `Exclude` and `Extract`
- [ ] `NonNullable`
- [ ] `Parameters` and `ReturnType`
- [ ] `Awaited`
- [ ] Explain how these relate to generics and `keyof`
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 11 — Modules and Imports

- [ ] Export and import values
- [ ] Export and import types
- [ ] Use type-only imports and say why they matter
- [ ] Use named exports
- [ ] Use default exports
- [ ] Organise a multi-file project
- [ ] Explain module resolution at a practical level
- [ ] Explain CommonJS vs ES modules
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 12 — TypeScript with JavaScript

- [ ] Adopt TypeScript gradually in an existing project
- [ ] Mix `.js` and `.ts` files
- [ ] Add types with JSDoc
- [ ] Read a declaration file
- [ ] Write a simple `.d.ts`
- [ ] Type an untyped external library
- [ ] Install and use an `@types` package
- [ ] Describe a migration strategy
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 13 — Async and API Types

- [ ] Type a `Promise`
- [ ] Type an `async` function
- [ ] Type the result of `await`
- [ ] Type an API response
- [ ] Type request data
- [ ] Type errors in a `catch` block
- [ ] Handle optional response fields
- [ ] Treat external data as `unknown` and validate it
- [ ] Transform data without losing type safety
- [ ] Explain why an interface is a claim about API data, not a guarantee
- [ ] Write typed `fetch` calls for React and for Node
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 14 — Configuration and Compilation

- [ ] Explain what `tsc` does
- [ ] Read a `tsconfig.json` option by option
- [ ] `target`
- [ ] `module`
- [ ] `strict` and `strictNullChecks`
- [ ] `noEmit`
- [ ] `rootDir` and `outDir`
- [ ] `include` and `exclude`
- [ ] Use source maps
- [ ] Use watch mode
- [ ] Distinguish type checking from transpilation
- [ ] Inspect the emitted JavaScript
- [ ] Explain how Node.js runs TypeScript
- [ ] Explain how Vite handles TypeScript, and what it skips
- [ ] Describe a development workflow and a production workflow
- [ ] Run every example
- [ ] Answer the interview questions
- [ ] Complete the practice questions

### 15 — Interview Questions

- [ ] Beginner questions
- [ ] Intermediate questions
- [ ] Conceptual questions
- [ ] Output prediction questions
- [ ] Error identification questions
- [ ] Practical coding questions
- [ ] JavaScript vs TypeScript comparisons
- [ ] Common mistakes
- [ ] Real-world application questions
- [ ] Able to answer each topic out loud, unprompted

### 16 — Mini Projects

- [ ] Expense tracker
- [ ] Event booking system
- [ ] Task manager
- [ ] Product filtering system
- [ ] API data explorer

## Workflow Per Module

The same steps every time:

1. Identify the module number and name.
2. Explain its learning objectives.
3. Check its prerequisites are met.
4. Identify the important concepts.
5. Write its `README.md`.
6. Write its practical examples.
7. Review for missing concepts.
8. Verify the code type-checks and the stated output is correct.
9. Walk through the completed files.
10. Hand over the learning checklist.
11. Teach interactively, one concept at a time, with exercises.
12. Wait for confirmation before starting the next module.

Nothing is committed automatically — a commit message is suggested and the commit waits for
approval.

## Reference

[TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
