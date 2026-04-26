// ➤ ADD TASK
async function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    if (!task.trim()) {
        alert("Task cannot be empty");
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task })
    });

    input.value = "";
    loadTasks();
}

// ➤ LOAD TASKS
async function loadTasks() {
    const res = await fetch("/tasks");
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(t => {
        const li = document.createElement("li");

        // ⚠️ yahi fix hai
        li.innerHTML = `
            ${t.task}
            <button onclick="deleteTask('${t._id}')">❌</button>
        `;

        list.appendChild(li);
    });
}

// ➤ DELETE TASK
async function deleteTask(id) {
    await fetch(`/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

// ➤ INITIAL LOAD
loadTasks();