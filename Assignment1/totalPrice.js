const items = [
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "Book", price: 30, category: "literature" },
  { name: "Phone", price: 800, category: "electronics" }
];
var sum=items.filter(x=>x.category==="electronics").reduce((acc,curr)=>acc+curr.price,0);
console.log(sum);