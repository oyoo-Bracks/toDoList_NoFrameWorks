import {displayTasks,currentUserTasks, taskToDisplay, loadTasksToDisplay, taskContainer, input, addButton, logOutButton, checkTaskToDisplay, checkCurrTaskFromDb, logArrays} from "./index.js";
import {saveToDb} from "./dbOperations.js";
class Task {
    constructor(task) {
        this.task = task;
        this.date = Temporal.Now.plainDateISO().toString();
        this.dateTime = Temporal.Now.plainDateTimeISO().toString();
        this.status = "incomplete";
    }
}

export function addTask() {
    const taskText = input.value.trim();
    const newTask = new Task(taskText);

    if (taskText !== "") {
        currentUserTasks.push(newTask);
        saveToDb();
        input.value = "";
        displayTasks();
    }
    else {
        alert("Please enter a task before adding.");
    }
}

export function taskItemBuilder(task) {
    const taskItem = document.createElement("li");
    if (task.status === "complete") {
        taskItem.style.color = "green";
    }
    else {
        taskItem.style.color = "black";
    }
    taskItem.textContent = task.task;
    const markCompleteButton = document.createElement("button");
    markCompleteButton.className = "mark-complete-button";
    markCompleteButton.addEventListener("click", function() {
        markTaskComplete(task);
    });

    markCompleteButton.textContent = "Mark Complete";
    taskItem.appendChild(markCompleteButton);
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function() {
        deleteTask(task);
    });
    taskItem.appendChild(deleteButton);
    taskContainer.appendChild(taskItem);
}



export function markTaskComplete(task) {
    if (task.status === "complete") { 
        task.status = "incomplete";
    }
    else {
        task.status = "complete";
    }
    saveToDb();
    displayTasks();
}

export function deleteTask(task) {
    const index = taskToDisplay.indexOf(task);
    if (index !== -1) {
        taskToDisplay.splice(index, 1);
        saveToDb();
        displayTasks();
    }
}

