//Exercise1
const nums = [1, 2, 3, 4];
console.log(nums.map(x=>x*2));

//Exercise2
const marks = [45, 78, 23, 89, 90];
console.log(marks.filter(x=>x<50));

//Exercise3
const cart = [
  { name: 'Pen', price: 20 },
  { name: 'Notebook', price: 50 }
];
console.log(cart.reduce((acc,curr)=>acc+curr.price,0));

//Exercise4
const users = ['Ram', 'Shyam', 'Geeta'];
users.forEach(x=>console.log("Hi, "+x));

//Exercise5
//Find the first product with price > 100.
const products = [
  { name: 'Pen', price: 20 },
  { name: 'Mouse', price: 150 }
];
var res=products.find(x=>x.price>100);
console.log(res.name);


//Exercise6
// Are any students below pass mark?
// Did all employees complete onboarding?
const scores = [70, 80, 90];
console.log(scores.some(x=>x<50));

const employees = [
  { name: 'A', onboarded: true },
  { name: 'B', onboarded: true }
];
console.log(employees.every(x=>x.onboarded));


//Exercise7
// Sort users by age.
const user = [
  { name: 'Ravi', age: 25 },
  { name: 'Meena', age: 21 }
];
user.sort((a , b)=>a.age-b.age);
user.forEach(x=>console.log(x));
