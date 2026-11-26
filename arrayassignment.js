// Section 1: push()
const colors = ["Red", "Green", "Blue"];
colors.push("Yellow", "Purple");
console.log(colors);

const nums = [];
nums.push(5);
nums.push(10);
nums.push(15);
console.log(nums);

const stationery = ["Pen", "Book"];
stationery.push("Eraser", "Scale");
console.log(stationery);
// Q4: push() adds new elements at the end of the array.
// Q5: Yes, push() modifies the original array and returns the new length.

// Section 2: pop()
const nums2 = [1, 2, 3, 4, 5];
const removed1 = nums2.pop();
const removed2 = nums2.pop();
console.log(nums2, removed1, removed2);

const fruits = ["Red", "Blue", "Green"];
const lastColor = fruits.pop();
console.log(fruits, lastColor);

const values = [100, 200, 300, 400];
const popped = values.pop();
console.log(popped, values);
// Q4: pop() returns the removed last element.
// Q5: On an empty array, pop() returns undefined and the array stays empty.
console.log([].pop());

// Section 3: unshift()
const tech = ["CSS", "JavaScript"];
tech.unshift("HTML");
console.log(tech);

const numbers = [20, 30];
numbers.unshift(5, 10);
console.log(numbers);

const cities = [];
cities.unshift("Delhi");
cities.unshift("Mumbai");
cities.unshift("Pune");
console.log(cities);
// Q4: unshift() adds new elements at the beginning of the array.
// Q5: Yes, unshift() can add multiple elements at once, since it accepts several arguments.

// Section 4: shift()
const cityList = ["Delhi", "Mumbai", "Pune", "Chennai"];
const removedCity = cityList.shift();
console.log(cityList, removedCity);

const nums4 = [10, 20, 30, 40];
const first1 = nums4.shift();
const first2 = nums4.shift();
console.log(nums4, first1, first2);

const snacks = ["Apple", "Banana", "Mango"];
const firstItem = snacks.shift();
console.log(firstItem, snacks);
// Q4: shift() removes from the beginning, while pop() removes from the end.
// Q5: shift() returns the removed first element.

// Section 5: indexOf()
const fruitList = ["Apple", "Banana", "Mango", "Orange", "Grape", "Kiwi"];
console.log(fruitList.indexOf("Mango"));
console.log(fruitList.indexOf("Papaya"));

const letters = ["A", "B", "C", "B", "D"];
console.log(letters.indexOf("B"));

const students = ["Riya", "Arjun", "Meera", "Kiran"];
console.log(students.indexOf("Meera"));
// Q4: indexOf() returns -1 if the element is not found.
// Q5: It returns the index of the first occurrence.

// Section 6: lastIndexOf()
const repeated = ["a", "b", "a", "c", "a"];
console.log(repeated.lastIndexOf("a"));

const xy = ["X", "Y", "Z", "Y", "X"];
console.log(xy.lastIndexOf("Y"));
console.log(xy.lastIndexOf("X"));

const numRepeat = [4, 7, 9, 7, 2];
console.log(numRepeat.lastIndexOf(7));
// Q4: indexOf() searches from the start and finds the first match; lastIndexOf() searches from the end and finds the last match.
// Q5: Use lastIndexOf() when you need the most recent occurrence, such as the latest entry in a log.

// Section 7: includes()
const friends = ["Aman", "Priya", "Rohan", "Sneha"];
console.log(friends.includes("Rohan") ? "Rohan is a friend" : "Rohan is not a friend");

const nums7 = [11, 22, 33, 44];
console.log(nums7.includes(33));
console.log(nums7.includes(55));

const subjects = ["Maths", "Science", "English", "History"];
console.log(subjects.includes("Science"));
console.log(subjects.includes("Art"));
// Q4: includes() returns true or false.
// Q5: Yes, it works the same way for both, using strict equality (no type conversion).

// Section 8: reverse()
const arr5 = [1, 2, 3, 4, 5];
console.log("Before:", arr5);
arr5.reverse();
console.log("After:", arr5);

const letters4 = ["A", "B", "C", "D"];
console.log(letters4.reverse());

const cities4 = ["Delhi", "Mumbai", "Pune", "Chennai"];
console.log(cities4.reverse());
// Q4: reverse() modifies the original array and returns the same array.
// Q5: "In-place" means the array is changed directly in memory, without creating a new array.

// Section 9: sort() basic
const names = ["Zara", "Amit", "Maya", "Bob", "Chirag"];
console.log(names.sort());

const animals = ["Dog", "Cat", "Elephant", "Ant"];
console.log(animals.sort());

const numsSort = [40, 100, 5, 25];
console.log(numsSort.sort());
// Q4: sort() converts numbers to strings by default and compares them character by character, so "100" comes before "25" and "40".
// Q5: Yes, sort() changes the original array and also returns it.

// Section 10: join()
const langs = ["Python", "Java", "C++", "Go"];
console.log(langs.join(" | "));

const webTech = ["HTML", "CSS", "JavaScript"];
console.log(webTech.join(" - "));

const subjectsFav = ["Maths", "Physics", "Art"];
console.log(subjectsFav.join(" / "));
console.log(subjectsFav.join());
// Q4: Without a separator, join() uses a comma by default.
// Q5: join() returns a string.

// Section 11: concat()
const a1 = [1, 2, 3];
const a2 = [4, 5];
const combined = a1.concat(a2);
console.log(combined, a1, a2);

const arr1 = [1, 2];
const arr2 = [3, 4];
console.log(arr1.concat(arr2));

const x1 = ["a"], x2 = ["b", "c"], x3 = ["d"];
console.log(x1.concat(x2, x3));
// Q4: No, concat() returns a new array and leaves the originals unchanged.
// Q5: Yes, concat() can combine any number of arrays in one call.

// Section 12: slice()
const nums12 = [5, 10, 15, 20, 25, 30];
console.log(nums12.slice(2, 5));

const orig = [10, 20, 30, 40, 50];
console.log(orig.slice(1, 4), orig);

const six = [3, 6, 9, 12, 15, 18];
console.log(six.slice(0, 3));
// Q4: No, slice() returns a new array and leaves the original unchanged.
// Q5: If the second argument is omitted, slice() returns all elements from the start index to the end of the array.

// Section 13: splice()
const people = ["Jenil", "Mahir", "Arjun"];
people.splice(1, 0, "Krishna");
console.log(people);

const nums13 = [10, 20, 30, 40, 50];
nums13.splice(1, 2, 99);
console.log(nums13);

const prices = [100, 200, 300];
prices.splice(1, 1, 250);
console.log(prices);
// Q4: slice() returns a copy without changing the original, while splice() changes the original array by adding or removing elements.
// Q5: Yes, splice() modifies the original array.

// Section 14: toString()
const movies = ["Inception", "Dangal", "Interstellar", "Joker"];
console.log(movies.toString());

const numsStr = [1, 2, 3, 4];
console.log(numsStr.toString());

const subjectNames = ["Maths", "Science", "English"];
console.log(subjectNames.toString());
// Q4: toString() always uses a comma, while join() lets you choose the separator.
// Q5: toString() uses a comma by default.

// Section 15: fill()
const sixNums = [1, 2, 3, 4, 5, 6];
sixNums.fill(10);
console.log(sixNums);

const five15 = [1, 2, 3, 4, 5];
five15.fill(0);
console.log(five15);

const four = [1, 2, 3, 4];
four.fill("Hello");
console.log(four);
// Q4: Yes, fill() changes the original array.
// Q5: Yes, fill(value, start, end) can change only part of the array.