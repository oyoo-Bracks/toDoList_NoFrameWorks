import {taskContainer,currentUserDisplayName} from "./index.js";
import {editTask, deleteTask, markTaskComplete} from "./tasksOperations.js";
import {getVisibleTasks, taskState} from "./taskState.js";

const checkMark = "\u2713"; // Unicode check mark character
const crossMark = "\u2717"; // Unicode cross mark character
const deleteMark = "\u2715"; // Unicode delete mark character

export function displayerUser(){
    document.getElementById("welcomeMsg").textContent = `Hello, ${currentUserDisplayName}!`;
}

function createElement(tag, className, child = null) {
    const element = document.createElement(tag);
    element.className = className;
    if (child !== null) {
        element.append(child);
    }
    return element;
}

function formatDateTime(temporalDateTime) {
    const dateTime = Temporal.PlainDateTime.from(temporalDateTime);
    const options = { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true };
    return dateTime.toLocaleString('en-US', options);
}

export function taskItemBuilder(task) {
    const taskStatus = task.status;
    const listElem = document.createElement("li");
    listElem.className = "task-item-list";

    const date = formatDateTime(task.dateTime);

    const pTagDate = createElement("p", "task-date", date);
    const taskText = `${task.task}`;

    const pTagTask = createElement("p", "task-textParagraph",taskText);
    const taskDiv = createElement("div", "task-text", pTagTask);
    taskDiv.appendChild(pTagDate);

    // create a checkbox to mark the task as complete or incomplete
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = taskStatus === "complete";
    checkBox.className = taskStatus === "complete" ? "completed-task-checkbox" : "incomplete-task-checkbox";
    taskDiv.prepend(checkBox);

    //create and append markCompleteButton 
    //const markCompleteButton = createElement("button", taskStatus === "complete" ? "mark-incomplete-button" : "mark-complete-button", task.status === "complete" ? crossMark : checkMark);
    //add event Listener to the markCompleteButton to mark the task as complete or incomplete

    checkBox.addEventListener("click", function() {
        markTaskComplete(task);
    });

    //create and append editButton
    const editButton = createElement("button", "edit-button", "Edit");
    //add event Listener to the editButton to edit the task
    editButton.addEventListener("click", function() {
        editTask(task);
    });

    //create and append deleteButton
    const deleteButton = createElement("button", "delete-button", deleteMark);
    //add event Listener to the deleteButton to delete the task
    deleteButton.addEventListener("click", function() {
        deleteTask(task);
    });

    if (task.status === "complete") {
        pTagTask.style.color = "green";
        pTagTask.style.textDecoration = "line-through";
        taskDiv.className = "task-text completed-task";
    }
    else {
        pTagTask.style.color = "black";
        pTagTask.style.textDecoration = "none";
        taskDiv.className = "task-text incomplete-task";
    }

    const buttonsDiv = createElement("div", "task-buttons");
    buttonsDiv.append( editButton, deleteButton);

    const taskItemContainer = createElement("div", "task-item-container");
    taskItemContainer.append(listElem);
    listElem.append(taskDiv, buttonsDiv);
    taskContainer.appendChild(taskItemContainer);
}

export function displayTasks(tasksArray = getVisibleTasks())  {
    taskState.tasksToDisplay = tasksArray;
    taskContainer.replaceChildren();
    document.getElementById("no-tasks")?.remove();
    loadTasksToDisplay(tasksArray);
    
}

export function loadTasksToDisplay(tasksArray = getVisibleTasks()) {
    if (tasksArray.length === 0) {
        taskContainer.innerHTML = "<p id='no-tasks'>No tasks available</p>";
        return;
    }
    
    for (let i = 0; i < tasksArray.length; i++) {
       taskItemBuilder(tasksArray[i]);
    }
}

/*function divBuilder(className, child) {
    const div = document.createElement("div");
    div.className = className;
    div.append(child);
    return div;
}*/