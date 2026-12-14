// ===== Section 1: What is an Error? =====

// Q1: prints "Start", then ReferenceError: studentName is not defined. "End" never prints.

// Q2: An error is a problem that stops code from running correctly.
// Finding and fixing errors is needed because every program has bugs.

// Q3
{
  console.log("Application started");
  try {
    console.log(score);
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
  console.log("Application ended");
}

// Q4
{
  let studentName = "Aarav";
  try {
    console.log(studentNme); // wrong spelling
  } catch (e) {
    console.log(e.message);
  }
  console.log(studentName); // corrected
}

// Q5
{
  try {
    displayResult();
  } catch (e) {
    console.log(e.message); // displayResult is not defined
  }
  function displayResult() {
    console.log("Result displayed");
  }
  displayResult();
}

// ===== Section 2: Types of Errors =====

// Q1: output is 20 (b / 2 runs first: 10 + 10)

// Q2:
// Syntax Error: broken code rules, e.g. let x = ;
// Runtime Error: fails while running, e.g. undefinedFunction();
// Logical Error: runs but gives wrong result, e.g. a + b / 2 for average

// Q3
try {
  eval("let x = ;");
} catch (e) {
  console.log(e.name + ": " + e.message);
}
try {
  console.log(notDeclared);
} catch (e) {
  console.log(e.name + ": " + e.message);
}

// Q4
try {
  let user = null;
  user.name;
} catch (e) {
  console.log(e.name + ": " + e.message);
}
try {
  (5.5).toFixed(200);
} catch (e) {
  console.log(e.name + ": " + e.message);
}

// Q5
{
  let arr = [10, 20, 30, 40];
  console.log("Wrong:");
  for (let i = 1; i < arr.length; i++) {
    console.log(arr[i]); // 20 30 40
  }
  console.log("Correct:");
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]); // 10 20 30 40
  }
}

// ===== Section 3: Reading Error Messages =====

// Q1: Error type: ReferenceError
//     Problem: variable "discount" is not declared/defined
//     Line number: 9 (in script.js)

// Q2: Always read the full message. It gives: 1) error type, 2) description, 3) file and line number.

// Q3
try {
  console.log(price);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
// Type: ReferenceError | Description: price is not defined | Location: line where price is used

// Q4
try {
  let data = null;
  console.log(data.length);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
// TypeError = type of error
// "Cannot read properties of null" = what went wrong
// "(reading 'length')" = the property we tried to read

// Q5
try {
  console.log(total); // wrong version
} catch (e) {
  console.log(e.message);
}
{
  let total = 100; // correct version
  console.log(total);
}

// ===== Section 4: try...catch (Basic) =====

// Q1 output:
// Something went wrong
// Program continues

// Q2: try...catch handles errors without crashing the program.
// When an error happens, the rest of the try block is skipped and catch runs.

// Q3
try {
  console.log(username);
} catch (e) {
  console.log("Username is not defined");
}

// Q4
try {
  let value = null;
  value.toUpperCase();
} catch (error) {
  console.log(error.message);
}

// Q5 (parseInt does not throw, so we throw manually)
try {
  let num = parseInt("Hello");
  if (isNaN(num)) {
    throw new Error("NaN");
  }
} catch (e) {
  console.log("Please enter a valid number");
}
console.log("Program continues");

// ===== Section 5: try...catch...finally =====

// Q1 output:
// Finally runs
// From try

// Q2: finally always runs, whether there was an error or not (good for cleanup).
// If try has return, finally still runs before the function returns.
// If catch re-throws, finally still runs before the error moves on.

// Q3
function getValue() {
  try {
    return "Value from try";
  } finally {
    console.log("Cleanup done");
  }
}
console.log(getValue());
// Order: Cleanup done, then Value from try

// Q4
try {
  try {
    console.log(undefinedVar);
  } catch (e) {
    console.log("Caught inside");
    throw e;
  } finally {
    console.log("Finally runs");
  }
} catch (e) {
  console.log("Caught outside:", e.message);
}
// Order: Caught inside, Finally runs, Caught outside

// Q5
console.log("Task started");
try {
  let x = null;
  x.run();
} catch (e) {
  console.log("Error caught:", e.message);
} finally {
  console.log("Task finished");
}

// ===== Section 6: throw =====

// Q1 output: Caught: Invalid input

// Q2: throw creates our own error when data or conditions are wrong.
// Use it for invalid input, failed validation, or rule violations.

// Q3
try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
} catch (e) {
  console.log(e);
}

// Q4
function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}
try {
  console.log(divide(10, 0));
} catch (e) {
  console.log(e);
}

