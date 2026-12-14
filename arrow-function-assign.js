// ===== Section 1 =====
{
  // Q1: Hello Students!
  // Q2 (fixed)
  const welcome = () => {
    console.log("Welcome to JavaScript");
  };
  welcome();

  // Q3: An arrow function is a shorter way to write a function using =>, without the function keyword.

  // Q4
  const sayHello = () => {
    console.log("Hello Students!");
  };
  sayHello();

  // Q5
  const introduce = () => {
    console.log("I am learning arrow functions");
  };
  introduce();
}

// ===== Section 2 =====
{
  // Q1: 40
  // Q2 (fixed: parameters need parentheses)
  const multiply = (a, b) => {
    console.log(a * b);
  };
  multiply(4, 5);

  // Q3: const = stores the function in a variable, () = parameters,
  // => = arrow that separates parameters and body, {} = function body

  // Q4
  const subtract = (a, b) => {
    console.log(a - b);
  };
  subtract(20, 8);

  // Q5
  const sum3 = (a, b, c) => {
    console.log(a + b + c);
  };
  sum3(10, 20, 30);
}

// ===== Section 3 =====
{
  // Q1: 36
  // Q2 (fixed)
  const greet = (name) => {
    console.log("Hello " + name);
  };
  greet("Rahul");

  // Q3: Optional with exactly one parameter (num => ...).
  // Compulsory with zero, two or more parameters, or default values.

  // Q4
  const learn = () => {
    console.log("Learning JavaScript is fun!");
  };
  learn();

  // Q5
  const noParam = () => console.log("No parameters");
  const cube = (n) => n * n * n;
  const product = (a, b) => a * b;
  noParam();
  console.log(cube(3));
  console.log(product(4, 5));
}

// ===== Section 4 =====
{
  // Q1: 56
  // Q2 (fixed: added return)
  const divide = (a, b) => {
    return a / b;
  };
  console.log(divide(20, 5));

  // Q3: return sends a value back to the caller.
  // If we forget it inside {}, the function returns undefined.

  // Q4
  const square = (n) => {
    return n * n;
  };
  console.log(square(9));

  // Q5
  const result = (marks) => {
    if (marks >= 40) {
      return "Pass";
    }
    return "Fail";
  };
  console.log(result(55));
  console.log(result(30));
}

// ===== Section 5 =====
{
  // Q1: 24
  // Q2 (fixed: no return keyword in short form)
  const add = (a, b) => a + b;
  console.log(add(10, 15));

  // Q3: Implicit return = no {} and no return keyword, the single expression is returned automatically.
  // With {} we must write return ourselves.

  // Q4
  const square = (num) => num * num;
  console.log(square(5));

  // Q5
  const average = (a, b) => (a + b) / 2;
  console.log(average(10, 20));
}

// ===== Section 6 =====
{
  // Q1: { name: 'Rahul', age: 20 }
  // Q2 (fixed: wrapped in parentheses)
  const getStudent = () => ({
    name: "Rahul",
    age: 20,
  });
  console.log(getStudent());

  // Q3: Without (), JavaScript treats { } as a function body, not an object.

  // Q4
  const createBook = () => ({
    title: "JavaScript Basics",
    author: "John",
  });
  console.log(createBook());

  // Q5
  const getUser = () => ({
    id: 101,
    name: "Krishna",
  });
  console.log(getUser());
}

// ===== Section 7 =====
{
  // Q1: Hello Guest
  //     Hello Arjun
  // Q2 (fixed: missing =>)
  const greet = (name = "Guest") => {
    console.log("Hello " + name);
  };
  greet();

  // Q3: Default parameters give a value to a parameter. Used when the argument is not passed or is undefined.

  // Q4
  const welcome = (name = "Student") => {
    console.log("Welcome, " + name + "!");
  };
  welcome();
  welcome("Aarav");

  // Q5
  const addDefault = (a, b = 10) => a + b;
  console.log(addDefault(5));
  console.log(addDefault(5, 20));
}

