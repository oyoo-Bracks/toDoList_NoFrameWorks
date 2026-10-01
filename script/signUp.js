import {showNotification} from "./notifications.js";

const signUpForm = document.getElementById("signUpForm");
let users;
const backToLoginButton = signUpForm.querySelector("#backToLoginButton");

try {
    users = JSON.parse(localStorage.getItem("users")) || [];
}
catch {
    users = [];
}

class User {
    constructor(displayName, username, email, password) {
        this.displayName = displayName;
        this.username = username;
        this.email = email;
        this.password = password;
        this.tasks = [];
    }

    addToTask(newTasks) {
        this.tasks.push(newTasks);
    }

}

signUpForm.addEventListener("submit", function(event){
    event.preventDefault();
    if (saveUser()) {
        window.setTimeout(() => {
            window.location.href = "../html/index.html";
        }, 1200);
    }
    
});

backToLoginButton.addEventListener("click", function() {
    window.location.href = "../html/logIn.html";
});

function saveUser() {
    const displayName = signUpForm.displayName.value.trim();
    const username = signUpForm.username.value.trim();
    const email = signUpForm.email.value.trim();
    const password = signUpForm.password.value.trim();
    const confirmPassword = signUpForm.confirmPassword.value.trim();
   

    
    if (password !== confirmPassword) {
        showNotification("Passwords do not match!", "error");
        return false;
    }

    const usernameExists = users.some(user =>
        user.username?.toLowerCase() === username.toLowerCase()
    );
    const emailExists = users.some(user =>
        user.email?.toLowerCase() === email.toLowerCase()
    );

    if (usernameExists || emailExists) {
        showNotification("That username or email is already registered.", "error");
        return false;
    }

    const userData = new User(displayName, username, email, password);
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    //setting the current user in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ username: username, password: password }));

    showNotification("User registered successfully!", "success");
    return true;
}

