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

export function editTask(task) {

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
    inputField.focus();
}

