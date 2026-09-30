const signUpForm = document.getElementById("signUpForm");
const users = JSON.parse(localStorage.getItem("users")) || [];
const backToLoginButton = signUpForm.querySelector("#backToLoginButton");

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
    saveUser();
    window.location.href = "../html/index.html";
    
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
        alert("Passwords do not match!");
        return;
    }

    const userData = new User(displayName, username, email, password);
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    //setting the current user in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ username: username, password: password }));

    alert("User registered successfully!");
}

