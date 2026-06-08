let Name:string="Sharmila";
console.log(Name);


let Age:number=21;
console.log(Age);


const College:string="Nandha Engineering College";
console.log(College);


var city:string="Erode";
console.log(city);


let isPlaced:boolean=true;
console.log(isPlaced);


let ismissed:boolean=false;
console.log(ismissed);

let degree:string="B.E - Computer Science and Engineering";
console.log(degree);

const cgpa:number=8.6;
console.log(cgpa);

const country:string="India";
console.log(country);

let Passed:boolean=true;
console.log(Passed);

let data:null=null;
console.log(data);


let values:undefined=undefined;
console.log(values);

//Array
let Marks:number[]=[10,20,30,40,50,60,70,80,90,100];
console.log(Marks);

//To access the first element in the Array

console.log(Marks[0]);

//To access the last element in the Array

console.log(Marks[Marks.length-1]);

//To access the middle element in the Array

console.log(Marks[Math.floor(Marks.length/2)]);


//Using Loops
console.log("The Elements are printing using 'for' loop");
//for loop
for(let i=0;i<Marks.length;i++){
    console.log(Marks[i]);
}
console.log("The Elements are printing using 'for of' loop");
//for of loop

for(let num of Marks){
    console.log(num);
}

console.log("The Elements are printing using 'forEach' loop");
//forEach()

Marks.forEach(num=>{console.log(num);});


//String
let cities:string[]=['chennai','madurai','erode'];
console.log(cities);


let Fruits:string[]=["Apple","Mango","Orange","Grapes","Banana"];

console.log(Fruits[0]);



//Object
let Student={
    name:'sharmila',
    age:21
};

console.log(Student);

//Tuple
let Person_detail:[string,number]=['sharmila',21];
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

let fullname="Sharmila Balasubramaniyam";
let age=21;
console.log(fullname);
console.log(age);


//Type Alias 

type StudentName=string;
let names:StudentName="Sharmi";
console.log(names);


//union types

let id:string|number;
id=101;
console.log(id);
id="EMP101";
console.log(id);



//Functions

function add(a:number,b:number):number{
    return a+b;
}
console.log(add(30,30));


function stradd(a:string,b:string):string{
    return a+b;
}
console.log(stradd("shar","mila"));



function sub(a:number,b:number):number{
    return a-b;
}
console.log(sub(50,40));


function mul(a:number,b:number):number{
    return a*b;
}
console.log(mul(80,70));


function div(a:number,b:number):number{
    return a/b;
}
console.log(div(60,30));

//Arrow Functions

const adds=(a:number,b:number):number =>{
    return a+b;
}
console.log(adds(1000,3000));


//Anonymous Functions

let greet=function(){
    console.log("Hello I'm Sharmila Balasubramaniyam");
}

greet();


//Nullish Coalescing

let m=null;
console.log(m??"Hii the value is null so we will print the nullish coalescing of 'how are you?'");


//Spread Operator


let arr1=[1,2,3,4];
let arr2=[...arr1];
console.log(arr2);


//Type Assertion


