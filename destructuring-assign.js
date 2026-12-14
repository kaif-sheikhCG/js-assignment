// ===== Section 1: Array Destructuring =====
{
  // Q1: Array destructuring pulls values out of an array into separate variables in one line.
  // We use it to avoid writing arr[0], arr[1], etc.

  // Q2: Riya, 25, Developer
  let employee = ["Riya", 25, "Developer"];
  let [name, age, role] = employee;
  console.log(name);
  console.log(age);
  console.log(role);

  // Q3 (fixed: arrays use [] not {})
  let colors = ["Red", "Green", "Blue"];
  let [first, second, third] = colors;
  console.log(first, second, third);

  // Q4
  let productData = ["Laptop", 45000, 2];
  let [pName, pPrice, pQty] = productData;
  console.log(pName, pPrice, pQty);

  // Q5
  let languages = ["JavaScript", "Python", "Java", "C++", "PHP"];
  let [l1, l2, l3] = languages;
  console.log(l1, l2, l3);

  // Q6
  let emp = ["Karan", "IT", 25000, "Ahmedabad"];
  let [empName, , salary, city] = emp;
  console.log(empName, salary, city);

  // Q7
  let book = ["Atomic Habits", "James Clear", 499, 2018];
  let [title, author, price, year] = book;
  console.log(`${title} by ${author} costs Rs. ${price} and was published in ${year}.`);
}

// ===== Section 2: Skip Values =====
{
  // Q1: Leave an empty space (extra comma) for each element to skip.
  // Example: let [a, , c] = [1, 2, 3]; -> a = 1, c = 3

  // Q2: 10, 30, 50
  let numbers = [10, 20, 30, 40, 50];
  let [first, , third, , fifth] = numbers;
  console.log(first);
  console.log(third);
  console.log(fifth);

  // Q3 (fixed: skip the second element)
  let fruits = ["Apple", "Mango", "Orange"];
  let [f1, , f3] = fruits;
  console.log(f1);
  console.log(f3);

  // Q4
  let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
  let [s1, , , s4] = subjects;
  console.log(s1, s4);

  // Q5
  let person = ["Neha", 22, "Female", "Vadodara", "Designer"];
  let [pName, , , pCity, pProfession] = person;
  console.log(pName, pCity, pProfession);

  // Q6
  let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
  let [product, , brand, , category] = details;
  console.log(product, brand, category);

  // Q7
  let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  let [d1, , d3, , d5, , d7] = days;
  console.log(d1, d3, d5, d7);
}

// ===== Section 3: Default Values (Array) =====
{
  // Q1: A default value is used when the array has no element at that position (or it is undefined).

  // Q2: Amit, IT
  let employee = ["Amit"];
  let [name, department = "IT"] = employee;
  console.log(name);
  console.log(department);

  // Q3 (code is already correct, output: Mobile, 15000)
  let product = ["Mobile"];
  let [pName, price = 15000] = product;
  console.log(pName);
  console.log(price);

  // Q4
  let personData = ["Rahul"];
  let [personName, age = 20, city = "Surat"] = personData;
  console.log(personName, age, city);

  // Q5
  let laptop = ["HP", 55000];
  let [brand, lPrice, ram = "8GB", storage = "512GB"] = laptop;
  console.log(brand, lPrice, ram, storage);

  // Q6: JavaScript, ES6, null
  // Default is used only for undefined (missing). null is a real value, so it is kept.
  let data = ["JavaScript", undefined, null];
  let [language, version = "ES6", category = "Programming"] = data;
  console.log(language);
  console.log(version);
  console.log(category);

  // Q7
  let student = ["Aarav", 85];
  let [sName, marks, grade = "Not Assigned"] = student;
  console.log(sName, marks, grade);
}

// ===== Section 4: Swap Variables =====
{
  // Q1: Swapping means exchanging the values of two variables.
  // With destructuring: [a, b] = [b, a]; (no third variable needed)

  // Q2: 100, 50
  let x = 50;
  let y = 100;
  [x, y] = [y, x];
  console.log(x);
  console.log(y);

  // Q3 (fixed: right side must be reversed)
  let a = 15;
  let b = 25;
  [a, b] = [b, a];
  console.log(a, b);

  // Q4
  let firstName = "Rahul";
  let lastName = "Shah";
  [firstName, lastName] = [lastName, firstName];
  console.log(firstName, lastName);

  // Q5
  let p = 10;
  let q = 20;
  let r = 30;
  [p, q, r] = [r, p, q];
  console.log(`a = ${p}, b = ${q}, c = ${r}`);

  // Q6
  let x1 = 5;
  let y1 = 10;
  let z1 = 15;
  [x1, z1] = [z1, x1];
  console.log(x1, y1, z1);

  // Q7
  let player1 = 50;
  let player2 = 70;
  let player3 = 90;
  [player1, player2, player3] = [player3, player1, player2];
  console.log(player1, player2, player3);
}

