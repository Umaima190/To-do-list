// select elements from html 
const Formtodo = document.getElementById('form')
const inputTodo = document.getElementById('todo')
const ulTodo = document.getElementById('todo-list')

// load saved tasks when page opens
document.addEventListener('DOMContentLoaded', displayTasks);

// add tasks when form submits
Formtodo.addEventListener('submit', addTask);

function addTask(e) {
    e.preventDefault()
    const taskText = inputTodo.value.trim()
    if (taskText === '') {
        alert('Please enter a task')
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false

    }
    createTaskElement(task);
    saveTask(task);
    inputTodo.value = '';
}

function createTaskElement(task) {
    const li = document.createElement('li')
    li.dataset.id = task.id;
    if (task.completed) li.classList.add(completed);

    li.innerHTML = `
    <span class="task-text">${task.text}</span>
    <div class="actions">
        <button class="complete-btn" title="Mark Completed">✔️</button>
        <button class="delete-btn" title="Delete">❌</button>
    </div>
    `;

// add buttons events 
li.querySelector('.complete-btn').addEventListener('click', toggleTask);
li.querySelector('.delete-btn').addEventListener('click', deleteTask);
ulTodo.appendChild(li);
}
function toggleTask(e) {
    const li = e.target.closest('li')
    const id = Number(li.dataset.id)
    li.classList.toggle('completed')

    let tasks = getTasks()
    tasks = tasks.map(task => {
        if (task.id === id) task.completed = task.completed;
        return task
    })
    localStorage.setItem('tasks', JSON.stringify(tasks))
}
function deleteTask(e) {
    const li = e.target.closest('li')
    const id = Number(li.dataset.id)


li.style.transition = 'opacity 0.3s ease'
li.style.opacity = '0'

setTimeout(() => {
    li.remove()
    removeTask(id)
}, 300)
}

function getTasks() {
    return JSON.parse(localStorage.getItem('tasks')) || []
}

function saveTask(task) {
    const tasks = getTasks()
    tasks.push(task)
    localStorage.setItem('tasks', JSON.stringify(tasks))
}
function removeTask(id) {
    let tasks = getTasks()
    tasks = tasks.filter(task => task.id !==id)
    localStorage.setItem('tasks', JSON.stringify(tasks))

}
function displayTasks() {
    const tasks = getTasks()
    tasks.forEach(task => createTaskElement(task));
}