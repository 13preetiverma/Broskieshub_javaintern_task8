const taskList = document.getElementById("task-list");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");

// Fetch and display tasks
async function loadTasks() {
  taskList.innerHTML = ""; // Clear list before reloading
  try {
    const response = await fetch("/tasks");
    const tasks = await response.json();

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.textContent = task.name;
      taskList.appendChild(li);
    });
  } catch (error) {
    console.error("Error loading tasks:", error);
  }
}

// Add new task
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newTask = taskInput.value.trim();
  if (!newTask) return;

  try {
    await fetch("/tasks", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name: newTask })
    });

    taskInput.value = "";
    loadTasks(); // Refresh tasks dynamically
  } catch (error) {
    console.error("Error adding task:", error);
  }
});

// Initial load
loadTasks();
