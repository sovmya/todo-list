const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    // Create list item
    const li = document.createElement("li");

    // Add task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Toggle done on click
    span.addEventListener("click", () => {
        span.style.textDecoration = span.style.textDecoration === "line-through" ? "none" : "line-through";
    });

    li.appendChild(span);

    // Add delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
    });
    li.appendChild(deleteBtn);

    // Append to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
});
