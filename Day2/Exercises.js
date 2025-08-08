// // Section 2: JavaScript Hands-On (60 mins)
// 1.	Spread & Rest Practice:
//   	Write a function that accepts any number of arguments and returns their sum using the rest operator.
// function findSum([...arr]) {
//     sum = 0;
//     for (var i of arr) {
//         sum += i;
//     }
//     console.log(sum);
// }
// var arr = [1, 2, 3, 4, 5];
// findSum(arr);


// 2.	Destructuring Exercise:
//  	Given an object person = {name: "John", age: 30, location: { city: "Delhi", zip: 110001 }}, extract city and age using destructuring.
// var person = { name: "John", age: 30, location: { city: "Delhi", zip: 110001 } };
// var { age, location: { city } } = person;
// console.log(age);
// console.log(city);


// // 3.	Array Transformation:
//  	Use map() to convert ["apple", "banana"] into ["APPLE", "BANANA"].
//  	Use filter() to remove all odd numbers from [1, 2, 3, 4, 5].
// var fruits = ["apple", "banana"];
// console.log(fruits.map(x => x.toUpperCase()));
// var nums = [1, 2, 3, 4, 5];
// console.log(nums.filter(x => x % 2 === 0));


// // 4.	Async/Await Practice:
//  	Fetch data from https://jsonplaceholder.typicode.com/users and console log the first 3 usernames using async/await.
// process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

// const fn2 = async () => {
//   try {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users');
//     const data = await res.json();

//     for (let i = 0; i < 3; i++) {
//       console.log(data[i].username);
//     }
    
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// };

// fn2();



// /*----------------------------------------------------------------------------------------*/
// //Mini Project
// // •	Fetch and list users from the JSON API.
// // •	Allow filtering users by city.
// // •	Show full user details on card click.
// // •	Use object/array destructuring, map, filter, and async/await.
// process.env['NODE_TLS_REJECT_UNAUTHORIZED']='0';
// const fn2 = async () => {
//     try {
//         var res = await fetch('https://jsonplaceholder.typicode.com/users/1');
//         const data = await res.json();
//         console.log(data.username);
       
//     } catch (err) {
//         console.log(err);
//     }
// }
// fn2();


/*----------------------------------------------------------------------------------------*/
//MiniProject
// •	Fetch and list users from the JSON API.
// •	Allow filtering users by city.
// •	Show full user details on card click.
// •	Use object/array destructuring, map, filter, and async/await.
// process.env['NODE_TLS_REJECT_UNAUTHORIZED']='0';
// const fn1 = async () => {
//     try {
//         var res = await fetch('https://jsonplaceholder.typicode.com/users/1');
//         const data = await res.json();
//         console.log(data);
//     } catch (err) {
//         console.log(err);
//     }
// }
// fn1();


/*----------------------------------------------------------------------------------------*/

//Set2
// 1.	Immutability Exercise:
// o	Clone an array of objects using spread operator.
// o	Modify a nested property without affecting original.
// qqqqqqqqqqqq

// 2.	Map & Reduce:
// o	Given [1, 2, 3, 4], use reduce() to find product of numbers.
// o	Use map() to square each element.
// const nums=[1, 2, 3, 4];
// console.log(nums.reduce((acc,curr)=>acc*curr,1));
// console.log(nums.map(x=>x*2));

// // 3.	Object Merging with Spread:
// // o	Merge { a: 1 } and { b: 2 } into a new object.

// const obj1={a:1};
// const obj2={b:2};
// const merged={...obj1,...obj2};
// console.log(merged);


// 4.	Async Function Refactor:
// o	Convert a fetch(...).then(...).catch(...) chain into async/await style.
// process.env['NODE_TLS_REJECT_UNAUTHORIZED']='0';
// const fn2 = async () => {
//     try {
//         var res = await fetch('https://jsonplaceholder.typicode.com/users/1');
//         const data = await res.json();
//         console.log(data.username);
       
//     } catch (err) {
//         console.log(err);
//     }
// }
// fn2();


// /*----------------------------------------------------------------------------------------*/

// //Set3
// // 1.	Complex Destructuring:
// // o	Extract city and zipcode from a nested address object.
// const user = {
//   id: 1,
//   name: "John Doe",
//   address: {
//     street: "123 Main St",
//     city: "Delhi",
//     zipcode: "110001"
//   }
// };
// var{address:{zipcode,city}}=user;
// console.log(city);
// console.log(zipcode);

// // // 2.	Using Every & Some:
// // // o	Check if all numbers in [10, 20, 30] are > 5
// // // o	Check if some numbers are > 25
// const nos=[10, 20, 30];
// console.log(nos.every(x=>x>5));
// console.log(nos.some(x=>x>25));

// // // // 3.	Array to Object Conversion:
// // // // o	Convert [["name", "John"], ["age", 30]] to an object.
// const arr=[["name", "John"], ["age", 30]];
// const obj={...arr};
// console.log(obj);

// // 4.	Async Error Handling:
// // o	Wrap an async fetch call in try/catch and show fallback message on error.
process.env['NODE_TLS_REJECT_UNAUTHORIZED']='0';
const fn2 = async () => {
    try {
        var res = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await res.json();
        console.log(data);
       
    } catch (err) {
        console.log(err);
    }
}
fn2();




/*----------------------------------------------------------------------------------------*/
//Set4
// // 1.	Sort Numbers Asc/Desc:
// // o	Sort [5, 2, 9, 1] in ascending and descending order.
// const nums=[5, 2, 9, 1];
// console.log(nums.sort((a,b)=>a-b));
// console.log(nums.sort((a,b)=>b-a));

// // 2.	Chained Array Methods:
// // o	Filter even numbers, square them, and reduce to sum.
// console.log(nums.filter(x=>x%2==0).map(x=>x*x).reduce((acc,curr)=>acc+curr,0));

// 3.	Nested Array Destructuring:
// o	Extract elements from [[1, 2], [3, 4]]
// const arr=[[1, 2], [3, 4]];
// var [[a,b],[c,d]]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// 4.	Async POST request:
// o	Use async/await to POST dummy data and log response.
// process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

// const fn2 = async () => {
//     const dummyData = {
//       name: "Megha Rajesh",
//       email: "megha@gmail.com",
//       username: "megha"
//     };
//   try {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users',{
//         method:"POST",
//     headers:{
//         "Content-Type":"application/json"},
    
//     body:JSON.stringify(dummyData)

//   });
//     const data = await res.json();
// console.log("Name:", data.name);
//     console.log("Username:", data.username);
//     console.log("Email:", data.email);
    
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// };

// fn2();