// ===== Section 8 =====

// ----- A. forEach() -----
{
  // Q1: 10 20 30 40 (each on a new line)
  // Q2 (fixed: missing =>)
  const nums = [5, 10, 15];
  nums.forEach((num) => {
    console.log(num * 2);
  });

  // Q3: forEach() runs a function for every element. It does NOT return a new array (returns undefined).

  // Q4
  const fruits = ["Apple", "Banana", "Mango"];
  fruits.forEach((fruit) => console.log(fruit));

  // Q5
  [2, 4, 6, 8].forEach((n) => console.log(n * n));

  // Q6
  const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 },
  ];
  students.forEach((s) => console.log(s.name + " scored " + s.marks + " marks"));

  // Q7
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 },
    ],
  };
  cart.items.forEach((item) => {
    console.log(item.product + ": " + item.price * item.quantity);
  });
}

// ----- B. map() -----
{
  // Q1: [ 1, 4, 9, 16 ]
  // Q2 (fixed: without return it gives [undefined, undefined, undefined])
  const numbers = [10, 20, 30];
  const result = numbers.map((num) => num + 5);
  console.log(result);

  // Q3: map() returns a NEW array of the returned values. forEach() returns nothing.

  // Q4
  console.log([5, 10, 15, 20].map((n) => n + 10));

  // Q5
  console.log(["rahul", "krishna", "arjun"].map((n) => n.toUpperCase()));

  // Q6
  const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 },
  ];
  console.log(movies.map((m) => m.title.toUpperCase()));

  // Q7
  const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 },
  ];
  console.log(students.map((s) => ({ name: s.name, updatedMarks: s.marks + 5 })));
}

// ----- C. filter() -----
{
  // Q1: [ 20, 25, 30 ]
  // Q2 (fixed: without return it gives an empty array [])
  const numbers = [5, 12, 18, 7, 25];
  console.log(numbers.filter((num) => num > 10));

  // Q3: filter() keeps elements that pass the condition and returns a NEW array of them.

  // Q4
  console.log([11, 14, 17, 20, 23, 26].filter((n) => n % 2 === 0));

  // Q5
  const marks = [75, 88, 92, 60, 85, 70];
  console.log(marks.filter((m) => m > 80));

  // Q6
  const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 },
  ];
  console.log(movies.filter((m) => m.rating >= 8.5));

  // Q7
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 },
      { product: "Headphones", price: 2500, quantity: 1 },
    ],
  };
  console.log(cart.items.filter((i) => i.price * i.quantity > 2000));
}

// ----- D. reduce() -----
{
  // Q1: "Apple Banana Mango Apple Orange " (names joined with spaces)
  // Q2 (fixed: without return, total is undefined)
  const numbers = [5, 10, 15, 20];
  const total = numbers.reduce((sum, num) => sum + num, 0);
  console.log(total);

  // Q3: reduce() combines all array elements into a single value (number, string, object, etc.)
  // and returns that final value.

  // Q4
  const str = "CodingGita";
  const freq = str.split("").reduce((acc, ch) => {
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
  }, {});
  Object.keys(freq).forEach((ch) => console.log(ch + " : " + freq[ch]));

  // Q5
  console.log([2, 3, 4, 5].reduce((acc, n) => acc * n, 1));

  // Q6
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 },
      { product: "Headphones", price: 2500, quantity: 1 },
    ],
  };
  const cartTotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  console.log(cartTotal);

  // Q7
  const data = {
    movies: [
      { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
      { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
      { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
      { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
      { name: "Avatar", rating: 7.9, yearOfRelease: 2009 },
    ],
  };
  const grouped = data.movies.reduce((acc, m) => {
    if (!acc[m.yearOfRelease]) {
      acc[m.yearOfRelease] = [];
    }
    acc[m.yearOfRelease].push(m.name);
    return acc;
  }, {});
  Object.keys(grouped).forEach((year) => {
    console.log(year + " : " + grouped[year].join(", "));
  });
}