// Q5
function checkAge(age) {
  if (age < 0) throw "Age cannot be negative";
  if (age > 120) throw "Age cannot be more than 120";
  return "Valid age";
}
try {
  checkAge(-5);
} catch (e) {
  console.log(e);
}
try {
  checkAge(150);
} catch (e) {
  console.log(e);
}

// ===== Section 7: The Error Object =====

// Q1 output:
// ReferenceError
// x is not defined

// Q2: Main properties:
// name    -> type of error (e.g. TypeError)
// message -> description of what went wrong
// stack   -> where it happened (file and line trace)

// Q3
try {
  console.log(abc);
} catch (error) {
  console.log("Name:", error.name);
  console.log("Message:", error.message);
}

// Q4
try {
  (10).toFixed(200);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

// Q5
try {
  console.log(missingVar);
} catch (error) {
  console.log(error.name, "-", error.message);
}
try {
  let obj = null;
  obj.test();
} catch (error) {
  console.log(error.name, "-", error.message);
}

// ===== Section 8: Debugging Techniques =====

// Q1: "Total calculated" (normal), "Value is missing" (yellow warning), "Calculation failed" (red error)

// Q2: console.log() = normal info/tracking values
//     console.warn() = warning, something may be wrong (e.g. missing value)
//     console.error() = serious problem/failure
//     debugger = pauses code at that line when DevTools is open, so we can inspect variables

// Q3
{
  let total = 0;
  total = total + 45;
  console.log("After 45:", total);
  total = total + 55;
  console.log("After 55:", total);
  total = total + 65;
  console.log("Final total:", total);
}

// Q4
{
  let name = "";
  if (name === "") {
    console.warn("Name is missing");
  }
  let balance = -50;
  if (balance < 0) {
    console.error("Serious problem: balance is negative");
  }
}

// Q5
function addNumbers(a, b) {
  let sum = a + b;
  debugger;
  return sum;
}
console.log(addNumbers(5, 10));
// Steps in Chrome:
// 1. Open the page and press F12 (or Ctrl+Shift+I) to open DevTools
// 2. Go to the Sources tab
// 3. Refresh the page; code pauses at the debugger line
// 4. Check variables in the Scope panel or hover over them
// 5. Use Step over (F10) to go line by line, Resume (F8) to continue

// ===== Section 9: Common Beginner Mistakes =====

// Q1: ReferenceError: username is not defined (JavaScript is case-sensitive)

// Q2: Common mistakes:
// - Wrong spelling or capitalization of variable names -> ReferenceError
// - Missing brackets, quotes or semicolons -> SyntaxError
// - Using = instead of == / === -> wrong condition result
// - Off-by-one errors in loops (starting at 1 or using <=) -> skipped or undefined items
// - Using a variable before declaring it -> ReferenceError
// - Calling a function with the wrong name -> ReferenceError/TypeError

// Q3
{
  let firstName = "Aarav";
  console.log(firstName);
}

// Q4
{
  // Wrong: starts at 1 and uses <=, so prints 80, 90, undefined
  let scores = [70, 80, 90];
  for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
  }
}

// Q5
// Broken version (do not run):
// let city = "Delhi";
// console.log(cty;      // spelling mistake + missing bracket
// Fixed version:
{
  let city = "Delhi";
  console.log(city);
}

// ===== Section 10: Debugging Strategy & Best Practices =====

// Q1: Read the error message carefully (type, description, line number).

// Q2: Five steps:
// 1. Read the error message -> tells what and where
// 2. Find the line number -> locate the problem quickly
// 3. Understand the cause -> avoids random guessing
// 4. Fix the code -> apply the right solution
// 5. Test again -> confirm the fix works and nothing else broke

// Q3
{
  let totalMarks = 450; // error was: totalMarks not defined
  console.log(totalMarks);
}

// Q4
function validateMarks(marks) {
  if (marks < 0 || marks > 100) {
    throw new Error("Marks must be between 0 and 100");
  }
  return "Valid marks: " + marks;
}
try {
  console.log(validateMarks(85));
  console.log(validateMarks(120));
} catch (error) {
  console.log("Error: " + error.message);
}

// Q5
function checkAgeRange(age) {
  if (age < 16 || age > 60) {
    throw new Error("Age must be between 16 and 60");
  }
  console.log("Age is valid");
}
try {
  checkAgeRange(70);
} catch (error) {
  console.error(error.message);
} finally {
  console.log("Process finished");
}