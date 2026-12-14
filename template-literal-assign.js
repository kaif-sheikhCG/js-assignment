// ===== Section 1: Insert Variables =====
{
  // Q1: ${} inserts a variable or expression value inside a template literal (backticks).
  // Example: let n = "Ravi"; console.log(`Hi ${n}`); -> Hi Ravi

  // Q2: My name is Rahul and I live in Ahmedabad.
  let firstName = "Rahul";
  let city = "Ahmedabad";
  console.log(`My name is ${firstName} and I live in ${city}.`);

  // Q3 (fixed: use backticks instead of double quotes)
  let product = "Laptop";
  let price = 45000;
  let message = `The ${product} costs Rs. ${price}`;
  console.log(message);

  // Q4
  let studentName = "Priya";
  let collegeName = "ABC College";
  let semester = 2;
  console.log(`My name is ${studentName}. I study at ${collegeName} in semester ${semester}.`);

  // Q5
  let movieName = "Inception";
  let actor = "Leonardo DiCaprio";
  let releaseYear = 2010;
  console.log(`${movieName} stars ${actor} and was released in ${releaseYear}.`);

  // Q6: First prints "Hello Amit" (variable value). Second prints "Hello name" (plain text, no ${}).
  let name = "Amit";
  console.log(`Hello ${name}`);
  console.log(`Hello name`);

  // Q7
  let itemName = "notebooks";
  let quantity = 3;
  let itemPrice = 50;
  let total = quantity * itemPrice;
  console.log(`You purchased ${quantity} ${itemName} at Rs. ${itemPrice} each. Total amount: Rs. ${total}.`);
}

// ===== Section 2: Insert Expressions =====
{
  // Q1: An expression is code that produces a value (like 5 + 3). Put it inside ${} and its result is inserted.

  // Q2: Addition: 20, Division: 3, Remainder: 0
  let x = 15;
  let y = 5;
  console.log(`Addition: ${x + y}`);
  console.log(`Division: ${x / y}`);
  console.log(`Remainder: ${x % y}`);

  // Q3: Result: 28, Result: 40
  let a = 12;
  let b = 8;
  console.log(`Result: ${a + b * 2}`);
  console.log(`Result: ${(a + b) * 2}`);

  // Q4
  let length = 10;
  let width = 5;
  console.log(`Area: ${length * width}`);
  console.log(`Perimeter: ${2 * (length + width)}`);

  // Q5
  let principal = 1000;
  let rate = 5;
  let time = 2;
  console.log(`Simple Interest: ${(principal * rate * time) / 100}`);

  // Q6 (fixed: add brackets)
  let num1 = 20;
  let num2 = 10;
  console.log(`Average: ${(num1 + num2) / 2}`);

  // Q7
  let totalMarks = 425;
  let totalSubjects = 5;
  console.log(`You scored an average of ${totalMarks / totalSubjects} marks.`);
}

// ===== Section 3: Multiline Strings =====
{
  // Q1: A multiline string spans several lines. Template literals allow it directly, without \n.

  // Q2: prints JavaScript, Python, Java on separate lines (with blank lines before and after)
  let message = `
JavaScript
Python
Java
`;
  console.log(message);

  // Q3 (fixed: use backticks)
  let details = `Name: Riya
Age: 20
Course: B.Tech`;
  console.log(details);

  // Q4
  console.log(`Employee Details
Name: Karan
Department: Development
Salary: 30000`);

  // Q5
  console.log(`Restaurant Menu
Pizza - Rs. 250
Burger - Rs. 120
Pasta - Rs. 180
Sandwich - Rs. 90`);

  // Q6
  let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;
  console.log(notice);

  // Q7
  let customer = "Rahul";
  let product = "Keyboard";
  let qty = 2;
  let price = 800;
  let total = qty * price;
  console.log(`INVOICE
Customer: ${customer}
Product: ${product}
Quantity: ${qty}
Price: Rs. ${price}
Total Amount: Rs. ${total}`);
}

