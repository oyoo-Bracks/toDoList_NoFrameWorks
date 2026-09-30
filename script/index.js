import {  addTask } from "./tasksOperations.js";
import {loadTasksToDisplay} from "./displayer.js";    
import { loadDb } from "./dbOperations.js";
import {taskState} from "./taskState.js";

//capturing the elements from the DOM
export const input = document.getElementById("inputElement");
export const addButton = document.getElementById("addButton");
export const taskContainer = document.getElementById("myList");
export const logOutButton = document.getElementById("logOutButton");
export const checkAllDbItems = document.getElementById("checkDbItems");

export let currentUser; //object that holds the current user data
export let currentUserName; //string that holds the current user name
export let currentUserTasks; //array that holds the current user tasks from the currentUser Object

const storedCurrentUser = localStorage.getItem("currentUser");

if (!storedCurrentUser) {
    window.location.replace("../html/logIn.html");
} else {
    initializeApp();
}

//initializing localDb Array, contains the array from the localStorage
export let localDB;

function initializeApp() {
    localDB = loadDb();
    setLoggedInUser();
    checkDbItems();
    loadTasksToDisplay();


    checkAllDbItems.addEventListener("click", function() { 
        checkDbItems();
    })

    logOutButton.addEventListener("click", function() {
        localStorage.removeItem("currentUser");
        window.location.replace("../html/logIn.html");
    });

    addButton.addEventListener("click", function() {
       addTask();
    })

    input.addEventListener("keydown", function(event) {
        if(event.key === "Enter") {
            addTask();
        }
    })
}

function getCurrentUserName() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const currentUserName = currentUser.username;
    return currentUserName;
}

function setCurrentUser() {
    const users = localDB;
    const currentUserName = getCurrentUserName();
    for (let user of users) {
        if (user.username === currentUserName) {
            return user;
        }
    }
    console.error("User not found in the database.");
    return null;
}

function setLoggedInUser() {
    currentUser = setCurrentUser();
    currentUserName = currentUser.username;
    taskState.currentUserTasks = currentUser.tasks;
    taskState.tasksToDisplay = currentUser.tasks;
}


function checkDbItems() {
    const users = JSON.parse(localStorage.getItem("users"));
    console.table("All Users from DB: ", users);
    console.table("All localStorage Items: ", localDB);
    console.table("taskState.currentUserTasks: ", taskState.currentUserTasks);
    console.table("taskState.tasksToDisplay: ", taskState.tasksToDisplay);
    console.table("taskToDisplay Array: ", taskState.tasksToDisplay);
    for (let user of users) {
        console.table("Current user: ",currentUserName);
        if (user.username === currentUserName) {
            console.table("Current user: "  + user.username);
            console.table("Current user tasks from DBs: ", user.tasks);
            return;
        }
    }
    console.table("Current user tasks from DB: ", taskState.currentUserTasks);

}