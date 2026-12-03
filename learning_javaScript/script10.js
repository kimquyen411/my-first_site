console.log("Hello from JavaScript!");
 
const course = "Web Design";   // const: a value that will not change
let weekNumber = 10;           // let: a value that can change
weekNumber = 11;
 
console.log(course, weekNumber);

function greet(name) {
    return "Hello, " + name + "!";
  }
   
  console.log(greet("Maria"));  // Hello, Maria!
  console.log(greet("James"));  // Hello, James!
  
function checkGrade(score) {
    if (score >= 90) {
      return "A";
    } else if (score >= 80) {
      return "B";
    } else if (score >= 70) {
      return "C";
    } else {
      return "Needs improvement";
    }
  }
   
  console.log(checkGrade(95));  // A
  console.log(checkGrade(72));  // C
  console.log(checkGrade(40));  // Needs improvement

// 1. Name: at least 2 characters after removing extra spaces
function validateName(name) {
    const trimmed = name.trim();
   
    if (trimmed === "") {
      return "Name is required.";
    } else if (trimmed.length < 2) {
      return "Name must be at least 2 characters.";
    }
    return "";   // valid
  }
   
  // 2. Email: one @ sign and a dot after it
  function validateEmail(email) {
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   
    if (trimmed === "") {
      return "Email is required.";
    } else if (!emailPattern.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    return "";
  }
   
  // 3. Age: a number from 13 to 120
  function validateAge(value) {
    if (value.trim() === "") {
      return "Age is required.";
    }
   
    const age = Number(value);
   
    if (isNaN(age)) {
      return "Age must be a number.";
    } else if (age < 13) {
      return "You must be at least 13.";
    } else if (age > 120) {
      return "Please enter a realistic age.";
    }
    return "";
  }
  
