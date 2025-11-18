 # TypeScript: Union এবং Intersection Types উদাহরণসহ ব্যাখ্যা

আমরা হয়তো অনেকেই TypeScript–এ Union ( | ) এবং Intersection ( & ) ইউজ করে থাকি কিন্তু প্রকৃতপক্ষে এর অর্থ বুঝি না ।অর্থাৎ না বুঝেই ব্যবহার করে থাকি আজকের ব্লগে আমরা TypeScript–এর এই Union এবং Intersection সম্পর্কে জানব ও উদাহরণসহ ব্যবহার সম্পর্কে বোঝার চেষ্টা করব ।

সাধারণত আমরা TypeScript–এর Data Type আরও নির্ভুলভাবে নিয়ন্ত্রণ করার জন্য Union এবং Intersection দুটি গুরুত্বপূর্ণ টাইপ সিস্টেম ব্যবহার করে থাকি । যাতে করে আমরা আমাদের ডেটাকে আরও নির্দিষ্ট ও অর্থবহভাবে ডিফাইন করতে সাহায্য করে।

## Union Type ( | ) — "এটা অথবা ওটা"
Union মানে হলো একটা Variable একাধিক টাইপের যেকোনো একটা হতে পারে।

যেমন ধরো,মেজবাহ নামের এক ভাই  ঝংকার মাহবুব নামের আর এক ভাইয়ের কাছ থেকে টাকা ধার নিছে । এখন ঝংকার ভাই মেজবাহ ভাইয়ের কাছ থেকে টাকা ফেরত চাচ্ছে । তাহলে মেজবাহ  ভাই কিভাবে টাকা ফেরত দেবে ? “ হয় ক্যাশে না হয় বিকাশে ’’ তাই না ?মেজবাহ  ভাই তো আর দুই জায়গায় টাকা দিবে না । হয় দিবে হয় ক্যাশ না হয় বিকাশ । 
TypeScript–এ Union ঠিক এই ভাবেই কাজ করে,হয় এইটা না হয় ওইটা ।

কোড করে উদাহরণ দিলে এইভাবে দেওয়া যায় :
```ts
type Payment = "cash" | "bkash" ;

function takePayment(method: Payment) {
  console.log(`ঝংকার ভাই দেখেন ${method} টাকা পাঠাইছি`);
}

takePayment("cash");
takePayment("bkash");
```
এখানে Payment টাইপ হলো cash অথবা bkash — যেকোনোটা । অন্য কিছু দিলে বিরাট বড় একটা ফাটাফাটি হইবো !


## Intersection Type ( & ) — "আমার সব লাগবে ভাই"
Intersection মানে হলো দুটো টাইপের সব Property একসাথে থাকবে।

ধরো তোমার কোন আসিফ ভাই বিয়ে করবে তার জন্য পাত্রী খুজতেছে । এখন তার মতে পাত্রী দ্বীনদার হওয়া লাগবে আবার দেখতে ক্যাটরিনা কাইফের মত হওয়া লাগবে । মানে দুইটাই চাই একটা হলে হবে না । “দ্বীনদার ক্যাটরিনা কাইফ” । মানে  দুটোরই intersection ।

কোড করে উদাহরণ দিলে এইভাবে দেওয়া যায় : 
```ts
type Looks = {
  looks: "🔥Katrina Kaif ";
};

type Character = {
  char: "Mashallah ";
};

type IdealBou = Looks & Character ;

const candidate: IdealBou = {
  looks: "🔥 Katrina Kaif ",
  char: "Mashallah ",
};

console.log(candidate);
```

এখানে IdealBou হতে হলে looks + char→ দুটোই থাকতে হবে, নইলে reject 🙅‍♂️
এটাই Intersection!

# 2

# Interface vs Type — TypeScript-এ আসলে পার্থক্যটা কী?

TypeScript শেখার সময় একটা জিনিস সবাইকে কনফিউজ করে:
Interface আর Type—দুটোই তো প্রায় একই রকম! তাহলে কেন দুইটা? 🤔

চলো একদম সহজ, নরমাল, দৈনন্দিন জীবনের উদাহরণ দিয়ে বুঝি।
1. ব্যবহার (Usage) : Interface মূলত Object এর কাঠামো (structure) বর্ণনা করতে ব্যবহার করা হয়।
```ts
interface User {
  name: string;
  age: number;
}

```
Type আরও versatile — object, union, tuple সহ সবকিছুই define করতে পারে।

```ts
type User = {
  name: string;
  age: number;
};
type Status = "online" | "offline";
type Point = [number, number];

```
Interface = object-এর জন্য বেশি ব্যবহৃত ; Type = all-in-one সুপারস্টার ⭐

2. Extending (মানে, বাড়ানো) : Interface সহজেই extend করা যায়।

```ts

interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}

```
Type-ও extend করা যায়, কিন্তু syntax আলাদা:

```ts
type Person = { name: string; };

type Employee = Person & { salary: number };

```
3. Declaration Merging : Interface merge হতে পারে।
মানে একই নামে বারবার লিখলেও একসাথে যোগ হয়ে যায়।

```ts
interface Car {
  brand: string;
}

interface Car {
  speed: number;
}

const myCar: Car = {
  brand: "BMW",
  speed: 200,
};

```
Type কখনো merge হতে পারে না।

```ts
type Car = { brand: string };
type Car = { speed: number }; // ❌ Error

```