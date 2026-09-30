import {displayTasks} from "./displayer.js";
import {taskState} from "./taskState.js";

const sortSelect = document.getElementById("sortSelect");
const filterSelect = document.getElementById("filterSelect");

filterSelect.addEventListener("change", function() {
    filterTasks();
});


sortSelect.addEventListener("change", function() {
    sortTasks();
});


function filterTasks() {
    taskState.filter = filterSelect.value;
    displayTasks();
}

function sortTasks() {
    taskState.sortDirection = taskState.sortDirection === "oldest" ? "newest" : "oldest";
    sortSelect.value = taskState.sortDirection;
    displayTasks();
}