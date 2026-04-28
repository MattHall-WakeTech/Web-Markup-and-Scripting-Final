let tasks = [];
let nextId = 1;

const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const priorityInput = document.getElementById("priority");
const importantInput = document.getElementById("important");
const completedInput = document.getElementById("completed");
const taskManager = document.getElementById("taskmanager");
const errorMessage = document.getElementById("errorMessage");

// Takes care of the form submission and creates a new task object
taskForm.addEventListener("submit", function(event) {
   event.preventDefault();

   const taskName = taskNameInput.value.trim();

   // No empty tasks allowed, please and thank you.
   if (taskName === "") {
      errorMessage.textContent = "Please enter a task name.";
      return;
   }

   const today = new Date();

   //Here task objects are created using the form values.
   const task = {
      id: nextId,
      name: taskName,
      priority: priorityInput.value,
      isImportant: importantInput.checked,
      isCompleted: completedInput.checked,
      date: today.toLocaleDateString()
   };

   tasks.push(task);
   nextId++;

   taskNameInput.value = "";
   priorityInput.value = "High";
   importantInput.checked = false;
   completedInput.checked = false;
   errorMessage.textContent = "";

   displayTasks();

   // Logs the task list as a JSON whenever a fresh task is added
   console.log(JSON.stringify(tasks));
});

// Displays tasks inside the taskmanager div using innerHTML
function displayTasks() {
   taskManager.innerHTML = "";

   for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];

      taskManager.innerHTML += `
         <div class="task" id="task-${task.id}">
            <h3>${task.name}</h3>
            <p><strong>Priority:</strong> ${task.priority}</p>
            <p><strong>Important:</strong> ${task.isImportant ? "Yes" : "No"}</p>
            <p><strong>Completed:</strong> ${task.isCompleted ? "Yes" : "No"}</p>
            <p><strong>Date Added:</strong> ${task.date}</p>
            <div class="task-buttons">
               <button class="complete-btn" onclick="toggleCompleted(${task.id})">Toggle Complete</button>
               <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
               <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
         </div>
      `;
   }

   applyTaskStyles();
}

// this is what lets us apply visual styles based on priority and completion state
function applyTaskStyles() {
   for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
      const taskDiv = document.getElementById(`task-${task.id}`);
      const taskTitle = taskDiv.querySelector("h3");

      if (task.priority === "High") {
         taskDiv.style.borderLeftColor = "#d62828";
      } else if (task.priority === "Medium") {
         taskDiv.style.borderLeftColor = "#f4a261";
      } else {
         taskDiv.style.borderLeftColor = "#2a9d8f";
      }

      // this bit highlights tasks that are marked important in red
      if (task.isImportant) {
         taskDiv.style.backgroundColor = "#ffe5e5";
         taskTitle.style.color = "red";
      }

      //adds a line-through to tasks that are completed
      if (task.isCompleted) {
         taskTitle.style.textDecoration = "line-through";
      }
   }
}

// toggle that changes a task between complete and incomplete
function toggleCompleted(id) {
   for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
         tasks[i].isCompleted = !tasks[i].isCompleted;
      }
   }

   displayTasks();

   // Logs the task list as a JSON whenever a task is edited
   console.log(JSON.stringify(tasks));
}

// This lets you edit the name of an existing task
function editTask(id) {
   for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) {
         const updatedName = prompt("Edit task name:", tasks[i].name);

         if (updatedName !== null && updatedName.trim() !== "") {
            tasks[i].name = updatedName.trim();
         }
      }
   }

   displayTasks();
   console.log(JSON.stringify(tasks));
}

// Deletes tasks from the task array
function deleteTask(id) {
   tasks = tasks.filter(function(task) {
      return task.id !== id;
   });

   displayTasks();

   // Logs the task list as a JSOn whenever a task is deleted
   console.log(JSON.stringify(tasks));
}