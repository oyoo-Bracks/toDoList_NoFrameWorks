import {displayTasks} from "./displayer.js";
import {taskState} from "./taskState.js";

const customSelects = document.querySelectorAll(".custom-select");

customSelects.forEach(function(customSelect) {
    const trigger = customSelect.querySelector(".select-trigger");
    const options = customSelect.querySelectorAll(".select-option");

    trigger.addEventListener("click", function() {
        const isOpen = customSelect.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", isOpen);
    });

    options.forEach(function(option) {
        option.addEventListener("click", function() {
            const selectedValue = option.dataset.value;
            const selectedType = customSelect.dataset.select;

            trigger.textContent = option.textContent;
            customSelect.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");

            if (selectedType === "filter") {
                taskState.filter = selectedValue;
            } else {
                taskState.sortDirection = selectedValue;
            }

            displayTasks();
        });
    });
});

document.addEventListener("click", function(event) {
    customSelects.forEach(function(customSelect) {
        if (!customSelect.contains(event.target)) {
            customSelect.classList.remove("is-open");
            customSelect.querySelector(".select-trigger").setAttribute("aria-expanded", "false");
        }
    });
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        customSelects.forEach(function(customSelect) {
            customSelect.classList.remove("is-open");
            customSelect.querySelector(".select-trigger").setAttribute("aria-expanded", "false");
        });
    }
});