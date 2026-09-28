const signUpForm = document.getElementById("signUpForm");
const users = JSON.parse(localStorage.getItem("users")) || [];

class User {
    constructor(username, password) {
        this.username = username;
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

function saveUser() {
    const username = signUpForm.username.value.trim();
    const password = signUpForm.password.value.trim();
    
    const userData = new User(username, password);
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    //setting the current user in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ username: username, password: password }));

    alert("User registered successfully!");
}

