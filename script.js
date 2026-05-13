// script.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.task-form');
    const taskInput = document.getElementById('task');
    const prioritySelect = document.getElementById('priority');
    const taskList = document.getElementById('tasks');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const taskTitle = taskInput.value.trim();
        const priority = prioritySelect.value;

        // Validate that the title is not empty
        if (taskTitle === '') {
            alert('Task title is required.');
            return;
        }

        // Add the task to the list
        const li = document.createElement('li');
        li.textContent = `${taskTitle} - Priority: ${priority.charAt(0).toUpperCase() + priority.slice(1)}`;
        taskList.appendChild(li);

        // Remove the "No tasks yet." message if present
        const emptyLi = taskList.querySelector('.empty');
        if (emptyLi) {
            emptyLi.remove();
        }

        // Clear the input field
        taskInput.value = '';
    });
});