import {  addTask } from "./tasksOperations.js";
import {taskItemBuilder} from "./displayer.js";
import { loadDb } from "./dbOperations.js";

//capturing the elements from the DOM
export const input = document.getElementById("inputElement");
export const addButton = document.getElementById("addButton");
export const taskContainer = document.getElementById("myList");
export const logOutButton = document.getElementById("logOutButton");
export const checkAllDbItems = document.getElementById("checkDbItems");

export let currentUser; //object that holds the current user data
export let currentUserName; //string that holds the current user name
export let currentUserTasks; //array that holds the current user tasks from the currentUser Object
export let taskToDisplay = currentUserTasks; // Array that holds the tasks to be displayed on the UI, initialized as an empty array

//initializing localDb Array, contains the array from the localStorage
export let localDB = loadDb();
setLoggedInUser();
loadTasksToDisplay();

function setLoggedInUser() {
    currentUser = setCurrentUser();
    currentUserName = currentUser.username;
    currentUserTasks = currentUser.tasks;
    taskToDisplay = currentUserTasks;
}

checkAllDbItems.addEventListener("click", function() { 
    const users = JSON.parse(localStorage.getItem("users"));
    console.table("All Users from DB: ", users);
    console.table("All localStorage Items: ", localDB);
    console.table("Tasks to display: ", taskToDisplay);
    console.table("currentUserTask Array: ",currentUserTasks);
    console.table("taskToDisplay Array: ", taskToDisplay);
    for (let user of users) {
        console.table("Current user: ",currentUserName);
        if (user.username === currentUserName) {
            console.table("Current user: "  + user.username);
            console.table("Current user tasks from DBs: ", user.tasks);
            return;
        }
    }
    console.table("Current user tasks from DB: ", currentUser.tasks);
})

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

function getCurrentUser() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const currentUserName = currentUser.username;
    return currentUserName;
}

function setCurrentUser() {
    const users = localDB;
    const currentUserName = getCurrentUser();
    for (let user of users) {
        if (user.username === currentUserName) {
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





