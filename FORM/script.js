let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){
    event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let message = document.getElementById("message").value;

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let phoneError = document.getElementById("phoneError");
let messageError = document.getElementById("messageError");

    
if(name === ""){
    nameError.textContent = "Name is required";
}
if(email === ""){
    emailError.textContent = "Email is required";
}
if(phone.length < 11){
    phoneError.textContent = "Phone number is incomplete";
}
if(message.length < 10){
    messageError.textContent = "Message is incomplete";
}

form.reset();

})