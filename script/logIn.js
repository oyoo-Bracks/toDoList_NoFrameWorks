import {showNotification} from "./notifications.js";

const logInForm = document.getElementById("logInForm");

logInForm.addEventListener("submit", function(event){
    event.preventDefault();
    loginUser();
});

function fetchUsersFromLocalStorage() {
    try {
        return JSON.parse(localStorage.getItem("users")) || [];
    }
    catch {
        return [];
    }
}

function loginUser() {
    // Get the username and password from the form
    const username = logInForm.username.value.trim();
    const password = logInForm.password.value.trim();

    // Get users from localStorage
    const users = fetchUsersFromLocalStorage();

    // check if provided username and password match any user in the users array
    for (let user of users) {
        if (user.username === username && user.password === password) {
            //success login 
            saveCurrentUserToLocalStorage(username, password);
            window.location.href = "../html/index.html";
            return;
        }
    }

    showNotification("Invalid username or password. Please try again.", "error");
}
// set the current user in localStorage
function saveCurrentUserToLocalStorage(username, password) {
    const currentUser = { username: username, password: password };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
}