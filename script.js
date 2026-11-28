// HTML Elements
let listName = document.getElementById("listName");
let taskInput = document.getElementById("taskInput");
let createBtn = document.getElementById("createBtn");
let addBtn = document.getElementById("addBtn");
let resetBtn = document.getElementById("resetBtn");
let taskList = document.getElementById("taskList");
let heading = document.getElementById("heading");

// empty array

let tasks = [];

//New Todo List

createBtn.addEventListener("click", function() {

    let name = listName.value.trim();

    if (name === "") {
        alert("Please enter a list name!");
    } 
    else {
        tasks = [];

        heading.innerText = name;

        listName.value = "";

        displayTasks();

        alert("New Todo List Created!");
    }

});
// Add New Task

addBtn.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
    } 
    else {

        tasks.push(task);

        taskInput.value = "";

        displayTasks();

    }

});

// Tasks (Read)

function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML =
        '<li class="empty">No tasks added yet!</li>';

    }

    else {

        tasks.forEach(function(task, index) {

            let li = document.createElement("li");

            let span = document.createElement("span");

            span.className = "task-text";
            span.innerText = task;

            let actions = document.createElement("div");

            actions.className = "actions";

            // Edit Button

            let editBtn = document.createElement("button");

            editBtn.innerText = "Edit";
            editBtn.className = "edit-btn";

            editBtn.addEventListener("click", function() {

                editTask(index);

            });

            // Delete Button

            let deleteBtn = document.createElement("button");

            deleteBtn.innerText = "Delete";
            deleteBtn.className = "delete-btn";

            deleteBtn.addEventListener("click", function() {

                deleteTask(index);

            });

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(span);
            li.appendChild(actions);

            taskList.appendChild(li);

        });

    }

}

// Edit Existing Task (Update)
function editTask(index) {

    let newTask = prompt("Edit your task:", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index] = newTask.trim();

        displayTasks();

    }

}
// Task (Delete)

function deleteTask(index) {

    let confirmDelete = confirm("Do you want to delete this task?");

    if (confirmDelete) {

        tasks.splice(index, 1);

        displayTasks();

    }

}
// Reset Entire List

resetBtn.addEventListener("click", function() {

    let confirmReset = confirm("Are you sure you want to clear the entire list?");

    if (confirmReset) {

        tasks = [];

        heading.innerText = "My Tasks";

        listName.value = "";
        taskInput.value = "";

        displayTasks();

    }

});