# How Generics Help You Write Reusable, Strictly Typed Code in TypeScript

## Introduction

Writing the same logic again with various types feels incorrect, which is one of the first problems I noticed when learning TypeScript. For example, should I really code separate versions for strings, numbers, and custom objects if I have a function that retrieves a value from an object? Generics can help with it. With generics, you may write a function or component once and have it work with any type while maintaining complete type safety. Clean, reusable code—no type casting tricks, no `any`.

---

## The Problem Without Generics

Let's say I want a basic function that pulls the first item from an array. Without generics, I would have to either write a distinct function for each type I care about or use `any`, which is bad:

```typescript
const getFirstNumber = (arr: number[]): number => arr[0];
const getFirstString = (arr: string[]): string => arr[0];
// and so on...
```

This is repetitive and annoying to maintain. If the logic inside changes I'd have to update every version.

---

## Generics to the Rescue

With a generic, I write it once and TypeScript figures out the type based on what I pass in:

```typescript
const getFirst = <T>(arr: T[]): T => arr[0];

const firstNum = getFirst([1, 2, 3]);       // TypeScript knows: number
const firstStr = getFirst(["a", "b", "c"]); // TypeScript knows: string
```

The `T` is a **type parameter** — a placeholder that gets filled in automatically when you call the function. TypeScript infers it from the argument, so I don't even have to specify `<number>` or `<string>` manually most of the time.

---

## A Real Example from the Assignment

Problem 4 in this assignment was actually a really nice example of generics in action. The task was to write a `getProperty` function that takes an object and a key, and returns the value at that key. The tricky part is that the key has to be a valid key of the object — you can't just pass any random string.

This is what I came up with:

```typescript
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};

const user = { id: 1, name: "John Doe", age: 21 };
const userName = getProperty(user, "name"); // TypeScript knows this is a string
```

There's a lot going on here but it makes sense when you break it down:

- `T` is the type of the object being passed in
- `K extends keyof T` means `K` can only be one of the actual keys of `T` — so you can't pass `"email"` if the object doesn't have that field
- The return type `T[K]` means "the type of `obj[key]`" — so if you access `.name` on a `user`, TypeScript knows you're getting a `string` back

If I tried `getProperty(user, "email")`, TypeScript would give me an error because `"email"` isn't a key on `user`. That kind of precision is just not possible with `any` or even plain `object` types.

---

## Generics with Interfaces

Generics aren't just for functions — you can use them with interfaces too. A common example is something like a wrapper type for API responses:

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

const userResponse: ApiResponse<{ name: string; age: number }> = {
  data: { name: "Alice", age: 20 },
  status: 200,
  message: "OK",
};
```

Now `ApiResponse` works for any data shape. You define it once, and use it with whatever type your API returns. Without generics you'd need a separate interface for every possible response type.

---

## Constraints on Generics

Sometimes you want to accept any type but still need it to have certain properties. You can add constraints with `extends`:

```typescript
const printName = <T extends { name: string }>(item: T): void => {
  console.log(item.name);
};

printName({ name: "Alice", age: 20 }); // works
printName({ id: 1 }); // Error! No 'name' property
```

This is powerful because the function is still generic — it accepts any type — but TypeScript guarantees the `.name` property exists before you try to use it.

---

## Conclusion

Generics were a bit confusing when I first saw the `<T>` syntax, but once I understood that `T` is just a placeholder for "whatever type you pass in," things clicked. The real value is that you get reusability *without* giving up type safety. You write the logic once, TypeScript handles the types, and you don't end up with ten slightly different versions of the same function. After doing Problem 4 in this assignment, I actually feel like I understand why generics exist — they're not just a fancy feature, they're kind of essential for writing TypeScript that scales.
