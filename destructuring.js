//destructuring a number

number = [10, 20, 30, 40, 50];
let [first, second, third, fourth, fifth, sixth] = number;
console.log(first, second, third, fourth, fifth, sixth);
/*------------------------------------------------- */
//destructuring a object

let obj = {
    name: "raj",
    age: 20,
    location: {
        city: "Hyderabad",
        area: "Hitech City",
        phone: {
            primarynumber: 123456789,
            secondarynumber: 987654321
        }
    }
}

//console.log(height); // cannot access because it is let and it will be in temporal dead zone
let { name, age, height } = obj;
console.log(name, age);
console.log(typeof (name));
console.log(height);    //undefined because no value is given

let { location: { vuru, veedhi, mobile } } = obj;
console.log(vuru, veedhi, mobile); //it does not work because object properties should match

/*------------------------------------------------- */

let obj = {
    name: "raj",
    age: 20,
    location: {
        city: "Hyderabad",
        area: "Hitech City",
        phone: {
            primarynumber: 123456789,
            secondarynumber: 987654321
        }
    }
}

let { location: { city, area } } = obj;
console.log(city, area);

let { name: username, age: userage } = obj;
console.log(username, userage);

/**---------------------------- */

const arr = [10, 20, 30];

let [a, b, c, d = 40] = arr;
console.log(a, b, c, d);

/*--------using rest operator--------------*/

let arr1 = [1, 2, 3, 4, 5, 6, 7];
let [a, b, ...c] = arr1;
console.log(a, b, c);
c.forEach(element => {
    console.log(element);

});

//swapping variables

let a = 10, b = 20, c;
c = a;
a = b;
b = c;
console.log(a, b, c);

//with destructuring swapping is simple

let a = 10, b = 20;

[a, b] = [b, a];

console.log(a, b);

//Nested array destructuring

let arr2 = [10, 20, ["raj", "prakash"], { age: 20, city: "hyderabad" }];

let [, , [name, lastname], { age, city }] = arr2;

let [a, b, ...c] = arr2;
console.log(a, b, c);
console.log(typeof (c));
console.log(Array.isArray(c));

//------------------------------

let arr = [10, 20, 30];

console.log(Object.getPrototypeOf(arr) === Array.prototype);
/*------------------------------------ */
const obj = {
    name: "Raj",
    age: 20,
    city: "Hyderabad"
};

const { name, ...rest } = obj;
console.log(name, rest);

let [age, city] = Object.values(rest);
console.log(age, city);


// let { age, city } = rest;
// console.log(age, city);

//destructuring in Function Parameters

function tv(...specifications){
    [name,size,price] = specifications;
    console.log(name,size,price);
}

tv("lumio",50,"30k");

//destructuring in Function Parameters using objects

function tv({name,size = 55,price}){

    console.log(name,size,price);
}

tv({name: "lumio", size: undefined, price: "30k"});