// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

// Initialize tasks from LocalStorage or start with an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

/**
 * Saves the current tasks array to LocalStorage.
 */
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

/**
 * Renders the list of tasks to the DOM.
 * Clears the current list and rebuilds it based on the tasks array.
 */
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    // Add 'completed' class if the task is marked as done
    li.className = 'task' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <div>
        <strong>${task.title}</strong> <br>
        📘 ${task.type} | 📅 ${task.dueDate}
      </div>
      <div>
        <button onclick="toggleTask(${index})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Event Listener for adding a new task
taskForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent form submission refresh

  const title = document.getElementById('title').value;
  const dueDate = document.getElementById('dueDate').value;
  const type = document.getElementById('type').value;

  // Add new task to the array
  tasks.push({ title, dueDate, type, completed: false });
  
  saveTasks();   // Save to LocalStorage
  renderTasks(); // Update UI

  taskForm.reset(); // Clear the form
});

/**
 * Toggles the completion status of a task.
 * @param {number} index - The index of the task in the tasks array.
 */
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

/**
 * Edits the title of a task.
 * Prompts the user for a new title.
 * @param {number} index - The index of the task to edit.
 */
function editTask(index) {
  const newTitle = prompt('Edit task title:', tasks[index].title);
  if (newTitle !== null) {
    tasks[index].title = newTitle;
    saveTasks();
    renderTasks();
  }
}

/**
 * Deletes a task from the list.
 * Asks for confirmation before deleting.
 * @param {number} index - The index of the task to delete.
 */
function deleteTask(index) {
  if (confirm('Delete this task?')) {
    tasks.splice(index, 1); // Remove task from array
    saveTasks();
    renderTasks();
  }
}

// Initial render of tasks on page load
renderTasks();