let value:any="hello";
let lengthofvalue=(value as string).length;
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
        let numbers:number[]=[10,20,30];
        

    //access Elements 

        console.log(numbers[0]);
        console.log(numbers[1]);
        console.log(numbers[2]);

    
    //Updating Elements

        numbers[0]=100;
        console.log(numbers[0]);
    
    //Array Length

        console.log(numbers.length);
    
    //Traversing Arrays

        //for loop

        for(let i=0;i<numbers.length;i++){
            console.log(numbers[i]);
        }
    
        //for...of loop

        for(let num of numbers){
            console.log(num);
        }

        //forEach loop

        numbers.forEach(num=>console.log(num));

    //Array Methods

        //push() - add at the end of an array

        numbers.push(40);

        console.log(numbers.push(40));

        //pop() - remove from the end of an array

        numbers.pop();
        
        console.log(numbers.pop())

        //unshift() - add at the beginning

        numbers.unshift(5);

        console.log(numbers.unshift(5));

        //shift() - remove from beginning

        numbers.shift()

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

        let res=arr1.concat(arr2);

        console.log(res);

        //spread operator

        let result=[...arr1,...arr2];
        console.log("hii",result);

        //slice() - copies part of an array

        let r=numbers.slice(1,3);
        console.log(r)

        //splice() - add/remove elements

        numbers.splice(1,1);
    

    //Array Searching

        //find()

        let re=numbers.find(n=>n>20);
        console.log(re);

        //filter()

        let ress=numbers.filter(n=>n>20);
        console.log(ress);

        //some()

        numbers.some(n=>n>50);

        console.log(numbers.some(n=>n>50));


        //every()

        numbers.every(n=>n>0)

        console.log(numbers.every(n=>n>0));

    
    //Array Transormation

        //map()
        let doubled=numbers.map(n=>n*2);
        
        //reduce()
        let sum=numbers.reduce(
            (total,num)=>total+num,0
        );

    
    // Arrays of Objects

    let Students = [
        {
            name:"Sharmila",
            age:21,
            cgpa:8.7
        },
        {
            name:"Mohana Prasath",
            age:21,
            cgpa:8.5
        }
    ];

    console.log(Students[0].name);
    console.log(Students[0].age);
    console.log(Students[1].name);
    console.log(Students[1].age);




    // Object - an object stores data in key value pairs

    let student={
        name:"Sharmila",
        //key -> name, value ->sharmila
        age:21,
        clg:"Nandha Engineering College",
        cgpa:8.75
    };

    console.log(student);

    //Access Properties 

    //1.Dot Notation

    console.log(student.name);
    console.log(student.age);

    //2.Bracket Notation

    console.log(student["clg"]);
    console.log(student["cgpa"]);

    //Update Properties - change existing values

    student.age=22;
    console.log(student);

    //delete properties - remove a property

    delete student.age;
    console.log(student);

    //Nested Object - objects inside another objects

    let students={
        name:"Sharmila Balasubramaniyam",
        address:{
            doorno:199/4,
            street:"Bharathi Nagar",
            city:"Jambai, Bhavani",
            District:"Erode",
            Pincode:638312,
            State:"Tamil Nadu"
        }
    };

    console.log(students.name,students.address.city);


    // Objects with Arrays - object contains an array

    let students_marks={
        name:"Sharmila Balasubramaniyam",
        address:{
            doorno:199/4,
            street:"Bharathi Nagar",
            city:"Jambai, Bhavani",
            District:"Erode",
            Pincode:638312,
            State:"Tamil Nadu"
        },
        marks:[10,20,30,40,50]
    };

    console.log(students_marks.marks);
    console.log(students_marks);


    // Arrays of Objects

    let friends=[
        {
            name:"Sharmila",
            dob:"26-03-2005"
        },
        {
            name:"Mohana Prasath",
            dob:"08-08-2005"
        }
    ];
    console.log(friends);

    //to access the first student

    console.log(friends[0].name);


    //Object destructing - extract values into variables

    let st={
        namest:"Sharmila",
        //key -> name, value ->sharmila
        ages:21,
        colleges:"Nandha Engineering College",
        sem_cgpa:8.75
    };

    let {namest,ages,colleges,sem_cgpa}=st;
    console.log("Name of the Student",names);
    console.log("Age og the Student",ages);
    console.log("College Name",colleges);
    console.log("The cgap for the current semester",sem_cgpa);

    //Object.values() - returns all values

    console.log(Object.values(student));

    //Object.entries() - returns key-value pairs

    console.log(Object.entries(student));

    // Loop through entries

    for(let [key,value] of Object.entries(student)){
        console.log(key,value);
    }

    // Find topper from array of objects

    let s=[
        {
            name:"Sharmila",
            cgpa:8.6
        },
        {
            name:"Mohana Prasath",
            cgpa:9.01
        }
    ];

    let topper=s[0];
    for(let sts of s){
        if(sts.cgpa>topper.cgpa){
            topper=sts;
        }
    }
    console.log(topper);


    console.log("STUDENT MANAGEMENT SYSTEM");

    let STUDENTS=[
        {
            name:"Sharmila",
            age:21,
            clg:"Nandha Engineering College",
            year:4,
            semester:8,
            degree:"B.E",
            specialization:"Computer Science and Engineering",
            cgpa:8.6

        },
        {
            name:"Mohana Prasath",
            age:21,
            clg:"Nandha Engineering College",
            year:4,
            semester:8,
            degree:"B.E",
            specialization:"Computer Science and Engineering",
            cgpa:9.0
        },
        {
            name:"Thanvika",
            age:4,
            clg:null,
            year:null,
            semester:null,
            degree:null,
            specialization:null,
            cgpa:null
        },
        {
            name:"Yalini",
            age:11,
            clg:null,
            year:8,
            semester:null,
            degree:"School",
            specialization:null,
            cgpa:null
        },
    ];

    console.log("All Students");

    for(let ss of STUDENTS){
        console.log(ss);
    }

    let first_rank=STUDENTS[0];
    let TotCGPA=0;

    for(let sm of STUDENTS){
        TotCGPA+=sm.cgpa;

        if(sm.cgpa > first_rank.cgpa){
            first_rank=sm;
        }
    }

    console.log("First_rank Student : ");
    console.log(first_rank);
    console.log("Average CGPA");
    console.log(TotCGPA/STUDENTS.length);


    console.log("EMPLOYEE MANAGEMENT SYSTEM")

    let employees = [

    {
        id: 1,
        name: "Sharmila",
        salary: 400000
    },

    {
        id: 2,
        name: "Mohana Prasath",
        salary: 6750000
    },

    {
        id: 3,
        name: "Mola",
        salary: 1000000
    }

    ];

    console.log("All Employees");

    for(let employee of employees){
        console.log(employee);
    }

    let highestSalaryEmployee = employees[0];
    let totalSalary = 0;

    for(let employee of employees){

        totalSalary += employee.salary;

        if(employee.salary > highestSalaryEmployee.salary){
        highestSalaryEmployee = employee;
        }

    }

    console.log("Highest Salary Employee");
    console.log(highestSalaryEmployee);

    console.log("Average Salary");
    console.log(totalSalary / employees.length);


    console.log("PRODUCT CATALOG");

    let products = [

    {
        id: 1,
        name: "Laptop",
        price: 50000
    },

    {
        id: 2,
        name: "Mobile",
        price: 20000
    },

    {
        id: 3,
        name: "Tablet",
        price: 30000
    }

    ];

    console.log("All Products");

    for(let product of products){
        console.log(product);
    }

    let expensiveProduct = products[0];
    let cheapestProduct = products[0];

    for(let product of products){

        if(product.price > expensiveProduct.price){
            expensiveProduct = product;
        }

        if(product.price < cheapestProduct.price){
            cheapestProduct = product;
        }

    }

    console.log("Most Expensive Product");
    console.log(expensiveProduct);

    console.log("Cheapest Product");
    console.log(cheapestProduct);


    console.log("LIBRARY MANAGEMENT SYSTEM");

    let books = [

    {
        title: "Atomic Habits",
        author: "James Clear",
        price: 500
    },

    {
        title: "Ikigai",
        author: "Hector Garcia",
        price: 400
    },

    {
        title: "Psychology of Money",
        author: "Morgan Housel",
        price: 600
    }

    ];

    console.log("All Books");

    for(let book of books){
        console.log(book);
    }

    let costlyBook = books[0];
    let cheapBook = books[0];

    for(let book of books){

        if(book.price > costlyBook.price){
            costlyBook = book;
        }

        if(book.price < cheapBook.price){
            cheapBook = book;
        }

    }

    console.log("Costliest Book");
    console.log(costlyBook);

    console.log("Cheapest Book");
    console.log(cheapBook);








   


