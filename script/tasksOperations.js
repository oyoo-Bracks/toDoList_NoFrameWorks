import {taskContainer, input,} from "./index.js";
import {displayTasks} from "./displayer.js";
import {saveToDb} from "./dbOperations.js";
import {taskState} from "./taskState.js";
import {showNotification} from "./notifications.js";
class Task {
    constructor(task) {
        this.task = task;
        this.dateTime = Temporal.Now.plainDateTimeISO().toString();
        this.status = "incomplete";
    }
}

export function addTask() {
    const taskText = capitalized(input.value.trim());
    const newTask = new Task(taskText);

    if (taskText !== "") {
        taskState.currentUserTasks.push(newTask);
        saveToDb();
        input.value = "";
        displayTasks();
    }
    else {
        showNotification("Please enter a task before adding.", "error");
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
    const index = taskState.currentUserTasks.indexOf(task);
    if (index !== -1) {
        taskState.currentUserTasks.splice(index, 1);
        saveToDb();
        displayTasks();
    }
}

export function editTask(task) {

    //create an input field temporarily to edit the task
    const divEdit = document.createElement("div");
    divEdit.className = "edit-task-div";
    const inputField = document.createElement("input");
    inputField.type = "text";
    inputField.placeholder = task.task;
    inputField.className = "edit-task-input";

    const savebutton = document.createElement("button");
    savebutton.textContent = "Save";
    savebutton.className = "save-button";

    divEdit.append(inputField, savebutton);

    function saveEdit() {
        const newTaskText = inputField.value.trim();
        if (newTaskText !== "") {
            task.task = newTaskText.trim();
            task.dateTime = Temporal.Now.plainDateTimeISO().toString();
            saveToDb(); 
            displayTasks();
        }
        else {
            inputField.value = task.task;
            displayTasks();
        }
    }

    savebutton.addEventListener("click", saveEdit);

    inputField.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            saveEdit();
        }
    });

    taskContainer.replaceChildren(divEdit);
    inputField.focus();
}

function capitalized(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
