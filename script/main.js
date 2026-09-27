const input = document.getElementById("inputElement");
const addButton = document.getElementById("addButton");
const myList = document.getElementById("myList");
const user = [];
const tasks = [];



input.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        let myTask = input.value;
        addTask();
        saveTasks();
    }
})

addButton.addEventListener("click", function() {
    addTask();
});

function saveTasks() {
    // Save tasks to local storage for now
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function addTask() {
    const listItem = document.createElement("li");
    let myTask = input.value;
    listItem.textContent = myTask;
    myList.appendChild(listItem);
    input.value = "";
}

function saveUser() {
    // Save user to local storage for now
    localStorage.setItem("user", JSON.stringify(user));
}


