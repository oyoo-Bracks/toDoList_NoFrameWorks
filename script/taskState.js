export const taskState = {
    tasksToDisplay: [],
    currentUserTasks: [],
    filter: "all",
    sortDirection: "oldest"
};

export function getVisibleTasks() {
    let visibleTasks = taskState.currentUserTasks;

    if (taskState.filter === "complete") {
        visibleTasks = visibleTasks.filter(task => task.status === "complete");
    }
    else if (taskState.filter === "incomplete") {
        visibleTasks = visibleTasks.filter(task => task.status === "incomplete");
    }

    return visibleTasks.toSorted((taskA, taskB) => {
        const comparison = Temporal.PlainDateTime.compare(
            taskA.dateTime,
            taskB.dateTime
        );

        return taskState.sortDirection === "oldest" ? comparison : -comparison;
    });
}






