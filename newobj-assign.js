
// SECTION 1: Primitive Types vs Reference Types

// Q1
let num1 = 10;
let num2 = num1;
num2 = 20;
console.log(num1, num2);
// Primitive values are copied independently.

// Q2
let str1 = "Hello";
let str2 = str1;
str2 = "World";
console.log(str1, str2);
// Strings are primitive values, so changing one does not affect the other.

// Q3
let b1 = true;
let b2 = b1;
b2 = false;
console.log(b1, b2);
// Primitive values are stored independently.

// Q4
let a = 50;
let b = a;
b = 100;
console.log(a, b);
// Value copying creates an independent value.
// Reference copying shares the same object.

// SECTION 2: Objects Are Stored by Reference

// Q1
let student = { name: "Rahul", age: 19 };
let student2 = student;
console.log(student);
console.log(student2);
// Both variables hold a reference to the same object.

// Q2
let s = { name: "Aman", age: 20, marks: 85 };
let s2 = s;
let s3 = s;
s3.marks = 95;
console.log(s);
// All three variables refer to the same object.

// Q3
var student = { name: "Vikram", age: 19 };
var temp = student;
console.log(student);
console.log(temp);
// student and temp contain references to the same memory object.

// Q4
let st = { name: "Raj", age: 18, marks: 80 };
let st2 = st;
let st3 = st;
st2.age = 20;
st3.marks = 90;
console.log(st);

// SECTION 3: Copying Objects Does NOT Create a New Object

// Q1
let obj1 = { name: "Jay", marks: 80 };
let obj2 = obj1;
obj2.marks = 95;
console.log(obj1);
console.log(obj2);
// No new object is created.

// Q2
let person = { name: "Amit", age: 21 };
let person2 = person;
person2.age = 25;
console.log(person);
// Only one object exists in memory.

// Q3
let x = { name: "Ravi", age: 20 };
let y = x;
y = { name: "Karan", age: 22 };
console.log(x);
console.log(y);
// A new object is assigned to y. The original object remains unchanged.

// Q4
let n1 = 10;
let n2 = n1;
n2 = 20;
console.log(n1, n2);

let o1 = { marks: 80 };
let o2 = o1;
o2.marks = 90;
console.log(o1, o2);
// Numbers copy values, while objects copy references.

// SECTION 4: Changes Through Any Reference Affect the Same Object

// Q1
let student1 = { name: "Arjun", marks: 75 };
let student2 = student1;
student1.name = "Karan";
student2.marks = 90;
console.log(student1);

// Q2
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s1.name = "Rahul";
s2.marks = 95;
console.log(s1);
console.log(s2);

// Q3
let std1 = { name: "Aman", course: "BCA", marks: 80 };
let std2 = std1;
let std3 = std1;
std1.name = "Jay";
std2.course = "BTech";
std3.marks = 95;
console.log(std1);

// Q4
let original = { name: "Raj", marks: 80 };
let copy = original;
copy.marks = 90;
copy = { name: "Amit", marks: 70 };
console.log(original);
console.log(copy);
// The first change affected the original object. Reassignment did not.

// SECTION 5: Real Life Example (CodingGita)

// Q1
let profile = {
    name: "Rahul",
    course: "BTech CSE AI/ML",
    marks: 85
};
let display = profile;
display.marks = 95;
console.log(profile);
console.log(display);

// Q2
let cgStudent = {
    name: "Aman",
    course: "BCA",
    marks: 80
};
let dashboard = cgStudent;
let result = cgStudent;
dashboard.course = "BTech CSE";
result.marks = 95;
console.log(cgStudent);

// Q3
let p1 = { name: "Jay", marks: 80 };
let p2 = p1;
let p3 = p1;
p2.name = "Raj";
p3.marks = 90;
console.log(p1);

// Q4
let mainProfile = { name: "Karan", marks: 75 };
let resultDisplay = mainProfile;
resultDisplay.marks = 98;
console.log(mainProfile);
// Both variables refer to the same object.

// SECTION 6: Arrays Behave the Same Way

// Q1
let arr1 = [10, 20, 30];
let arr2 = arr1;
arr2.push(40);
console.log(arr1);
console.log(arr2);
// Both variables refer to the same array.

// Q2
let numbers = [1, 2, 3];
let numbers2 = numbers;
numbers2[0] = 100;
console.log(numbers);

// Q3
let ar1 = [10, 20, 30];
let ar2 = ar1;
ar1.push(40);
ar2.pop();
console.log(ar1);
console.log(ar2);
// Only one array exists in memory.

// Q4
let values1 = [5, 10, 15];
let values2 = values1;
values1[0] = 50;
values2.push(20);
console.log(values1);

// SECTION 7: How to Truly Copy an Object

// Q1
let originalStudent = { name: "Aman", marks: 80 };
let newStudent = {
    name: originalStudent.name,
    marks: originalStudent.marks
};
newStudent.marks = 95;
console.log(originalStudent);
console.log(newStudent);

// Q2
let obj = { name: "Raj", age: 20, marks: 85 };
let objCopy = {
    name: obj.name,
    age: obj.age,
    marks: obj.marks
};
objCopy.name = "Amit";
objCopy.marks = 95;
console.log(obj);
console.log(objCopy);

// Q3
let first = { name: "Jay", marks: 80 };
let reference = first;
reference.marks = 90;
console.log(first);

let independent = {
    name: first.name,
    marks: first.marks
};
independent.marks = 100;
console.log(first);
console.log(independent);

// Q4
function copyObject(student) {
    return {
        name: student.name,
        marks: student.marks
    };
}

let original = { name: "Rahul", marks: 80 };
let copied = copyObject(original);
copied.marks = 95;
console.log(original);
console.log(copied);

// SECTION 9: Common Mistakes

// Q1
let a = { name: "Aman", marks: 80 };
let b = a;
b.marks = 95;
console.log(a);
console.log(b);

let c = {
    name: a.name,
    marks: a.marks
};
c.marks = 100;
console.log(a);
console.log(c);

// Q2
let arr = [10, 20, 30];
let arrCopy = arr;
arrCopy.push(40);
console.log(arr);
console.log(arrCopy);

let independentArray = [];
for (let i = 0; i < arr.length; i++) {
    independentArray.push(arr[i]);
}
independentArray.push(50);
console.log(arr);
console.log(independentArray);

// Q3
let obj1 = { name: "Raj", age: 20 };
let obj2 = { name: "Raj", age: 20 };
console.log(obj1 === obj2);
// False because both objects have different memory references.

// Q4
function updateStudent(student) {
    student.marks = 100;
}

let student = { name: "Aman", marks: 80 };
updateStudent(student);
console.log(student);
// The function changes the original object through its reference.
