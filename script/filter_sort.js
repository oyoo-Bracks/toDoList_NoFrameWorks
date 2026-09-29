import {displayTasks} from "./displayer.js";
import {taskState} from "./taskState.js";

const filterButton = document.getElementById("filterButton");
const sortButton = document.getElementById("sortButton");

filterButton.addEventListener("click", function() {
    filterTasks();
});

sortButton.addEventListener("click", function() {
    sortTasks();
});


function filterTasks() {
    if (taskState.filter === "all") {
        taskState.filter = "complete";
        filterButton.textContent = "Filter/ Completed Tasks";
    }
    else if (taskState.filter === "complete") {
        taskState.filter = "incomplete";
        filterButton.textContent = "Filter/ Incomplete Tasks";
    }
    else {
        taskState.filter = "all";
        filterButton.textContent = "Filter/ All Tasks";
    }

    displayTasks();
}

function sortTasks() {
    taskState.sortDirection = taskState.sortDirection === "oldest"
        ? "newest"
        : "oldest";
    sortButton.textContent = taskState.sortDirection === "oldest"
        ? "Newest to Oldest"
        : "Oldest to Newest";
    displayTasks();
}