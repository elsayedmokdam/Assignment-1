
## 1. `forEach` vs `for...of`

Both are used for iteration, but they differ in purpose and behavior.

|                          | `forEach`                                                | `for...of`                                       |
| ------------------------ | -------------------------------------------------------- | ------------------------------------------------ |
| **Applies to**           | Arrays only                                              | Any iterable (arrays, strings, maps, sets, etc.) |
| **Execution**            | Concurrent-style / doesn't wait for async operations     | Sequential — runs one iteration after another    |
| **Async/await support**  | ❌ Does not pause for `async`/`await` inside the callback | ✅ Works correctly with `async`/`await`           |
| **`break` / `continue`** | ❌ Not supported                                          | ✅ Supported                                      |

**Key takeaway:** Use `for...of` when you need to `await` inside a loop or need to `break`/`continue`. Use `forEach` for simple, synchronous array iteration.

---

## 2. Hoisting and the Temporal Dead Zone (TDZ)

**Hoisting** is JavaScript's behavior of moving variable and function *declarations* to the top of their scope during the compile phase, before the code actually executes.

**TDZ (Temporal Dead Zone)** is the period between the start of a scope and the point where a variable is actually declared/initialized. Accessing a variable while it's in the TDZ throws a `ReferenceError`.

Behavior differs depending on the declaration keyword:

| Keyword | Hoisted? | Initial Value | TDZ? |
| ------- | -------- | ------------- | ---- |
| `var`   | Yes      | `undefined`   | No   |
| `let`   | Yes      | Uninitialized | Yes  |
| `const` | Yes      | Uninitialized | Yes  |

### Examples

```js
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 10;

console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 10;
```

---

## 3. `==` vs `===`

| Operator | Name            | Behavior                                                     |
| -------- | --------------- | ------------------------------------------------------------ |
| `==`     | Loose equality  | Compares **values only**, performing type coercion if needed |
| `===`    | Strict equality | Compares **both value and type**, no coercion                |

---

## 4. `try...catch`

Used to handle errors gracefully without crashing the program.

```js
try {
  // code that might throw an error
} catch (error) {
  // code to handle the error
}
```

**Why it matters for async operations:** In asynchronous code, unhandled errors can crash the app or fail silently. Wrapping `await` calls in `try...catch` lets you catch and handle errors from asynchronous operations (e.g., failed API calls) gracefully, preventing the application from crashing.

---

## 5. Type Conversion vs Type Coercion

Both describe converting a value from one data type to another — the difference lies in *how* the conversion happens.

|                  | Type Conversion (Type Casting) | Type Coercion                        |
| ---------------- | ------------------------------ | ------------------------------------ |
| **Definition**   | Explicit conversion            | Implicit conversion                  |
| **Performed by** | The developer, manually        | The JavaScript engine, automatically |

### Examples

```js
let a = 10;
let b = "20";

console.log(a + +b);  // 30   → manual conversion (unary + converts "20" to a number)
console.log(a + b);   // 1020 → automatic coercion (a is converted to a string)
```
