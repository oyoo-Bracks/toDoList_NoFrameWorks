import { localDB } from "./index.js";

export function saveToDb() {
    localStorage.setItem("users", JSON.stringify(localDB));
}

export function loadDb() {
    return JSON.parse(localStorage.getItem("users")) || [];
   
}