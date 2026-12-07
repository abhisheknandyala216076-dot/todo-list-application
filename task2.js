function addTask() {
    // Get the input value
    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value.trim();

    // Validate empty input
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Add task text
    li.textContent = task;

    // Add task to the list
    document.getElementById("taskList").appendChild(li);

    // Clear the input field
    taskInput.value = "";
}