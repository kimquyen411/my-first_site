// Form Validation
const inquiryForm = document.getElementById("inquiry-form");
const nameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const notesInput = document.getElementById("notes");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const notesError = document.getElementById("notes-error");


if(inquiryForm){
    inquiryForm.addEventListener("submit",function(event){
        event.preventDefault();
//I used AI to fix the error of initializing isValid and trimmedName outside of the method .addEventListener(). When isValid and trimmedName are outside of this method, they still take the value when the page loads which is empty.    
    let isValid = true;
    let trimmedName =nameInput.value.trim(); //to remove the spaces in the front and back
    
    //check for name input error
    if(trimmedName === ""){
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }
    else if(trimmedName.length === 1){
        nameError.textContent = "Please enter your full name (at least 2 characters).";
        isValid = false;
    }
    else{
        nameError.textContent="";
    }
    //check for the email input error
    //I used AI to know how to write for the case if a user do not write "@" in their email field.
    let trimmedEmail = emailInput.value.trim();
    if(trimmedEmail === "" || !trimmedEmail.includes("@")){
        emailError.textContent = "Please enter a valid email with an @ sign.";
        isValid = false;
    }
    else{
        emailError.textContent ="";
    }

    //If everything is valid, the system will send a successful message
    if(isValid){
        const successMsg = document.getElementById("successMsg");
        successMsg.textContent = "Thank you! Your nail inquiry has been received.";
        inquiryForm.reset();

    }
    else{
        successMsg.textContent="";
    }
});
}