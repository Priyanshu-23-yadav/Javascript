//Primitive

// 7 types: String,Number, Boolean,null, undefined,Symbol,BigInt




// Reference (Non Primitive)

//Array, Objects, Functions

const heros = ["ironman", "hulk"] // square brackets ke andar wala array hota hai
let myObj = {   // object ka naam bhi decide kar sakte hai
    name: "prinyanshu",  // curly braces ke andar wala object hota hia
    age: 20
}

// declare function
const myFunction = function(){
  //  console.log("hello");

    
}
//console.log(typeof myFunction); // returns function

    

// ************************************* 

// Stack(primitive)  heap(non primitive)

let myYoutubename = "priyanshu"

let anothername = myYoutubename
anothername = "chaiarucode"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@google.com"
    
}

let userTwo = userOne

userTwo.email = "priyanshu@google.com"

console.log(userOne.email);
console.log(userTwo.email);
