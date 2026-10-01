import {  addTask } from "./tasksOperations.js";
import {loadTasksToDisplay, displayerUser} from "./displayer.js";    
import { loadDb } from "./dbOperations.js";
import {taskState} from "./taskState.js";

//capturing the elements from the DOM
export const input = document.getElementById("inputElement");
export const addButton = document.getElementById("addButton");
export const taskContainer = document.getElementById("myList");
export const logOutButton = document.getElementById("logOutButton");
export const checkAllDbItems = document.getElementById("checkDbItems");

const clock = document.getElementById("clock");

export let currentUser; //object that holds the current user data
export let currentUserName; //string that holds the current user name
export let currentUserTasks; //array that holds the current user tasks from the currentUser Object
export let localDB; //array that holds all the users from the localStorage  
export let currentUserDisplayName;
const storedCurrentUser = localStorage.getItem("currentUser");

updateClock();
setInterval(updateClock, 1000);

if (!storedCurrentUser) {
    window.location.replace("../html/logIn.html");
} else {
    initializeApp();
}

function initializeApp() {
    console.log("Initializing the app...");
    localDB = loadDb();
    if (!setLoggedInUser()) {
        return;
    }
    loadTasksToDisplay();
    displayerUser();
    
    console.table("App Initialized. Current User: ", currentUserName);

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
    try {
        const storedUser = JSON.parse(localStorage.getItem("currentUser"));
        return storedUser?.username || null;
    }
    catch {
        return null;
    }
}

function setCurrentUser() {
    const users = localDB;
    const currentUserName = getCurrentUserName();
    if (!currentUserName) {
        return null;
    }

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
    if (!currentUser) {
        localStorage.removeItem("currentUser");
        window.location.replace("../html/logIn.html");
        return false;
    }

    currentUserName = currentUser.username;
    currentUserDisplayName = currentUser.displayName;
    taskState.currentUserTasks = currentUser.tasks;
    taskState.tasksToDisplay = currentUser.tasks;
    return true;
}




function updateClock() {
    const currentTime = new Date();

    clock.textContent = currentTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

