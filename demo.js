let arr=[1,2,3,4,5,6];
let strg=["mango","apple","orange"];
const people = [
  { name: "Megha", age: 25 },
  { name: "Rajesh", age: 30 },
  { name: "Sneha", age: 28 }
];

const students = [
  { name: "Megha", passed: true },
  { name: "Rajesh", passed: true },
  { name: "Sneha", passed: false }
];

const nestedArr=[[1, 2], [3, 4]];

// //map
// arr.map(x=>console.log(x*x));

// console.log(strg.map(x=>x.toUpperCase()));

// console.log(arr.map(x=>x+10));


// console.log(people.map(x=>x.name));

// console.log(arr.map(x=>x*x));

/*----------------------------------------------------------------------------------------------------*/

// //filter
// arr.filter(x=>x%2==0)
// // .forEach(x=>console.log(x));
// console.log(strg.filter(x=>x.length>5));
// console.log(students.filter(x=>x.passed===true));


/*----------------------------------------------------------------------------------------------------*/


// //reduce
 //sum
// var result=arr.reduce((acc,curr)=>acc+curr,0);
// console.log(result);
// //min
// var result=arr.reduce((acc,curr)=>(acc<curr)?acc:curr,arr[0]);
// console.log(result);
// //max
// var result=arr.reduce((acc,curr)=>(acc>curr)?acc:curr,arr[arr.length-1]);
// console.log(result);
//avg
// var result=arr.reduce((acc,curr)=>acc+curr,0);
// console.log(result/arr.length);
// //count
// var count=arr.reduce((acc)=>{
//     return acc+1;
// },0);
// console.log(count);

var result=nestedArr.reduce((acc,curr)=>{
    return acc.concat(curr)
},[]);
console.log(result);

/*----------------------------------------------------------------------------------------------------*/


// //find
// var res=arr.find(x=>x>3 && x<11);
// console.log(res);

// var lst=[...arr].reverse().find(x=>x>3 && x<11);
// console.log(lst);

// var last=arr.findLast(x=>x>3);
// console.log(last);


/*----------------------------------------------------------------------------------------------------*/


// //some
// var sme=arr.some(x=>x>12);
// console.log(sme);


/*----------------------------------------------------------------------------------------------------*/


// //every
// var evry=arr.every(x=>x>1);
// console.log(evry);


/*----------------------------------------------------------------------------------------------------*/


//sort
// console.log(arr.sort((a,b)=>a-b));
// console.log(arr.sort((a,b)=>b-a));

// console.log(strg.sort());
// console.log(people.sort((a,b)=>a.age-b.age));
