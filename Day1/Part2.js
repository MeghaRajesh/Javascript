//map() Double salaries:
const salaries = [3000, 4500, 5000];
console.log(salaries.map(x=>x*2));

//filter() Filter employees by role:
const employees = [
  { name: 'A', role: 'Admin' },
  { name: 'B', role: 'User' }
];
console.log(employees.filter(x=>x.role==="Admin"));
console.log(employees.filter(x=>x.role==="User"));

//reduce() Find average age:
const ages = [22, 34, 28, 26];
var sum=ages.reduce((acc,curr)=>acc+curr,1);
console.log(sum/ages.length);

//forEach() Log message with index:
const items = ['apple', 'banana'];
items.forEach(x=>console.log(items.indexOf(x) + ":" +x));

//find() Find the first even number > 10.
const arr=[2,4,23,24,12];
console.log(arr.find(x=>x%2===0 && x>10));

//some()/every() • Any price > 100? • All students passed?

const cart = [
  { name: 'Pen', price: 20 },
  { name: 'Notebook', price: 50 }
];
console.log(cart.some(x=>x.price>100));

const students = [
  { name: "Alice", score: 72 },
  { name: "Bob", score: 60 },
  { name: "Charlie", score: 45 }
];
console.log(students.every(x=>x.score>40));

//sort() Sort by string length.

const item = ['apple', 'banana','pear'];
item.sort((a,b)=>a.length-b.length);
console.log(item);


// ------------------------------------------------
//Practical Test
const books = [
  { title: 'A', price: 120 },
  { title: 'B', price: 80 },
  { title: 'C', price: 200 },
];

console.log(books.filter(x=>x.price>100));
books.forEach(x=>console.log(x.title));
console.log(books.reduce((acc,curr)=>acc+curr.price,0));
console.log(books.some(x=>x.price<100));
books.sort((a,b)=>b.price-a.price);
console.log(books);

// ------------------------------------------------
//Set2

const studentList = [
  { name: "Sam", score: 70 },
  { name: "susan", score: 60 },
  { name: "Alice", score: 85 },
  { name: "Steve", score: 50 },
  { name: "bob", score: 45 }
];
//Get all uppercase names that start with ‘S’
console.log(studentList.map(x=>x.name)
                        .filter(x=>x.charAt(0)==="S"));

//Filter orders above ₹5000 and from Delhi
const orders = [
  { id: 1, customer: "Raj", amount: 3200, city: "Mumbai" },
  { id: 2, customer: "Simran", amount: 7000, city: "Delhi" },
  { id: 3, customer: "John", amount: 8000, city: "Bangalore" },
  { id: 4, customer: "Priya", amount: 6000, city: "Delhi" }
];
console.log(orders.filter(x=>x.amount>5000 && x.city==="Delhi"));


//reduce() + map() Calculate tax-inclusive prices and get total
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "Tablet", price: 15000 }
];
console.log(products.map(x=>x.price*1.18));

//forEach() with condition Log only odd numbers
const nos = [22, 33, 28, 26];
nos.forEach(x=>{
    if(x%2!==0){
        console.log(x);
    }
});


//find() advanced Find user with last name 'Singh'
const users = [
  { id: 1, firstName: "Raj", lastName: "Mehta" },
  { id: 2, firstName: "Simran", lastName: "Kaur" },
  { id: 3, firstName: "Amit", lastName: "Singh" },
  { id: 4, firstName: "Neha", lastName: "Verma" }
];
console.log(users.find(x=>x.lastName==="Singh"));


//some()/every() use case • Any task not complete? • All fields filled?
const tasks = [
  { id: 1, title: "Do homework", completed: true },
  { id: 2, title: "Wash dishes", completed: false },
  { id: 3, title: "Read book", completed: true }
];
console.log(tasks.some(x=>x.completed===false));
const form = [
  { field: "Name", filled: true },
  { field: "Email", filled: false }
];
console.log(form.every(x=>x.filled));


//sort() with tie-breakers
const players = [
  { name: "Rohit", score: 85 },
  { name: "Virat", score: 95 },
  { name: "Hardik", score: 80 },
  { name: "KL Rahul", score: 70 },
];
players.sort((a,b)=>a.score-b.score);
console.log(players);


//---------------------------------------------------------------
//MiniProject Test
const people = [
  { name: 'Arya', age: 22 },
  { name: 'John', age: 34 },
  { name: 'Kiran', age: 29 },
];
console.log(people.filter(x=>x.age<30));
console.log(people.map(x=>x.name));
var sum=people.reduce((acc,curr)=>acc+curr.age,0);
console.log(sum/people.length);
console.log(people.some(x=>x>40));
console.log(people.sort((a,b)=>a.age-b.age));


