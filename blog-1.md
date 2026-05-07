# Why `any` is a Type Safety Hole and `unknown` is the Safer Choice

## Introduction

One of the things I frequently did when I first started learning TypeScript was to use `any` anytime I wasn't sure about a type. The code compiled, TypeScript stopped complaining, and everything appeared to be in order. It seemed like a straightforward fix. However, the more I studied, the more I understood that `any` essentially tells TypeScript to stop working. It disables all type checking for that value, which is rather contrary to the original purpose of TypeScript.

This blog discusses the dangers of using `any`, the advantages of using `unknown` when you truly don't know a type, and how **type narrowing** can assist you deal with values that might be more than one type.

---

## The Problem with `any`

When you type something as `any`, TypeScript just... trusts you completely. It won't check if you're calling methods that don't exist, accessing wrong properties, or doing anything else that could blow up at runtime.

```typescript
let data: any = "shafi";
console.log(data.toUpperCase()); // fine
data = 30;
console.log(data.toUpperCase()); // TypeScript says nothing — but this crashes at runtime!
```

That second line will throw a runtime error because numbers don't have `toUpperCase`. TypeScript knew `data` was `30` but said nothing because we said `any`. The whole point of TypeScript is to catch these things *before* they run, and `any` breaks that.

---

## Why `unknown` is Safer

`unknown` is like `any` in that it accepts any value — but the key difference is you **can't do anything with it** until you prove what type it actually is. TypeScript forces you to check first.

```typescript
let data: unknown = "typescript";

// This won't compile:
// console.log(data.toUpperCase()); // Error!

// You have to check first:
if (typeof data === "string") {
  console.log(data.toUpperCase()); // Now TypeScript is happy
}
```

This is so much better. If the data comes from an API response or some external source where you're not 100% sure what you'll get, `unknown` forces you to handle it properly before using it.

---

## Type Narrowing

Type narrowing is the process of making TypeScript understand more specifically what type something is, usually inside an `if` block or a similar check. When you use `typeof`, `instanceof`, or just compare values, TypeScript "narrows down" the possible types.

When I was working through the exercises for this assignment, Problem 3 was a good example of this. I had a union type `StringOrNumber` and needed to return which type the value was:

```typescript
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): "String" | "Number" => {
  if (typeof value === "string") {
    return "String";
  }
  return "Number";
};

const result1 = checkType("Hello"); 
const result2 = checkType(42);      
```

Inside the `if` block, TypeScript knows `value` is definitely a `string`. After that block, it knows it must be a `number` (since those are the only two options in the union). That's narrowing happening automatically based on the check we wrote.

You can also narrow with `instanceof` when working with classes:

```typescript
class Cat {
  meow() { return "Meow!"; }
}
class Dog {
  bark() { return "Woof!"; }
}

const makeSound = (animal: Cat | Dog) => {
  if (animal instanceof Cat) {
    return animal.meow(); 
  }
  return animal.bark(); 
};
```

## Conclusion

I think the reason a lot of beginners reach for `any` is the same reason I did — it makes the error go away fast. But it's really just hiding the problem. `unknown` is the honest version: it admits you don't know the type yet, but it makes sure you figure it out before doing anything with it. Combined with type narrowing, it gives you a clean way to handle data that could be multiple types without sacrificing type safety. After learning this, I've been trying to avoid `any` in my code and use `unknown` + proper checks instead.
