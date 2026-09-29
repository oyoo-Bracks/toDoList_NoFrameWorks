import { localDB,currentUserTasks } from "./index.js";
import { taskState } from "./taskState.js";

export function saveToDb() {
    localStorage.setItem("users", JSON.stringify(localDB));
}

export function loadDb() {
    return JSON.parse(localStorage.getItem("users")) || [];
   
}