const API_URL = 'http://localhost:3000/tasks';

// Load tasks when page loads
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  const list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.title;

    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.onclick = () => deleteTask(task.id);

    li.appendChild(btn);
    list.appendChild(li);
  });
}

// Add task
async function addTask() {
  const input = document.getElementById('taskInput');

  await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title: input.value })
  });

  input.value = '';
  loadTasks();
}

// Delete task
async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  loadTasks();
}

// Initial load
loadTasks();