const apiBase = "http://localhost:9090/api/task";
const tableBody = document.querySelector("#table-div tbody");
const modal = new bootstrap.Modal(document.getElementById('taskModal'));
const form = document.getElementById("taskForm");

window.onload = loadTasks;

function loadTasks() {
    fetch(`${apiBase}/get-all`)
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach((task, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                        <td>${index + 1}</td>
                        <td>${task.name}</td>
                        <td>${task.description}</td>
                        <td>
                            <button class="btn btn-sm btn-primary me-2" onclick="openEditModal(${task.id})">Edit</button>
                            <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
                        </td>
                    `;
                tableBody.appendChild(row);
            });
        })
        .catch(err => console.error("Failed to load tasks", err));
}

function openCreateModal() {
    document.getElementById("taskModalLabel").textContent = "Create Task";
    document.getElementById("task-id").value = "";
    form.reset();
}

function openEditModal(id) {
    fetch(`${apiBase}/get/${id}`)
        .then(res => res.json())
        .then(task => {
            document.getElementById("taskModalLabel").textContent = "Edit Task";
            document.getElementById("task-id").value = task.id;
            document.getElementById("task-name").value = task.name;
            document.getElementById("task-description").value = task.description;
            modal.show();
        })
        .catch(err => {
            alert("Failed to fetch task");
            console.error(err);
        });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById("task-id").value;
    const task = {
        name: document.getElementById("task-name").value,
        description: document.getElementById("task-description").value
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `${apiBase}/update/${id}` : `${apiBase}/create`;

    if (id) {
        task.id = Number(id);
    }


    fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    })
        .then(res => {
            if (!res.ok) throw new Error("Failed to save task");
            return res.json();
        })
        .then(() => {
            modal.hide();
            loadTasks();
        })
        .catch(err => {
            alert("Error saving task");
            console.error(err);
        });
});

function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        fetch(`${apiBase}/delete/${id}`, {
            method: "DELETE"
        })
            .then(res => {
                if (!res.ok) throw new Error("Failed to delete");
                loadTasks();
            })
            .catch(err => {
                alert("Error deleting task");
                console.error(err);
            });
    }
}