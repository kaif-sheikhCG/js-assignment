
// SECTION 1: Reference Datatype & Value Datatype

// Q1
let score = 85;
let newScore = score;
newScore = 95;
console.log(score);
console.log(newScore);

// Q2
let student = { name: "Chetan", age: 21 };
let temp = student;
temp.name = "Rahul";
console.log(student);
console.log(temp);

// Q3
let marks = [70, 80, 90];
let copyMarks = marks;
copyMarks.push(95);
console.log(marks);
console.log(copyMarks);

// Q4
let city = "Pune";
let newCity = city;
newCity = "Mumbai";
console.log(city);
console.log(newCity);

// Q5
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);

// Q6
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);

// Q7
// Value datatype copies the actual value.
// Reference datatype copies the reference to the object.


// SECTION 2: Call by Value & Call by Reference

// Q1
function updateNumber(num) {
    num = 100;
}
let number = 50;
updateNumber(number);
console.log(number);

// Q2
function updateStudent(student) {
    student.marks = 95;
}
let s = { name: "Aman", marks: 80 };
updateStudent(s);
console.log(s);

// Q3
function addLanguage(arr) {
    arr.push("JavaScript");
}
let languages = ["Python", "Java"];
addLanguage(languages);
console.log(languages);

// Q4
function changeObject(obj) {
    obj = { name: "Rahul", age: 22 };
}
let person = { name: "Aman", age: 20 };
changeObject(person);
console.log(person);

// Q5
function change(x) {
    x = 200;
}
var num = 50;
change(num);
console.log(num);

// Q6
function update(obj) {
    obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);

// Q7
// JavaScript passes arguments by value.
// Objects share the same reference through copied reference values.
// This is called call by sharing.


// SECTION 3: Immutability & Mutability

// Q1
let user = { name: "Meera" };
user.name = "Ananya";
console.log(user);

// Q2
let colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

// Q3
let student = { name: "Rahul", marks: 80 };
Object.freeze(student);
student.marks = 95;
student.city = "Ahmedabad";
console.log(student);

// Q4
let numbers = [10, 20, 30];
Object.freeze(numbers);
numbers[0] = 100;
console.log(numbers);

// Q5
var str = "Hello";
str[0] = "h";
console.log(str);

// Q6
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book);

// Q7
// Mutable data can be changed.
// Immutable data cannot be changed.
// Object.freeze() prevents adding, deleting or changing properties.


// SECTION 4: Useful Object Built-in Methods

// Q1
let student = {
    name: "Aman",
    age: 20,
    marks: 90
};
console.log(Object.keys(student));

// Q2
let person = {
    name: "Rahul",
    city: "Surat",
    age: 21
};
console.log(Object.values(person));

// Q3
let car = {
    brand: "Tata",
    model: "Nexon",
    price: 1000000
};
let entries = Object.entries(car);

for (let i = 0; i < entries.length; i++) {
    console.log(entries[i]);
}

// Q4
let obj1 = { name: "Aman", age: 20 };
let obj2 = { city: "Ahmedabad", marks: 90 };
let result = Object.assign({}, obj1, obj2);
console.log(result);

// Q5
var car = {
    brand: "Tata",
    model: "Nexon",
    info: function() {
        console.log(this.brand + " " + this.model);
    }
};
car.info();

// Q6
var user = { name: "Rohan", age: 22 };
console.log("name" in user);
console.log("city" in user);

// Q7
// this refers to the object calling the method.
// It accesses the properties of that object.


// SECTION 5: Copying Objects & Arrays

// Q1
let s1 = { name: "Aman", marks: 80 };
let s2 = Object.assign({}, s1);
s2.marks = 95;
console.log(s1);
console.log(s2);

// Q2
let obj1 = { name: "Rahul", age: 20 };
let obj2 = { ...obj1 };
obj2.name = "Karan";
console.log(obj1);
console.log(obj2);

// Q3
let arr1 = [10, 20, 30];
let arr2 = arr1.slice();
arr2.push(40);
console.log(arr1);
console.log(arr2);

// Q4
let numbers = [10, 20, 30];
let copy = [...numbers];
copy[0] = 100;
console.log(numbers);
console.log(copy);

// Q5
var obj1 = { x: 10 };
var obj2 = Object.assign({}, obj1);
obj2.x = 20;
console.log(obj1.x);
console.log(obj2.x);

// Q6
var a = [1, 2, 3];
var b = [...a];
b.push(4);
console.log(a);
console.log(b);

