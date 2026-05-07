//Problem 1:
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => num % 2 === 0);
};
const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);

//Problem 2:
const reverseString = (string: string): string => {
  return string.split("").reverse().join("");
};
const reversed = reverseString("typescript");

//Problem 3:
type StringOrNumber = string | number;
const checkType = (value: StringOrNumber): "String" | "Number" => {
  if (typeof value === "string") {
    return "String";
  }
  return "Number";
};
const result1 = checkType("Hello");
const result2 = checkType(42);

//Problem 4:
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};
const user = { id: 1, name: "John Doe", age: 21 };
const userName = getProperty(user, "name");

//Problem 5:
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
  return { ...book, isRead: true };
};
const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
const updatedBook = toggleReadStatus(myBook);

//Problem 6:
class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}
const student = new Student("Alice", 20, "A");

//Problem 7:
const getIntersection = (array1: number[], array2: number[]): number[] => {
  return array1.filter((element) => array2.includes(element));
};
const intersection = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