// ===== Section 5: Rest Operator (Array) =====
{
  // Q1: The rest operator (...) collects all remaining elements into a new array.

  // Q2: 5, 10, [ 15, 20, 25 ]
  let numbers = [5, 10, 15, 20, 25];
  let [first, second, ...remaining] = numbers;
  console.log(first);
  console.log(second);
  console.log(remaining);

  // Q3 (fixed: rest element must be last)
  let subjects = ["Maths", "English", "Science", "Computer"];
  let [firstSubject, ...restSubjects] = subjects;
  console.log(firstSubject);
  console.log(restSubjects);

  // Q4
  let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur", "Goa"];
  let [c1, c2, ...otherCities] = cities;
  console.log(c1, c2, otherCities);

  // Q5
  let marks = [85, 90, 78, 92, 88, 95];
  let [firstMark, ...otherMarks] = marks;
  console.log(firstMark, otherMarks);

  // Q6
  let students = ["Amit", "Riya", "Karan", "Neha", "Rahul", "Priya", "Dhruv", "Meera"];
  let [st1, st2, st3, ...otherStudents] = students;
  console.log(st1, st2, st3);
  console.log(otherStudents);

  // Q7
  let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
  let [mainProduct, secondaryProduct, ...otherProducts] = products;
  console.log(mainProduct);
  console.log(secondaryProduct);
  console.log(otherProducts);
}

// ===== Section 6: Object Destructuring =====
{
  // Q1: Object destructuring extracts properties by their NAME using {}.
  // Array destructuring uses position and [].

  // Q2: Toyota, Fortuner, 2024
  let car = { brand: "Toyota", model: "Fortuner", year: 2024 };
  let { brand, model, year } = car;
  console.log(brand);
  console.log(model);
  console.log(year);

  // Q3 (fixed: variable name must match property name "name")
  let employee = { name: "Rohan", salary: 35000, department: "Sales" };
  let { name, salary, department } = employee;
  console.log(name, salary, department);

  // Q4
  let mobile = { brand: "Samsung", model: "S23", price: 70000, color: "Black" };
  let { brand: mBrand, model: mModel, price, color } = mobile;
  console.log(mBrand, mModel, price, color);

  // Q5
  let person = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India",
  };
  let { name: pName, city } = person;
  console.log(pName, city);

  // Q6 (order does not matter)
  let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online",
  };
  let { mode, courseName, fees } = course;
  console.log(courseName, fees, mode);

  // Q7
  let movie = { name: "Inception", director: "Christopher Nolan", rating: 8.8, releaseYear: 2010 };
  let { name: movieName, director, rating, releaseYear } = movie;
  console.log(`${movieName} was directed by ${director}, released in ${releaseYear} with rating ${rating}.`);
}

// ===== Section 7: Rename Variables =====
{
  // Q1: Renaming gives a new variable name to a property: { name: userName }.
  // Used to avoid name clashes or to get clearer names.

  // Q2: Dhruv, 24
  let user = { name: "Dhruv", age: 24 };
  let { name: userName, age: userAge } = user;
  console.log(userName);
  console.log(userAge);

  // Q3 (fixed: "name" no longer exists, use productName)
  let product = { name: "Keyboard", price: 1200 };
  let { name: productName, price } = product;
  console.log(productName);
  console.log(price);

  // Q4
  let customer = { name: "Priya", city: "Rajkot", age: 25 };
  let { name: customerName, city: customerCity } = customer;
  console.log(customerName, customerCity);

  // Q5
  let teacher = { name: "Mr. Shah", subject: "Maths", experience: 10 };
  let { name: teacherName, subject: subjectName, experience: yearsOfExperience } = teacher;
  console.log(teacherName, subjectName, yearsOfExperience);

  // Q6
  let laptop = { brand: "Lenovo", price: 65000, processor: "Intel i7", ram: "16GB" };
  let { brand: laptopBrand, price: laptopPrice, processor: cpu, ram: memory } = laptop;
  console.log(laptopBrand, laptopPrice, cpu, memory);

  // Q7
  let student = { name: "Aarav" };
  let teacher2 = { name: "Mrs. Patel" };
  let { name: studentName } = student;
  let { name: teacherName2 } = teacher2;
  console.log(studentName, teacherName2);
}