// Q7
// Assignment (=) copies the reference.
// Object.assign() and spread operator create a shallow copy.


// SECTION 6: JSON

// Q1
let student = {
    name: "Aman",
    age: 20,
    city: "Ahmedabad"
};
let jsonString = JSON.stringify(student);
console.log(jsonString);

// Q2
let obj = JSON.parse(jsonString);
console.log(obj.name);

// Q3
let original = { name: "Rahul", marks: 80 };
let str = JSON.stringify(original);
let parsed = JSON.parse(str);
parsed.marks = 95;
console.log(original);
console.log(parsed);

// Q4
let jsonData = '{"name":"Aman","marks":90}';
let studentData = JSON.parse(jsonData);
console.log(studentData.marks);

// Q5
var student = { name: "Sneha", marks: 91 };
var str = JSON.stringify(student);
console.log(str);

// Q6
var jsonStr = '{"name":"Ravi","age":23}';
var obj = JSON.parse(jsonStr);
console.log(obj.name);

// Q7
// JavaScript objects can contain functions.
// JSON is a text format used to exchange data.
// JSON does not support functions.


// SECTION 7: Shallow Copy vs Deep Copy

// Q1
var original = {
    name: "Rahul",
    address: { city: "Surat" }
};
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original);

// Q2
var original = {
    name: "Rahul",
    address: { city: "Surat" }
};
var deep = JSON.parse(JSON.stringify(original));
deep.address.city = "Rajkot";
console.log(original);

// Q3
let student = {
    name: "Aman",
    subjects: ["HTML", "CSS"]
};
let copy = Object.assign({}, student);
copy.subjects.push("JavaScript");
console.log(student);

// Q4
let original = {
    name: "Raj",
    address: { city: "Surat" }
};

let shallow = Object.assign({}, original);
let deep = JSON.parse(JSON.stringify(original));

shallow.address.city = "Ahmedabad";
deep.address.city = "Mumbai";

console.log(original);
console.log(shallow);
console.log(deep);

// Q5
var original = { name: "Priya", address: { city: "Surat" } };
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);

// Q6
var original = { name: "Priya", address: { city: "Surat" } };
var deep = JSON.parse(JSON.stringify(original));
deep.address.city = "Rajkot";
console.log(original.address.city);

// Q7
// Shallow copy creates a new outer object but shares nested references.
// Deep copy creates independent copies of nested objects.
// Deep copy is useful when nested data must remain independent.


// SECTION 8: Nested Objects, Arrays of Objects & Complex Structures

// Q1
let student = {
    name: "Rahul",
    address: {
        city: "Surat",
        pincode: 395001
    }
};
console.log(student.address.city);

// Q2
let students = [
    { name: "Aman", marks: 85 },
    { name: "Rahul", marks: 90 },
    { name: "Jay", marks: 80 }
];
console.log(students[1].name);

// Q3
students.push({ name: "Karan", marks: 95 });
students[0].marks = 98;
console.log(students);

// Q4
let batch = {
    batchName: "CodingGita",
    students: [
        { name: "Aman", marks: 85 },
        { name: "Rahul", marks: 90 }
    ]
};
console.log(batch.students[0].name);

// Q5
var student = {
    name: "Rohan",
    address: { city: "Pune", pincode: 411001 }
};
console.log(student.address.city);
student.address.city = "Mumbai";
console.log(student.address.city);

// Q6
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 }
];
students.push({ name: "Ananya", marks: 92 });
console.log(students[2].name);

// Q7
// A nested object is an object inside another object.
// An array of objects stores multiple records.
// Example: A list of students with their names and marks.


// SECTION 8 (ADDITIONAL): Nested Objects

// a. Nested Objects

// Q1
let book = {
    title: "JavaScript Basics",
    publisher: {
        name: "Tech Books",
        year: 2025
    }
};
console.log(book.publisher.name);

// Q2
var order = {
    orderId: 101,
    customer: {
        name: "Kabir",
        address: {
            city: "Pune",
            pincode: 411001
        }
    }
};
order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "City Center";
console.log(order);

// Q3
var hotel = {
    name: "Sea View",
    location: {
        city: "Goa",
        pincode: 403001,
        state: "Goa"
    }
};
delete hotel.location.pincode;
console.log(hotel);

// Q4
var movie = {
    title: "Inception",
    details: {
        director: "Nolan",
        year: 2010
    }
};
movie.details.year = 2010;
movie.details.rating = 8.8;
console.log(movie.details);

