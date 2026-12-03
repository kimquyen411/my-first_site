//

const fruits = ["Banana", "Orange","Apple", "Mango"];
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

//Step 3
fruits.push("Lemon");
console.log(fruits);
fruits.pop();
fruits.unshift("Kiwi"); //insert Kiwi to the first of the array
console.log(fruits);
fruits.shift(); //remove the first element in the array
console.log(fruits.length);// 4

//Step 4
//forEch and for loop give the same result
for (let i = 0; i < fruits.length; i++){
    console.log(fruits[i]);
}
fruits.forEach(fruit => console.log(fruit));

//Step 5
console.log(fruits.toString()); //A string: Banana,Orange,Apple,Mango
console.log(Array.isArray(fruits));// true

//Step 6
const person  = {
    name: "Sourav",
    age: 23
}
//Both ways work
console.log(person.name);// Sourav
console.log(person["age"]);// 23

//Step 7
person.age = 24;
person.city = "Noida";
console.log(person);
delete person.city;
console.log(person.city);//undefined

//Step 8


//Step 9
const names = ["Ana", "Ben", "Cy"];
for (let i = 0; i <= names.length; i++){
    console.log(names[i]); //undefined, we need to set i < names.length
}