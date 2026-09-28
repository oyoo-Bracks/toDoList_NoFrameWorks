const logInForm = document.getElementById("logInForm");

logInForm.addEventListener("submit", function(event){
    event.preventDefault();
    loginUser();
});

document.getElementById("checkDb").addEventListener("click", function() {
    const users = fetchUsersFromLocalStorage();
    if (users) {
        console.log("Users from localStorage: ", users);
    } else {
        console.log("No users found in localStorage");
    }
});

function fetchUsersFromLocalStorage() {
    const users = localStorage.getItem("users");
    return users;
}

function loginUser() {
    // Get the username and password from the form
    const username = logInForm.username.value.trim();
    const password = logInForm.password.value.trim();

    // Get users from localStorage
    const users = JSON.parse(fetchUsersFromLocalStorage());

    //logging for debugging purposes
    console.log("Provided Username: ", username);
    console.log("Provided Password: ", password);
    console.log("Users from localStorage: ", users);
    console.dir(users instanceof Array);

    // check if provided username and password match any user in the users array
    for (let user of users) {
        console.dir(user);
        if (user.username === username && user.password === password) {
            //success login 
            saveCurrentUserToLocalStorage(username, password);
            window.location.href = "../html/index.html";
            return;
        }
        else {
            console.dir("Invalid username or password. Please try again.");
        }

    }

    
}
// set the current user in localStorage
function saveCurrentUserToLocalStorage(username, password) {
    const currentUser = { username: username, password: password };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
}