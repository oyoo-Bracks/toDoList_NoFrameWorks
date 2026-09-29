import {taskContainer} from "./index.js";
import {editTask, deleteTask, markTaskComplete} from "./tasksOperations.js";
import {taskState} from "./taskState.js";

function createElement(tag, className, textContent) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = textContent;
    return element;
}

function formatDateTime(temporalDateTime) {
    const dateTime = Temporal.PlainDateTime.from(temporalDateTime);
    const options = { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true };
    return dateTime.toLocaleString('en-US', options);
}

export function taskItemBuilder(task) {
    const taskItem = document.createElement("li");

    if (task.status === "complete") {
        taskItem.style.color = "green";
        taskItem.style.textDecoration = "line-through";
        taskItem.className = "completed-task";
    }
    else {
        taskItem.style.color = "black";
        taskItem.style.textDecoration = "none";
        taskItem.className = "incomplete-task";
    }
    const date = formatDateTime(task.dateTime);
    taskItem.textContent = `${task.task} - ${date}`;

    //create and append markCompleteButton 

    const markCompleteButton = createElement("button", "mark-complete-button", task.status === "complete" ? "Mark Incomplete" : "Mark Complete");
    //add event Listener to the markCompleteButton to mark the task as complete or incomplete
    markCompleteButton.addEventListener("click", function() {
        markTaskComplete(task);
    });

    //create and append editButton
    const editButton = createElement("button", "edit-button", "Edit");
    //add event Listener to the editButton to edit the task
    editButton.addEventListener("click", function() {
        editTask(task);
    });

    //create and append deleteButton
    const deleteButton = createElement("button", "delete-button", "Delete");
    //add event Listener to the deleteButton to delete the task
    deleteButton.addEventListener("click", function() {
        deleteTask(task);
    });

    taskItem.append(markCompleteButton, editButton, deleteButton);
    taskContainer.appendChild(taskItem);
}

export function displayTasks(tasksArray = taskState.tasksToDisplay)  {
    taskState.tasksToDisplay = tasksArray;
    taskContainer.replaceChildren();
    document.getElementById("no-tasks")?.remove();
    loadTasksToDisplay(tasksArray);
    
}

export function loadTasksToDisplay(tasksArray = taskState.tasksToDisplay) {
    if (tasksArray.length === 0) {
        taskContainer.innerHTML = "<p id='no-tasks'>No tasks available</p>";
        return;
    }
    
    for (let i = 0; i < tasksArray.length; i++) {
       taskItemBuilder(tasksArray[i]);
    }
}