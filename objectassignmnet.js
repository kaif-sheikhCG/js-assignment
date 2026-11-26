// Section 1
const book = { title: "JavaScript Basics", author: "John Doe", pages: 320 };
const info = { text: "Hello", num: 42, flag: true };
const person = { name: "Asha", age: 25, isStudent: false, hobbies: ["reading", "music"], address: { city: "Pune", pin: 411001 } };
const all = { name: "Ravi", age: 30, active: true, skills: ["JS", "CSS"], company: { name: "TechCorp" }, greet() { return "Hi"; } };
const student1 = { name: "Priya", greet() { return `Hello, ${this.name}!`; } };
console.log(student1.greet());

// Section 2
const user = { name: "Rahul", age: 20, city: "Delhi" };
const product = { name: "Laptop", price: 55000, available: true };
// Objects group related data under one name, making code shorter and easier to manage.
const studentDetails = { name: "Meera", age: 19, course: "CS" };
const bookDetails = { title: "Dune", author: "Herbert", pages: 412 };
const brand = "Toyota", model = "Camry", year = 2022, color = "White", price = 2500000;
const car = { brand, model, year, color, price };

// Section 3
const student = { name: "Ankit", age: 21, marks: 85 };
const obj = new Object();
obj.a = 1;
obj.b = 2;
obj.c = 3;
console.log(obj);
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}
const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda", "City");
const emp1 = { name: "Sita", salary: 50000 };
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}
const emp2 = new Employee("Sita", 50000);
function Student(name, marks) {
  this.name = name;
  this.marks = marks;
}
const students3 = [new Student("A", 70), new Student("B", 80), new Student("C", 90)];

// Section 4
const s1 = { name: "Meera", age: 19 };
console.log(s1.name, s1.age);
const s2 = { "full name": "Kiran Rao" };
console.log(s2["full name"]);
const key4 = "city";
const p = { city: "Mumbai" };
console.log(p[key4]);
const five4 = { a: 1, b: "two", c: true, d: [1, 2], e: null };
console.log(five4.a, five4.b, five4.c, five4.d, five4.e);
console.log(five4["a"], five4["b"], five4["c"], five4["d"], five4["e"]);
const k = "name";
const user4 = { name: "Sara" };
console.log(user4.k);  // wrong: looks for property "k"
console.log(user4[k]); // correct

// Section 5
const car5 = { brand: "BMW", model: "X5" };
car5.year = 2023;
console.log(car5);
const o1 = { a: 1 };
o1["favourite color"] = "blue";
console.log(o1);
const e = {};
e.a = 1;
e.b = 2;
e.c = 3;
e.d = 4;
const s5 = { name: "Arjun" };
s5.age = 20;
s5["roll no"] = 101;
console.log(s5);
const o2 = {};
o2.x = 10;
o2["y"] = 20;
o2.z = 30;
o2["final value"] = 40;

// Section 6
const st = { name: "Neha", age: 18 };
st.age = 19;
console.log(st);
const pr = { name: "Tom", score: 50 };
pr.name = "Tim";
pr["score"] = 90;
console.log(pr);
const o6 = { a: 1, b: 2 };
console.log(o6);
o6.a = 10;
o6.b = 20;
console.log(o6);
const v = { value: 100 };
console.log(typeof v.value);
v.value = "one hundred";
console.log(typeof v.value, v.value);
const person6 = { name: "", age: 0 };
person6.name = prompt("New name:");
person6.age = Number(prompt("New age:"));
console.log(person6);

// Section 7
const s7 = { name: "Ali", age: 20, grade: "A" };
delete s7.grade;
console.log(s7);
const o7 = { a: 1 };
console.log(delete o7.zzz); // true, nothing removed
console.log(o7);
const four = { a: 1, b: 2, c: 3, d: 4 };
delete four.a;
delete four.c;
console.log(four);
const o7b = { a: 1, b: 2 };
if ("b" in o7b) delete o7b.b;
console.log(o7b);
const x = { x: 5 };
delete x.x;
console.log(x.x); // undefined, no error

// Section 8
const s8 = { name: "Lisa", scores: [90, 85, 77] };
const o8 = { name: "Ravi", address: { city: "Chennai", zip: 600001 } };
const product8 = {
  name: "Shirt",
  colors: ["Red", "Blue"],
  manufacturer: { name: "FabCo", country: "India" }
};
const rect = {
  width: 5,
  height: 4,
  info() { return `Area of ${this.width}x${this.height}`; }
};
console.log(rect.info());
const mix = {
  name: "Maya",
  score: 88,
  tags: ["a", "b"],
  meta: { year: 2026 },
  describe() { return `${this.name} scored ${this.score}`; }
};
console.log(mix.describe());
console.log(mix.tags, mix.meta.year);

// Section 9
const m = { msg() { console.log("Hello from method!"); } };
m.msg();
const p9 = { name: "Dev", show() { console.log(this.name); } };
p9.show();
const student9 = {
  name: "Sam",
  marks: 72,
  getDetails() { return { name: this.name, marks: this.marks }; }
};
console.log(student9.getDetails());
const s9 = { name: "Riya", marks: 35, hasPassed() { return this.marks >= 40; } };
console.log(s9.hasPassed());
const person9 = {
  first: "Amit",
  last: "Shah",
  age: 17,
  fullName() { return `${this.first} ${this.last}`; },
  isAdult() { return this.age >= 18; }
};
console.log(person9.fullName(), person9.isAdult());

