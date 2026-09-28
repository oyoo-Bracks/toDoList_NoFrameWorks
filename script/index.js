
import { taskItemBuilder, addTask } from "./tasksOperations.js";
import { loadDb } from "./dbOperations.js";

//capturing the elements from the DOM
export const input = document.getElementById("inputElement");
export const addButton = document.getElementById("addButton");
export const taskContainer = document.getElementById("myList");
export const logOutButton = document.getElementById("logOutButton");
export const checkTaskToDisplay = document.getElementById("checkTaskToDisplay");
export const checkCurrTaskFromDb = document.getElementById("checkCurrTaskFromDb");

export let currentUser; //object that holds the current user data
export let currentUserName; //string that holds the current user name
export let currentUserTasks; //array that holds the current user tasks from the currentUser Object
export let taskToDisplay = currentUserTasks; // Array that holds the tasks to be displayed on the UI, initialized as an empty array

//initializing localDb Array, contains the array from the localStorage
export let localDB = loadDb();
setLoggedInUser();
logArrays();
loadTasksToDisplay();

function setLoggedInUser() {
    currentUser = setCurrentUser();
    currentUserName = currentUser.username;
    currentUserTasks = currentUser.tasks;
    taskToDisplay = currentUserTasks;
}



checkTaskToDisplay.addEventListener("click", function() { 
    console.table("Tasks to display: ", taskToDisplay);
})

checkCurrTaskFromDb.addEventListener("click", function() {
    const users = JSON.parse(localStorage.getItem("users"));
    console.table("Users from DB: ", users);
    for (let user of users) {
        console.table("Current user: ",currentUserName);
        if (user.username === currentUserName) {
            console.log("Current user tasks from DBs: ", user.tasks);
            console.dir("Current user: "  + user.username);
            return;
        }
        else {
            console.dir("check");
        }
    }
    console.log("Current user tasks from DB: ", currentUser.tasks);
});

logOutButton.addEventListener("click", function() {
    window.location.href = "../html/logIn.html";
});



addButton.addEventListener("click", function() {
   addTask();
})

input.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
})



export function logArrays() {
    console.table("currentUserTask Array: ",currentUserTasks);
    console.table("taskToDisplay Array: ", taskToDisplay);
}


function getCurrentUser() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    console.dir(currentUser.username);
    const currentUserName = currentUser.username;
    return currentUserName;
}

function setCurrentUser() {
    const users = localDB;
    const currentUserName = getCurrentUser();
    console.dir("current user name: " + currentUserName);
    for (let user of users) {
        if (user.username === currentUserName) {
            console.log("User found in the database: ", user);
            return user;
        }
    }
    console.error("User not found in the database.");
    return null;
}

export function loadTasksToDisplay() { 
    if (taskToDisplay.length === 0) {
        taskContainer.innerHTML = "<p id='no-tasks'>No tasks available</p>";
        return;
    }

    for (let i = 0; i < taskToDisplay.length; i++) {
       taskItemBuilder(taskToDisplay[i]);
    }
}

export function displayTasks() {
    taskContainer.replaceChildren();
    document.getElementById("no-tasks")?.remove();
    loadTasksToDisplay();
    logArrays();
}





