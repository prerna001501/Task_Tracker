function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const spanText = document.createElement("span");
    spanText.textContent = taskText;

    const status = document.createElement("span");
    status.textContent = "Pending";
    status.className = "status pending";

    li.appendChild(spanText);
    li.appendChild(status);

    li.addEventListener("click", function () {
        li.classList.toggle("completed");

        if (status.textContent === "Pending") {
            status.textContent = "Completed";
            status.className = "status completed-status";
        } else {
            status.textContent = "Pending";
            status.className = "status pending";
        }
    });

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}
