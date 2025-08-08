//Challenge: Check All Numbers Are Positive
const nums = [4, 6, 7, 9];
console.log(nums.every(x=>x>0));

//Challenge: Find First Even Number
const numbers = [1, 3, 5, 6, 7, 8];
console.log(numbers.find(x=>x%2===0));

//Challenge: Print All Items with Index
const fruits = ["apple", "banana", "cherry"];
fruits.forEach(x=>(
    
    console.log(fruits.indexOf(x)+":"+x)
));

//Challenge: Check for Negative Numbers
const numbs = [4, -2, 7, 9];
console.log(numbs.some(x=>x<0));

//Challenge: Sort Numbers Ascending
const numb = [40, 100, 1, 5, 25];
numb.sort((a,b)=>a-b);
console.log(numb);