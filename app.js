// Configuration de l'API (À changer par l'IP de votre EC2 Backend)
const API_URL = 'http://localhost:3000/tasks';
// Exemple pour la prod : const API_URL = 'http://12.34.56.78:3000/tasks';

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Fetch and display tasks on load
document.addEventListener('DOMContentLoaded', fetchTasks);

// Add task on button click
addTaskBtn.addEventListener('click', addTask);

// Add task on Enter key
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.message === 'success') {
            renderTasks(data.data);
        }
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        createTaskElement(task);
    });
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.onclick = () => deleteTask(task.id, li);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.prepend(li); // Add new tasks to the top
}

async function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });

        const data = await response.json();
        if (data.message === 'success') {
            createTaskElement(data.data);
            taskInput.value = '';
            taskInput.focus();
        }
    } catch (error) {
        console.error('Error adding task:', error);
    }
}

async function deleteTask(id, element) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        if (data.message === 'deleted') {
            element.remove();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}
