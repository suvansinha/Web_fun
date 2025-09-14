let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function addTask() {
  const text = document.getElementById("task-input").value.trim();
  const priority = document.getElementById("priority-input").value;
  const dueDate = document.getElementById("due-date-input").value;
  const category = document.getElementById("category-input").value;

  if (!text) {
    alert("Task cannot be empty.");
    return;
  }

  tasks.push({
    text,
    completed: false,
    priority,
    dueDate,
    category
  });

  document.getElementById("task-input").value = "";
  saveTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
}

function editTask(index) {
  const updatedText = prompt("Edit task:", tasks[index].text);
  if (updatedText && updatedText.trim()) {
    tasks[index].text = updatedText.trim();
    saveTasks();
  }
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
  }
}

function filterTasks(task) {
  const statusFilter = document.getElementById("status-filter").value;
  const priorityFilter = document.getElementById("priority-filter").value;
  const categoryFilter = document.getElementById("category-filter").value;

  if (statusFilter !== "All") {
    const isComplete = statusFilter === "Completed";
    if (task.completed !== isComplete) return false;
  }

  if (priorityFilter !== "All" && task.priority !== priorityFilter) return false;
  if (categoryFilter !== "All" && task.category !== categoryFilter) return false;

  return true;
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.filter(filterTasks).forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " completed" : "");

    li.innerHTML = `
      <span>
        <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleTask(${index})"/>
        <span class="task-text">${task.text}</span>
        <div class="meta">📅 ${task.dueDate || "No due date"} | 🔰 ${task.priority} | 🗂 ${task.category}</div>
      </span>
      <span class="actions">
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </span>
    `;

    list.appendChild(li);
  });
}

renderTasks();
