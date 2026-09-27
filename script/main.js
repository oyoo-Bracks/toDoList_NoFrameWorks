const input = document.getElementById("inputElement");
const addButton = document.getElementById("addButton");
const myList = document.getElementById("myList");



input.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        let myTask = input.value;
        addTask();
    }
})

addButton.addEventListener("click", function() {
    addTask();
});

function addTask() {
    const listItem = document.createElement("li");
    let myTask = input.value;
    listItem.textContent = myTask;
    myList.appendChild(listItem);
    input.value = "";
}


