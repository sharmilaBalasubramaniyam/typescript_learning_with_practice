"use strict";
let Name = "Sharmila";
console.log(Name);
let Age = 21;
console.log(Age);
const College = "Nandha Engineering College";
console.log(College);
var city = "Erode";
console.log(city);
let isPlaced = true;
console.log(isPlaced);
let ismissed = false;
console.log(ismissed);
let degree = "B.E - Computer Science and Engineering";
console.log(degree);
const cgpa = 8.6;
console.log(cgpa);
const country = "India";
console.log(country);
let Passed = true;
console.log(Passed);
let data = null;
console.log(data);
let values = undefined;
console.log(values);
//Array
let Marks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log(Marks);
//To access the first element in the Array
console.log(Marks[0]);
//To access the last element in the Array
console.log(Marks[Marks.length - 1]);
//To access the middle element in the Array
console.log(Marks[Math.floor(Marks.length / 2)]);
//Using Loops
console.log("The Elements are printing using 'for' loop");
//for loop
for (let i = 0; i < Marks.length; i++) {
    console.log(Marks[i]);
}
console.log("The Elements are printing using 'for of' loop");
//for of loop
for (let num of Marks) {
    console.log(num);
}
console.log("The Elements are printing using 'forEach' loop");
//forEach()
Marks.forEach(num => { console.log(num); });
//String
let cities = ['chennai', 'madurai', 'erode'];
console.log(cities);
let Fruits = ["Apple", "Mango", "Orange", "Grapes", "Banana"];
console.log(Fruits[0]);
//Object
let Student = {
    name: 'sharmila',
    age: 21
};
console.log(Student);
//Tuple
let Person_detail = ['sharmila', 21];
console.log(Person_detail);
//Enum
// enum colors{
//     Red,
//     Green,
//     Blue
// }
// console.log(colors.Green);
//Type Inference - create a variables without specifying types
//check what typescript infers
let fullname = "Sharmila Balasubramaniyam";
let age = 21;
console.log(fullname);
console.log(age);
let names = "Sharmi";
console.log(names);
//union types
let id;
id = 101;
console.log(id);
id = "EMP101";
console.log(id);
//Functions
function add(a, b) {
    return a + b;
}
console.log(add(30, 30));
function stradd(a, b) {
    return a + b;
}
console.log(stradd("shar", "mila"));
function sub(a, b) {
    return a - b;
}
console.log(sub(50, 40));
function mul(a, b) {
    return a * b;
}
console.log(mul(80, 70));
function div(a, b) {
    return a / b;
}
console.log(div(60, 30));
//Arrow Functions
const adds = (a, b) => {
    return a + b;
};
console.log(adds(1000, 3000));
//Anonymous Functions
let greet = function () {
    console.log("Hello I'm Sharmila Balasubramaniyam");
};
greet();
//Nullish Coalescing
let m = null;
console.log(m ?? "Hii the value is null so we will print the nullish coalescing of 'how are you?'");
//Spread Operator
let arr1 = [1, 2, 3, 4];
let arr2 = [...arr1];
console.log(arr2);
//Type Assertion
let value = "hello";
let lengthofvalue = value.length;
console.log(lengthofvalue);
//typeof,  instanceof,  in,   truthiness,  equality,   type predicates
// type inference
//        |
// type alias
//      |
//  union Types
//      |
//  functions
//      |
//  arrow functions
//      |
//  anonymous functions
//      |
//  operators
//      |
//  nullish coalescing
//      |
//  spread operator
//      |
//  type assertion
//      |
//  type narrowing
//      |
//  keyof
//conditions
//loops (advance)
//arrays (advance)
//interfaces classes
//Arrays
// An array is a collection of values stored in a single variable.
//  1. array Creation 
let numbers = [10, 20, 30];
//access Elements 
console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);
//Updating Elements
numbers[0] = 100;
console.log(numbers[0]);
//Array Length
console.log(numbers.length);
//Traversing Arrays
//for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
//for...of loop
for (let num of numbers) {
    console.log(num);
}
//forEach loop
numbers.forEach(num => console.log(num));
//Array Methods
//push() - add at the end of an array
numbers.push(40);
console.log(numbers.push(40));
//pop() - remove from the end of an array
numbers.pop();
console.log(numbers.pop());
//unshift() - add at the beginning
numbers.unshift(5);
console.log(numbers.unshift(5));
//shift() - remove from beginning
numbers.shift();
console.log(numbers.shift());
//includes() 
numbers.includes(20);
console.log(numbers.includes(20));
//indexOf()
numbers.indexOf(20);
console.log(numbers.indexOf(20));
//reverse()
numbers.reverse();
console.log(numbers.reverse());
//sort()
numbers.sort();
console.log(numbers.sort());
//concat()
let res = arr1.concat(arr2);
console.log(res);
//spread operator
let result = [...arr1, ...arr2];
console.log("hii", result);
//slice() - copies part of an array
let r = numbers.slice(1, 3);
console.log(r);