// Q5
var product = {
    id: 501,
    info: {
        brand: "Sony",
        price: 45000
    }
};
delete product.info.price;
console.log(product.info.brand);
console.log(product.info.price);


// b. Arrays of Objects

// Q1
let books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 },
    { title: "Ikigai", price: 300 },
    { title: "Rich Dad Poor Dad", price: 450 }
];
console.log(books[2].title);

// Q2
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];
products.push({ name: "Computer", price: 60000 });
products[0].price = 55000;
console.log(products);

// Q3
var movies = [
    { title: "Interstellar", rating: 8.6 },
    { title: "Inception", rating: 8.8 },
    { title: "Tenet", rating: 7.5 },
    { title: "Dunkirk", rating: 7.8 },
    { title: "Gravity", rating: 8.7 }
];

var result = movies.filter(function(movie) {
    return movie.rating >= 8;
});

result.sort(function(a, b) {
    return b.rating - a.rating;
});

console.log(result);

// Q4
var cars = [
    { brand: "Hyundai", price: 900000 },
    { brand: "Tata", price: 750000 },
    { brand: "Honda", price: 1100000 },
    { brand: "Maruti", price: 650000 }
];

cars.sort(function(a, b) {
    return a.price - b.price;
});

console.log(cars);

// Q5
var courses = [
    { name: "HTML", fees: 3000 },
    { name: "CSS", fees: 2500 },
    { name: "JavaScript", fees: 5000 },
    { name: "React", fees: 7000 }
];

var total = 0;

for (let i = 0; i < courses.length; i++) {
    total += courses[i].fees;
}

var average = total / courses.length;

console.log("Total Fees:", total);
console.log("Average Fees:", average);

// Q6
var books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 }
];

books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;
console.log(books[2].title);
console.log(books[0].price);

// Q7
var orders = [
    { id: 1, amount: 1500 },
    { id: 2, amount: 2200 },
    { id: 3, amount: 1800 }
];

var result = [];

for (var i = 0; i < orders.length; i++) {
    if (orders[i].amount > 1600) {
        result.push(orders[i]);
    }
}

console.log(result.length);


// c. Objects Inside Objects and Arrays

// Q1
let library = {
    name: "City Library",
    books: [
        { title: "Book One", author: "Rahul" },
        { title: "Book Two", author: "Aman" }
    ]
};
console.log(library.books[1].author);

// Q2
var store = {
    name: "Tech World",
    customers: [
        { name: "Ravi", city: "Delhi" },
        { name: "Sneha", city: "Jaipur" },
        { name: "Harsh", city: "Mumbai" }
    ]
};
console.log(store.customers[1].city);

// Q3
var shop = {
    shopName: "Gadget Hub",
    items: [
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 12000 }
    ]
};
shop.items[1].price = 2000;
console.log(shop.items);

// Q4
var college = {
    name: "Code Institute",
    batches: [
        { id: "A1", strength: 30 },
        { id: "B1", strength: 25 }
    ]
};
college.batches[1].strength = 28;
console.log(college.batches[1].id);
console.log(college.batches[1].strength);

// Q5
var platform = {
    name: "LearnHub",
    courses: [
        { title: "Python", duration: 40 },
        { title: "Java", duration: 50 },
        { title: "C++", duration: 45 }
    ]
};

var total = 0;

for (var i = 0; i < platform.courses.length; i++) {
    total += platform.courses[i].duration;
}

console.log(total);


// EXTRA MIXED QUESTIONS: Filtering & Sorting

// Q6
var products = [
    { name: "Headphones", price: 2500 },
    { name: "Smartwatch", price: 8000 },
    { name: "Speaker", price: 3500 },
    { name: "Camera", price: 22000 },
    { name: "Powerbank", price: 1500 }
];

var result = products.filter(function(product) {
    return product.price < 20000;
});

result.sort(function(a, b) {
    return a.price - b.price;
});

console.log(result);

// Q7
var movies = [
    { title: "Avatar", rating: 7.8 },
    { title: "Endgame", rating: 8.4 },
    { title: "Joker", rating: 8.4 },
    { title: "Tenet", rating: 7.4 },
    { title: "Dune", rating: 8.0 }
];

movies.sort(function(a, b) {
    return b.rating - a.rating;
});

var result = movies.filter(function(movie) {
    return movie.rating >= 8;
});

var titles = [];

for (var i = 0; i < result.length; i++) {
    titles.push(result[i].title);
}

console.log(movies);
console.log(titles);
