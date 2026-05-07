# B7A1 — Assignment: Advanced Problem Solving with TypeScript & OOP

**Mission:** Be A TypeScript Technocrat

## Overview

This assignment covers core TypeScript concepts through hands-on coding problems and reflective blog posts.

## Files

| File | Description |
|------|-------------|
| [solutions.ts](solutions.ts) | TypeScript solutions to all 7 problems |
| [blog-1.md](blog-1.md) | Blog: `any` vs `unknown` and type narrowing |
| [blog-2.md](blog-2.md) | Blog: Generics and reusable typed code |

## Problems Solved

1. **Filter Even Numbers** — array filtering with typed parameters
2. **Reverse String** — string manipulation with strict types
3. **Type Checking** — union types (`string | number`) and `typeof` narrowing
4. **Generic `getProperty`** — generics with `keyof` constraints (`<T, K extends keyof T>`)
5. **Toggle Read Status** — interfaces and intersection types (`Book & { isRead: boolean }`)
6. **Class Inheritance** — `Person` base class extended by `Student`
7. **Array Intersection** — finding common elements between two number arrays

## Key Concepts Covered

- **Union types** and type narrowing with `typeof` / `instanceof`
- **Generics** for writing reusable, type-safe functions
- **Interfaces** and intersection types
- **Class inheritance** with `extends` and `super`
- Avoiding `any` in favour of `unknown` with proper type guards
