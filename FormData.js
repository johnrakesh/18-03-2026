const form = document.getElementById("myForm");

const formData = new FormData(form);

let [username,email] = formData;
console.log(username,email);

for (let item of formData) {
    console.log(item);
}
formData.append("gender","male");

//convert formData to array
const arr = [...formData];
console.log(arr);

//convert formData to Object

const obj = Object.fromEntries(formData);
console.log(obj);

//get the value using get if field is known

const user = formData.get("username");
console.log(user);

//to see prototype of formData
console.log(Object.getPrototypeOf(formData));

let sample = formData.entries();
console.log(sample); // it doesnt show anything because formData.entries() returns the iterator object

formData.set("username","Prakash");
console.log(formData.get("username"));

formData.append("username","Raj");
formData.append("username","paul");

console.log(formData.getAll("username"));

//delete all the usernames

formData.delete("username");
for (let item of formData) {
    console.log(item);
}

