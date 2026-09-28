import {displayTasks,currentUserTasks, taskToDisplay, taskContainer, input,} from "./index.js";
import {saveToDb} from "./dbOperations.js";
class Task {
    constructor(task) {
        this.task = task;
        this.date = Temporal.Now.plainDateISO();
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

    const date = formatDateTime(task.dateTime);
    taskItem.textContent = `${task.task} - ${task.date} - ${date}`;
    //create and append markCompleteButton 
    const markCompleteButton = document.createElement("button");
    markCompleteButton.className = "mark-complete-button";
    markCompleteButton.textContent = "Mark Complete";
    taskItem.appendChild(markCompleteButton);
    //add event Listener to the markCompleteButton to mark the task as complete or incomplete
    markCompleteButton.addEventListener("click", function() {
        markTaskComplete(task);
    });

    //create and append editButton
    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.textContent = "Edit";
    taskItem.appendChild(editButton);
    //add event Listener to the editButton to edit the task
    editButton.addEventListener("click", function() {
        editTask(task);
    });

    //create and append deleteButton
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    taskItem.appendChild(deleteButton);
    //add event Listener to the deleteButton to delete the task
    deleteButton.addEventListener("click", function() {
        deleteTask(task);
    });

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

function formatDateTime(temporalDateTime) {
    const dateTime = Temporal.PlainDateTime.from(temporalDateTime);
    const options = { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true };
    return dateTime.toLocaleString('en-US', options);
}

function editTask(task) {

    //create an input field temporarily to edit the task
    const inputField = document.createElement("input");
    inputField.type = "text";
    inputField.placeholder = task.task;
    inputField.className = "edit-task-input";

    const savebutton = document.createElement("button");
    savebutton.textContent = "Save";
    savebutton.className = "save-button";

    savebutton.addEventListener("click", function() {
        const newTaskText = inputField.value.trim();
        if (newTaskText !== null && newTaskText.trim() !== "") {
            task.task = newTaskText.trim();
            task.dateTime = Temporal.Now.plainDateTimeISO();
            saveToDb(); 
            displayTasks();
        }
        else {
            inputField.value = task.task;
            saveToDb();
            displayTasks();
        }
    });

    inputField.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const newTaskText = inputField.value.trim();
            if (newTaskText !== null && newTaskText.trim() !== "") {
            task.task = newTaskText.trim();
            task.dateTime = Temporal.Now.plainDateTimeISO();
            saveToDb(); 
            displayTasks();
        }
        else {
            inputField.value = task.task;
            saveToDb();
            displayTasks();
        }
        }
    });

    taskContainer.replaceChildren(inputField, savebutton);
    taskContainer.appendChild(inputField, savebutton);
    inputField.focus();
}