// ===== Section 4: HTML Templates =====
{
  // Q1: HTML templates are HTML strings built in JS. Template literals help because they allow
  // multiline HTML and easy insertion of data using ${}.

  // Q2: prints the HTML below with Smartphone and 25000 filled in
  let product = "Smartphone";
  let price = 25000;
  let html = `
<div>
    <h2>${product}</h2>
    <p>Price: Rs. ${price}</p>
</div>
`;
  console.log(html);

  // Q3 (fixed: use backticks)
  let course = "Full Stack Development";
  let duration = "6 Months";
  let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;
  console.log(card);

  // Q4
  let bookName = "Atomic Habits";
  let author = "James Clear";
  let bookPrice = 499;
  console.log(`
<div class="book">
    <h3>${bookName}</h3>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${bookPrice}</p>
</div>
`);

  // Q5
  let dishName = "Paneer Tikka";
  let category = "Starter";
  let dishPrice = 220;
  console.log(`
<div>
    <h3>${dishName}</h3>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`);

  // Q6
  let employeeName = "Meera";
  let designation = "Developer";
  let department = "IT";
  let experience = 3;
  console.log(`
<div>
    <h2>${employeeName}</h2>
    <p>Designation: <span>${designation}</span></p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience} years</span></p>
</div>
`);

  // Q7
  let productName = "Headphones";
  let pPrice = 2000;
  let discount = 10;
  let stockStatus = "In Stock";
  console.log(`
<div>
    <h2>${productName}</h2>
    <p>Price: Rs. ${pPrice}</p>
    <p>Discount: ${discount}%</p>
    <p>Final Price: Rs. ${pPrice - (pPrice * discount) / 100}</p>
    <p>Status: ${stockStatus}</p>
</div>
`);
}

// ===== Section 5: Ternary Operator =====
{
  // Q1: A ternary inside ${} chooses a value based on a condition.
  // Example: `${age >= 18 ? "Adult" : "Minor"}`

  // Q2: Entry: Not Allowed
  let age = 17;
  console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

  // Q3: Weather: Hot
  let temperature = 38;
  let message = `Weather: ${
    temperature > 40 ? "Very Hot" : temperature >= 30 ? "Hot" : "Pleasant"
  }`;
  console.log(message);

  // Q4
  let balance = 450;
  console.log(`${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);

  // Q5
  let attendance = 80;
  console.log(`${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);

  // Q6
  let number = -4;
  console.log(`${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}`);

  // Q7
  let marks = 82;
  let studentName = "Aarav";
  console.log(
    `${studentName}: ${
      marks >= 90 ? "Excellent" : marks >= 75 ? "Very Good" : marks >= 50 ? "Pass" : "Fail"
    }`
  );
}

// ===== Section 6: Objects & Arrays =====
{
  // Q1: Objects use dot notation: ${obj.key}. Arrays use index: ${arr[0]}.
  // Example: `${person.name}` and `${colors[1]}`

  // Q2: Employee: Meera, Department: HR
  let employee = { name: "Meera", department: "HR" };
  console.log(`Employee: ${employee.name}`);
  console.log(`Department: ${employee.department}`);

  // Q3: First Color: Red, Last Color: Green
  let colors = ["Red", "Blue", "Green"];
  console.log(`First Color: ${colors[0]}`);
  console.log(`Last Color: ${colors[colors.length - 1]}`);

  // Q4
  let car = { brand: "Hyundai", model: "Creta", year: 2023 };
  console.log(`My car is a ${car.year} ${car.brand} ${car.model}.`);

  // Q5
  let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];
  console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);

  // Q6
  let order = { customerName: "Rahul", product: "Mouse", quantity: 3 };
  let unitPrice = 500;
  console.log(`Order Summary: ${order.customerName} bought ${order.quantity} ${order.product}(s). Total: Rs. ${order.quantity * unitPrice}`);

  // Q7
  let students = [
    { name: "Riya", branch: "CSE", marks: 91 },
    { name: "Ananya", branch: "IT", marks: 88 },
    { name: "Karan", branch: "ECE", marks: 76 },
  ];
  console.log(`Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}`);
}

// ===== Section 7: Common Mistakes =====
{
  // Q1: Backticks (`). ${} only works inside backticks; single/double quotes treat it as plain text.

  // Q2: Hello name
  //     Hello Rohit
  let name = "Rohit";
  console.log(`Hello name`);
  console.log(`Hello ${name}`);

  // Q3 (fixed: use backticks)
  let price = 500;
  console.log(`The price is ${price}`);

  // Q4: `${courseName}`
  let courseName = "JavaScript";
  console.log(`Course: ${courseName}`);

  // Q5 (fixed: use backticks, which also allows multiline)
  let sName = "Sneha";
  let age = 21;
  let message = `My name is ${sName}
I am ${age} years old.`;
  console.log(message);

  // Q6: Mistake: a + b is plain text without ${}. Fix:
  let a = 40;
  let b = 60;
  console.log(`Total: ${a + b}`);

  // Q7
  let product = "Headphones";
  let quantity = 2;
  let pricePerItem = 1500;
  console.log(`Product: ${product}
Quantity: ${quantity}
Price per item: Rs. ${pricePerItem}
Total Amount: Rs. ${quantity * pricePerItem}`);
}