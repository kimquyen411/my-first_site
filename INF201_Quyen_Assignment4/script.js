//Task 2
let numVisits = 0;
let name = "Quyen";
let isValid = true;
let food;
let age = null;
console.log(typeof numVisits); // number
console.log(typeof name); //string
console.log(typeof isValid);//boolean
console.log(typeof food);//undefined
console.log(typeof age);
/*For age, it returns "object" type */

//Task 3
//Predictions
/*
52
undefined // I initally thought a string couldn't minus a number
undefined // I thought a string couldn't multiply each other
3.5
1 
false 
false // I thought the value of an empty string was different from 0
true 
false
true
false
 */
console.log("5" + 2);// 52
console.log("5" - 2);//3 
console.log("5" * "2");//10
console.log(7/2);//3.5
console.log(10 % 3);//1
console.log(0 === "");//fasle
console.log(0 == "");//true
console.log(0 !== "");//true
console.log(true && false);//false
console.log(false || true);//true
console.log(!true);//false
console.log("Total favorite food: " + 3);

//Task 4
let visitCount = 0;
if (visitCount >= 100){
    console.log("Great!");
}
else if (visitCount < 100 && visitCount >= 50 ){
    console.log("OK!");
}
else{
    console.log("Need improvement!");
}
let nameInput = document.getElementById("name-input").value;
if (nameInput === ""){
    document.getElementById("greeting").textContent = "Please type your name!";
}

//Task 5
function greetVisitor(name){
    if (name === ""){
        return "Please type your name!";
    }
    else{
        return "Hello, " + name + "!";

    }
}

function updateCounter(count){
    return "Visits: " + count;
}

function renderList(){
    let ideaList = document.getElementById("idea-list")
    ideaList.textContent ="";

    if(projects.length === 0){
        ideaList.textContent = "There are no ideas yet.";
        return;
    }
    //Task 7
    for (let i = 0; i < projects.length; i++){
        let item = document.createElement("p");
        item.textContent = projects[i].title;
        ideaList.appendChild(item);
    }
}

//Task 6
let ideaNames = ["Banh mi", "Bun thit nuong", "Banh canh cua", "Banh canh bot loc"];
console.log(ideaNames.length);//4
console.log(ideaNames[1]); // bun thit nuong

let visitorProfile ={
    numVisits: 0,
    name: "Quyen",
    favFood: "banh mi"
};
console.log(visitorProfile.favFood);
console.log(visitorProfile["numVisits"]);

let projects = [
    {id: 1, title: "Goi cuon", done: true},
    {id: 2, title:"Banh trang hanh", done: false},
    {id:3, title:"Banh trang tron", done: true}
];

//Task 7
let numOfFavFood = [3, 2, 8, 10, 1];
let total = 0;
for(let i = 0; i < numOfFavFood.length; i++){
    total += numOfFavFood[i];
}
console.log("Total is: " ,total);

let countDown = 5;
while(countDown >= 1){
    console.log(countDown);
    countDown--;
}
//if we forgot to change the counter inside the while loop, the countDown would always 5 and always be true. It would be an infinite loop.

//Task 8
const heading = document.getElementById("interactive-heading");
const visitBtn = document.getElementById("visit-btn");
const nameInpt = document.getElementById("name-input");
const greeting = document.getElementById("greeting");
const addBtn = document.getElementById("add-btn");
const toggleBtn = document.getElementById("toggle-btn");
const ideasList = document.getElementById("idea-list");

visitBtn.addEventListener("click", function(){
    visitCount++;
    visitorProfile.numVisits = visitCount;
    visitBtn.textContent = updateCounter(visitCount);
});
nameInpt.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        greeting.textContent = greetVisitor(nameInpt.value);
    }
});

toggleBtn.addEventListener("click", function(){

    if(ideasList.style.visibility === "hidden"){
        ideasList.style.visibility = "visible";
        toggleBtn.textContent = "Hide Dish Ideas";
    }
    else{
        ideasList.style.visibility = "hidden";
        toggleBtn.textContent = "Show Dish Ideas";
    }
    
});
let indexName = 0;
addBtn.addEventListener("click", function(){
    let newDish = {
        id:projects.length +1, 
        title: ideaNames[indexName],
        done: false
    }
    indexName++;
    projects.push(newDish);
    renderList();
})
renderList();
/*textContent is only for showing the text to visitor. 
However, innerHTML allows injecting HTML code directly to the page, which can be dangerous if someone with bad intentions types HTML tags instead of a regular name.
*/