// ===== Section 8: Default Values (Object) =====
{
  // Q1: A default value is used when the property is missing or undefined.

  // Q2: Kunal, 25000
  let employee = { name: "Kunal" };
  let { name, salary = 25000 } = employee;
  console.log(name);
  console.log(salary);

  // Q3 (fixed: default changed to "Admin")
  let user = { username: "admin" };
  let { username, role = "Admin" } = user;
  console.log(username);
  console.log(role);

  // Q4
  let student = { name: "Riya", branch: "IT" };
  let { name: sName, branch, semester = 3 } = student;
  console.log(sName, branch, semester);

  // Q5
  let order = { product: "Headphones", quantity: 2 };
  let { product, quantity, deliveryStatus = "Pending" } = order;
  console.log(product, quantity, deliveryStatus);

  // Q6: Aarav, null, India
  // A missing property (country) uses the default. null is an actual value, so city stays null.
  let user2 = { name: "Aarav", city: null };
  let { name: uName, city = "Ahmedabad", country = "India" } = user2;
  console.log(uName);
  console.log(city);
  console.log(country);

  // Q7
  let event = { eventName: "Tech Fest", location: "Auditorium" };
  let { eventName, location, date = "Not Announced", organizer = "College Committee" } = event;
  console.log(eventName, location, date, organizer);
}

// ===== Section 9: Nested Object Destructuring =====
{
  // Q1: Nested destructuring extracts values from objects inside objects.
  // It saves us from writing long paths like obj.address.city.

  // Q2: Surat, Gujarat
  let employee = { name: "Mehul", address: { city: "Surat", state: "Gujarat" } };
  let { address: { city, state } } = employee;
  console.log(city);
  console.log(state);

  // Q3 (fixed: go inside location to get city)
  let company = { name: "Tech Solutions", location: { city: "Pune", country: "India" } };
  let { location: { city: companyCity } } = company;
  console.log(companyCity);

  // Q4
  let emp = { name: "Ravi", address: { street: "MG Road", city: "Ahmedabad" } };
  let { address: { street, city: empCity } } = emp;
  console.log(street, empCity);

  // Q5
  let school = {
    schoolName: "ABC School",
    principal: { name: "Mr. Mehta", experience: 20 },
    location: { city: "Rajkot", state: "Gujarat" },
  };
  let { principal: { name: principalName }, location: { city: schoolCity } } = school;
  console.log(principalName, schoolCity);

  // Q6
  let product = {
    name: "Smart TV",
    specifications: {
      screen: "55 inches",
      resolution: "4K",
      connectivity: { wifi: true, bluetooth: true },
    },
  };
  let {
    name,
    specifications: {
      screen,
      resolution,
      connectivity: { wifi, bluetooth },
    },
  } = product;
  console.log(name, screen, resolution, wifi, bluetooth);

  // Q7
  let college = {
    collegeName: "ABC College",
    department: { departmentName: "Computer Science", hod: "Dr. Shah" },
    contact: { email: "info@abc.edu", phone: "9876543210" },
  };
  let {
    collegeName,
    department: { departmentName, hod },
    contact: { email, phone },
  } = college;
  console.log(collegeName, departmentName, hod, email, phone);
}

// ===== Section 10: Function Parameters =====
{
  // Q1: We destructure the object directly in the parameter list: function f({ a, b }) { }
  // Useful because we do not need obj.a, obj.b inside the function, and order of values does not matter.

  // Q2: Ishita lives in Mumbai
  function display({ name, city }) {
    console.log(`${name} lives in ${city}`);
  }
  display({ name: "Ishita", city: "Mumbai" });

  // Q3 (fixed: pass one object)
  function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
  }
  showProduct({ name: "Laptop", price: 50000 });

  // Q4
  function showEmployee({ name, department, salary }) {
    console.log(`Name: ${name}, Department: ${department}, Salary: ${salary}`);
  }
  showEmployee({ name: "Karan", department: "Development", salary: 30000 });

  // Q5
  function displayBook({ title, author, price }) {
    console.log(`${title} by ${author} - Rs. ${price}`);
  }
  displayBook({ title: "Atomic Habits", author: "James Clear", price: 499 });

  // Q6
  function calculateBill({ price, quantity, discount }) {
    let final = price * quantity - discount;
    console.log(`Final bill: Rs. ${final}`);
  }
  calculateBill({ price: 500, quantity: 3, discount: 100 });

  // Q7
  function displayStudent({ name, branch, address: { city, state } }) {
    console.log(`${name} studies ${branch} and lives in ${city}, ${state}`);
  }
  displayStudent({
    name: "Ananya",
    branch: "IT",
    address: { city: "Surat", state: "Gujarat" },
  });
}