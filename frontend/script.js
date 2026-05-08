const API = "http://localhost:5000/tasks";

async function addTask() {
    const title = document.getElementById("title").value;

    await fetch(`${API}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    loadTasks();
}

async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title;

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = async () => {
            await fetch(`${API}/${task._id}`, { method: "DELETE" });
            loadTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

loadTasks();
