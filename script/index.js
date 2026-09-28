//capturing the elements from the DOM
const input = document.getElementById("inputElement");
const addButton = document.getElementById("addButton");
const taskContainer = document.getElementById("myList");
const logOutButton = document.getElementById("logOutButton");
const checkTaskToDisplay = document.getElementById("checkTaskToDisplay");
const checkCurrTaskFromDb = document.getElementById("checkCurrTaskFromDb");

let currentUser; //object that holds the current user data
let currentUserName; //string that holds the current user name
let currentUserTasks; //array that holds the current user tasks from the currentUser Object
let taskToDisplay = []; // Array that holds the tasks to be displayed on the UI, initialized as an empty array

//initializing localDb Array, contains the array from the localStorage
let localDB = [];
loadDB();
setLoggedInUser();
logArrays();
loadTasksToDisplay();
function setLoggedInUser() {
    currentUser = setCurrentUser();
    currentUserName = currentUser.username;
    currentUserTasks = currentUser.tasks;
    taskToDisplay = currentUserTasks;
}

class Task {
    constructor(task) {
        this.task = task;
        this.date = Temporal.Now.plainDateISO().toString();
        this.dateTime = Temporal.Now.plainDateTimeISO().toString();
        this.status = "incomplete";
    }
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

input.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
})

addButton.addEventListener("click", function() {
   addTask();
})

function addTask() {
    const taskText = input.value.trim();
    const newTask = new Task(taskText);

    if (taskText !== "") {
        currentUserTasks.push(newTask);
        taskToDisplay = currentUserTasks;
        saveToDb();
        input.value = "";
        displayTasks();
    }
    else {
        alert("Please enter a task before adding.");
    }
}

function taskItemBuilder(task) {
    const taskItem = document.createElement("li");
    taskItem.textContent = task.task;
    const markCompleteButton = document.createElement("button");
    markCompleteButton.addEventListener("click", function() {
        markTaskComplete(task);
    });

    markCompleteButton.textContent = "Mark Complete";
    taskItem.appendChild(markCompleteButton);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function() {
        deleteTask(task);
    });
    taskItem.appendChild(deleteButton);
    taskContainer.appendChild(taskItem);
}

function logArrays() {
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

function displayTasks() {
    taskContainer.replaceChildren();
    document.getElementById("no-tasks")?.remove();
    loadTasksToDisplay();
}

function loadTasksToDisplay() { 
    if (taskToDisplay.length === 0) {
        taskContainer.innerHTML = "<p id='no-tasks'>No tasks available</p>";
        return;
    }

    for (let i = 0; i < taskToDisplay.length; i++) {
       taskItemBuilder(taskToDisplay[i]);
    }
}

function saveToDb() {
    localStorage.setItem("users", JSON.stringify(localDB));
}

function loadDB() {
    localDB = JSON.parse(localStorage.getItem("users")) || [];
    console.table("localDB: ", localDB);
   
}

function markTaskComplete(task) {
    task.status = "complete";
    saveToDb();
    displayTasks();
}

function deleteTask(task) {
    const index = taskToDisplay.indexOf(task);
    if (index !== -1) {
        taskToDisplay.splice(index, 1);
        saveToDb();
        displayTasks();
        logArrays();
    }
}

