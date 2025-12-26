const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const prioritySelect = document.getElementById("prioritySelect");
const clearAllBtn = document.getElementById("clearAllBtn");

// Charger les tâches depuis LocalStorage
window.onload = function() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task.text, task.priority, task.completed));
}

// Ajouter une tâche
addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  const priority = prioritySelect.value;
  if(task !== "") {
    addTaskToDOM(task, priority);
    saveTask(task, priority, false);
    taskInput.value = "";
  }
});

// Supprimer toutes les tâches
clearAllBtn.addEventListener("click", () => {
  localStorage.removeItem("tasks");
  taskList.innerHTML = "";
});

function addTaskToDOM(task, priority="low", completed=false) {
  const li = document.createElement("li");
  li.textContent = task;
  li.classList.add(priority);
  if(completed) li.classList.add("completed");

  // Checkbox pour marquer comme complétée
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
    updateTask(task, li.classList.contains("completed"));
  });

  // Bouton Supprimer
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Supprimer";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    deleteTask(task);
  });

  li.prepend(checkbox);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// LocalStorage
function saveTask(task, priority, completed) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: task, priority: priority, completed: completed });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTask(task, completed) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(t => t.text === task ? { ...t, completed: completed } : t);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
