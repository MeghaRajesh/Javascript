const cart = ["Apple", "Banana"];
const newItem = "Mango";
const newCart = [...cart, newItem];
console.log(newCart);


const user = { name: "Alice", age: 25 };
const updatedUser = { ...user, age: 36 };
console.log(updatedUser);