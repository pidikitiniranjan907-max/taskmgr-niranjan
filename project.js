
Manisekhar Yarramsetti
1:33 PM
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Smart Task Manager</title>
    <link rel="stylesheet" href="style.css">
</head>
<style>
    body {
    font-family: Arial;
    text-align: center;
}

input {
    padding: 10px;
    width: 200px;
}

button {
    padding: 10px;
    margin: 5px;
}

li {
    list-style: none;
    margin: 10px;
}

.completed {
    text-decoration: line-through;
    color: gray;
}
</style>
<body>

    <h1>Task Manager</h1>

    <input type="text" id="taskInput" placeholder="Enter task...">
    <button onclick="addTask()">Add</button>

    <br><br>

    <input type="text" id="searchInput" placeholder="Search task..." onkeyup="searchTask()">

    <br><br>

    <button onclick="filterTasks('all')">All</button>
    <button onclick="filterTasks('completed')">Completed</button>
    <button onclick="filterTasks('pending')">Pending</button>

    <ul id="taskList"></ul>

    <script src="project.js" defer></script>
</body>
</html>

Abhishek Gadadavar
1:34 PM
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Smart Task Manager</title>
    <link rel="stylesheet" href="style.css">
</head>
<style>
    body {
    font-family: Arial;
    text-align: center;
}

input {
    padding: 10px;
    width: 200px;
}

button {
    padding: 10px;
    margin: 5px;
}

li {
    list-style: none;
    margin: 10px;
}

.completed {
    text-decoration: line-through;
    color: gray;
}
</style>
<body>

    <h1>Task Manager</h1>

    <input type="text" id="taskInput" placeholder="Enter task...">
    <button onclick="addTask()">Add</button>

    <br><br>

    <input type="text" id="searchInput" placeholder="Search task..." onkeyup="searchTask()">

    <br><br>

    <button onclick="filterTasks('all')">All</button>
    <button onclick="filterTasks('completed')">Completed</button>
    <button onclick="filterTasks('pending')">Pending</button>

    <ul id="taskList"></ul>

    <script src="project.js" defer></script>
</body>
</html>

Manisekhar Yarramsetti
1:35 PM
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (filter === "completed" && !task.done) return;
        if (filter === "pending" && task.done) return;

        const li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleTask(${index})" class="${task.done ? 'completed' : ''}">
                ${task.text}
            </span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        list.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push({ text: input.value, done: false });
    input.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}

function filterTasks(type) {
    renderTasks(type);
}

function searchTask() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const listItems = document.querySelectorAll("li");

    listItems.forEach(li => {
        const text = li.innerText.toLowerCase();
        li.style.display = text.includes(search) ? "block" : "none";
    });
}

// Initial render
renderTasks();
zke-ckwm-fyj