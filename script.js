// Form Validation

document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let message = document.getElementById("message").value.trim();

let formMessage = document.getElementById("formMessage");

if(name === "" || email === "" || message === ""){

formMessage.innerHTML = "Please fill all fields.";
formMessage.style.color = "red";

return;
}

// Email Validation

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

formMessage.innerHTML = "Please enter a valid email.";
formMessage.style.color = "orange";

return;
}

formMessage.innerHTML = "Form submitted successfully!";
formMessage.style.color = "#00c9a7";

});

// Dynamic To-Do List

function addTask(){

let taskInput = document.getElementById("taskInput");

let task = taskInput.value.trim();

if(task === "") return;

let li = document.createElement("li");

li.innerHTML = `
${task}
<button class="deleteBtn" onclick="removeTask(this)">Delete</button>
`;

document.getElementById("taskList").appendChild(li);

taskInput.value = "";

}

function removeTask(button){

button.parentElement.remove();

}