import {currentUserTasks, taskContainer, input} from "./index.js";
import {displayTasks} from "./displayer.js";

const filterButton = document.getElementById("filterButton");
const sortButton = document.getElementById("sortButton");
let taskToDisplay = currentUserTasks;

let filter = "all";
let sorted = true; // true means sorted from newset to oldest, false means sorted from oldest to newest

filterButton.addEventListener("click", function() {
    filterTasks();
});

sortButton.addEventListener("click", function() {
    sortTasks();
});


function filterTasks() {
    const completedTasks = currentUserTasks.filter(task => task.status === "complete");
    const incompleteTasks = currentUserTasks.filter(task => task.status === "incomplete");

    if (filter === "all") {
        taskToDisplay = completedTasks;
        filterButton.textContent = "Filter/ incomplete Tasks";
        filter = "completed";
        console.table("taskToDisplay Array: ", taskToDisplay);
        displayTasks(taskToDisplay);
        
    }
    else if (filter === "completed") {
        taskToDisplay = incompleteTasks;
        filterButton.textContent = "Filter/ All Tasks";
        filter = "incomplete";
        console.table("taskToDisplay Array: ", taskToDisplay);

        displayTasks(taskToDisplay);
    }
    else {
        taskToDisplay = currentUserTasks;
        filterButton.textContent = "Filter/ Complete Tasks";
        filter = "all";
        console.table("taskToDisplay Array: ", taskToDisplay);

        displayTasks(taskToDisplay);

    }

}

function sortTasks() {

    if (!sorted) {
        console.log("Sorting)");
        const unsortedArray = [...taskToDisplay].toSorted((a, b) => {
            const dateA = new Date(a.dateTime);
            const dateB = new Date(b.dateTime);
            console.log("oldest to newest");
            return dateA - dateB;
        });
        sortButton.textContent = "Newest to Oldest";
        sorted = true;
        displayTasks(unsortedArray);
       
    }
    else {
        console.log("Unsorting");
        const sortedArray = [...taskToDisplay].toSorted((a, b) => {
            const dateA = new Date(a.dateTime);
            const dateB = new Date(b.dateTime);
            console.log("newest to oldest");
            return dateB - dateA;
        });
        sortButton.textContent = "Oldest to Newest";
        sorted = false;
        displayTasks(sortedArray);
    }
}