//----------------------------------------------------------------
//Mini Assessment
const data = [
  { id: 1, city: 'Mumbai', temp: 35 },
  { id: 2, city: 'Chennai', temp: 40 },
  { id: 3, city: 'Delhi', temp: 30 },
];
console.log(data.filter(x=>x.temp>32));
console.log(data.reduce((acc,curr)=>acc+curr.temp,0));
console.log(data.map(x=>x.city));
console.log(data.some(x=>x<25));
data.sort((a,b)=>a.temp-b.temp);
console.log(data);


//----------------------------------------------------------------
//Full Coding Challenge
const movies = [
  { title: "Inception", rating: 4 },
  { title: "Interstellar", rating: 5 }
];

movies.map(movie => {
  console.log(`${movie.title}: ${"⭐".repeat(movie.rating)}`);
});


const search = "in";
const results = movies.filter(movie =>
  movie.title.includes(search)
);
console.log(results);

const userz = [
  { id: 1, name: "Megha" },
  { id: 2, name: "Rajesh" }
];

const userMap = userz.reduce((acc, user) => {
  acc[user.id] = user.name;
  return acc;
}, {});

console.log(userMap);

const classes = [
  { grade: "A", students: ["Megha", "Raj"] },
  { grade: "B", students: ["Tom", "Jerry"] }
];

classes.forEach((cls, i) => {
  console.log(`Class ${i + 1}: Grade ${cls.grade}`);
  cls.students.forEach((name, j) => {
    console.log(`  Student ${j + 1}: ${name}`);
  });
});


const apiResults = [
  { id: 101, title: "JavaScript Basics" },
  { id: 102, title: "React Hooks" }
];

const course = apiResults.find(c => c.id === 102);
console.log(course);


const formFields = [
  { name: "email", value: "test@example.com" },
  { name: "password", value: "" }
];

const isFormValid = formFields.every(field => field.value.trim() !== "");
console.log(isFormValid); 

const hasEmptyFields = formFields.some(field => field.value.trim() === "");
console.log(hasEmptyFields); 


const taskz = [
  { task: "A", due: "2025-07-03", priority: 2 },
  { task: "B", due: "2025-07-02", priority: 1 },
  { task: "C", due: "2025-07-02", priority: 3 }
];

taskz.sort((a, b) => {
  const dateDiff = new Date(a.due) - new Date(b.due);
  return dateDiff !== 0 ? dateDiff : b.priority - a.priority;
});

console.log(taskz);


//----------------------------------------------------------------
//Final Practice Test
const inventory = [
  { name: 'Laptop', qty: 4, price: 50000 },
  { name: 'Mouse', qty: 10, price: 500 },
  { name: 'Monitor', qty: 3, price: 15000 }
];
console.log(inventory.filter(x=>x.qty<5));
console.log(inventory.reduce((acc,curr)=>acc+curr.price,0));
console.log(inventory.map(x=>x.name));
console.log(inventory.some(x=>x.price<1000));
console.log(inventory.sort((a,b)=>(a.qty*a.price-b.qty*b.price)));


//JavaScript Advanced Practice
const product = ["Laptop", "Mobile", "Mouse", "Monitor"];
const userInput = "mo";
const result = product.filter(item =>
  item.toLowerCase().includes(userInput.toLowerCase())
);
console.log(result);


const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const frequency = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(frequency);


const school = [
  { className: "A", students: ["Megha", "Raj"] },
  { className: "B", students: ["Sara", "Tom"] }
];
school.forEach((cls, i) => {
  console.log(`Class ${cls.className}:`);
  cls.students.forEach((student, j) => {
    console.log(`  Student ${j + 1}: ${student}`);
  });
});


const user1 = [
  { id: 1, name: "Megha", role: "admin" },
  { id: 2, name: "Raj", role: "user" },
  { id: 3, name: "Tom", role: "admin" }
];
const foundUser = user1.find(
  user => user.role === "admin" && user.name.startsWith("M")
);
console.log(foundUser);

const formInputs = [
  { field: "username", value: "megha" },
  { field: "email", value: "megha@gmail.com" },
  { field: "password", value: "" }
];
const formValid = formInputs.every(input => input.value.trim() !== "");
console.log("Form valid:", formValid); 
const hasEmpty = formInputs.some(input => input.value.trim() === "");
console.log("Has empty fields:", hasEmpty); 

const names = ["Priya", "Riya", "Sreya", "Hrudya"];
names.sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
console.log(names);