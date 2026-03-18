const user = {
    name: "raj",
    age: 20,
    city: "hyderabad"
};

// for (const key in user){
//     console.log(key);
// }

sample = Object.entries(user);
console.log(sample);
console.log(typeof(sample));
console.log(Object.getPrototypeOf(sample));

for(let data of Object.entries(user)){
    console.log(data);
}

// Object.keys(user).forEach(element => {
//     console.log(element);
// });


function hello(){
    console.log("Hi");


}

console.log(hello.toString());
console.log(typeof(hello));
console.log(hello instanceof Object);
console.log(hello instanceof Function);