// Section 10
const o10 = { a: 1, b: 2, c: 3 };
for (const key in o10) console.log(key);
for (const key in o10) console.log(o10[key]);
for (const key in o10) console.log(`${key}: ${o10[key]}`);
let count = 0;
for (const key in o10) count++;
console.log(count);
const mixed = { name: "X", age: 20, score: 90, active: true };
for (const k in mixed) {
  if (typeof mixed[k] === "number") console.log(k, mixed[k]);
}

// Section 11
const student11 = { name: "Tara", address: { city: "Jaipur", pincode: 302001 } };
console.log(student11.address.city);
const company = {
  name: "TechWorks",
  address: { city: "Bengaluru", pincode: 560001 },
  employees: ["A", "B", "C"]
};
const addr = { city: "Pune", pincode: 411001, country: "India" };
for (const k in addr) console.log(k, addr[k]);
const deep = { level1: { level2: { level3: { value: "deep" } } } };
console.log(deep.level1.level2.level3.value);

// Section 12
const students12 = [
  { name: "A", marks: 70 },
  { name: "B", marks: 85 },
  { name: "C", marks: 60 }
];
console.log(students12[0].name);
for (const s of students12) console.log(s.name, s.marks);
const products = [{ name: "Pen", price: 10 }, { name: "Book", price: 50 }, { name: "Bag", price: 300 }];
products.forEach(p => console.log(p.name));
let top = students12[0];
for (const s of students12) {
  if (s.marks > top.marks) top = s;
}
console.log(top);
const five12 = [
  { name: "A", marks: 70 },
  { name: "B", marks: 85 },
  { name: "C", marks: 60 },
  { name: "D", marks: 90 },
  { name: "E", marks: 75 }
];
const avg = five12.reduce((sum, s) => sum + s.marks, 0) / five12.length;
console.log(avg);

// Section 13
const book13 = { title: "Dune", author: "Herbert" };
const temps = [30, 32, 29];
const oneBook = { title: "Dune", author: "Herbert" };
const books = [
  { title: "Dune", author: "Herbert" },
  { title: "Emma", author: "Austen" },
  { title: "Ulysses", author: "Joyce" }
];
// Object: named properties. Array: ordered list accessed by index.
const objExample = { city: "Delhi" };
const arrExample = ["Delhi", "Mumbai", "Pune"];
// Employee list has many similar items, so use an array. One employee's details are named fields, so use an object.
const employees = [{ name: "A" }, { name: "B" }];
const employee = { name: "A", role: "Developer", salary: 50000 };

// Section 14
const o14 = { name: "A", age: 20, city: "Surat" };
console.log("age" in o14);
console.log(Object.keys(o14));
console.log(Object.values(o14));
console.log(Object.entries(o14));
const key14 = "pincode";
if (key14 in o14) console.log(o14[key14]);
else console.log("Not found");
const three = { a: 1, b: 2, c: 3 };
console.log(Object.keys(three).length);

// Section 15
const student15 = {
  name: "Kabir",
  scores: [80, 90, 70],
  total() { return this.scores.reduce((a, b) => a + b, 0); }
};
console.log(student15.total());
student15.getAverage = function () {
  return this.total() / this.scores.length;
};
console.log(student15.getAverage());
const marks = {
  values: [60, 70, 80],
  summary() {
    const total = this.values.reduce((a, b) => a + b, 0);
    return { total, average: total / this.values.length };
  }
};
console.log(marks.summary());
const scoreObj = {
  scores: [55, 92, 78],
  highest() { return Math.max(...this.scores); }
};
console.log(scoreObj.highest());
const s15 = {
  name: "Meena",
  scores: [88, 92, 79],
  average() { return this.scores.reduce((a, b) => a + b, 0) / this.scores.length; },
  grade() {
    const avg = this.average();
    if (avg >= 85) return "A";
    if (avg >= 60) return "B";
    return "C";
  }
};
console.log(s15.name, s15.average(), s15.grade());

// Section 16
const o16 = { color: "red" };
const key16 = "color";
console.log(o16.key);  // wrong: undefined
console.log(o16[key16]); // correct
const named = { "first name": "Neha" };
console.log(named["first name"]);
const order = { 2: "two", 1: "one", name: "x" };
console.log(Object.keys(order)); // numeric keys come first, so don't rely on order
const wrong = { name: "Ria", greet: () => `Hi ${this.name}` }; // arrow function has no own this
console.log(wrong.greet()); // Hi undefined
const correct = { name: "Ria", greet() { return `Hi ${this.name}`; } };
console.log(correct.greet());
// wrong: missing comma and undefined variable, shown as comments
// const student = { name: "Ravi" marks: 80 };
// fixed
const fixed = { name: "Ravi", marks: 80 };
console.log(fixed.name);
fixed.getMarks = function () { return this.marks; };
console.log(fixed.getMarks());