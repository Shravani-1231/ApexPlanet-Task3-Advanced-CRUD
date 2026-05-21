let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

    let taskInput = document.getElementById("taskInput");
    let dateInput = document.getElementById("dateInput");
    let priorityInput = document.getElementById("priorityInput");

    let taskText = taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task");
        return;
    }

    let task = {

        text: taskText,
        date: dateInput.value || "No Date",
        priority: priorityInput.value,
        completed: false

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";
    dateInput.value = "";
}

function displayTasks(filteredTasks = tasks){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    filteredTasks.forEach((task,index)=>{

        let li = document.createElement("li");

        if(task.completed){

            li.classList.add("completed");
        }

        li.innerHTML = `

            <h3>${task.text}</h3>

            <p>📅 ${task.date}</p>

            <p>🔥 Priority: ${task.priority}</p>

            <div class="task-buttons">

                <button onclick="completeTask(${index})">

                    ${task.completed ? "Undo" : "Complete"}

                </button>

                <button onclick="editTask(${index})">

                    Edit

                </button>

                <button onclick="deleteTask(${index})">

                    Delete

                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

function completeTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

function editTask(index){

    let newTask = prompt(

        "Edit Task",
        tasks[index].text

    );

    if(newTask !== null && newTask.trim() !== ""){

        tasks[index].text = newTask;

        saveTasks();

        displayTasks();
    }
}

function saveTasks(){

    localStorage.setItem(

        "tasks",
        JSON.stringify(tasks)

    );
}

function searchTask(){

    let searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let filteredTasks = tasks.filter(task =>

        task.text.toLowerCase()
        .includes(searchValue)

    );

    displayTasks(filteredTasks);
}

function filterTasks(type){

    if(type === "completed"){

        let completedTasks = tasks.filter(

            task => task.completed
        );

        displayTasks(completedTasks);
    }

    else if(type === "pending"){

        let pendingTasks = tasks.filter(

            task => !task.completed
        );

        displayTasks(pendingTasks);
    }

    else{

        displayTasks(tasks);
    }
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");
}

function updateTaskCount(){

    let completedTasks = tasks.filter(

        task => task.completed
    ).length;

    document.getElementById("taskCount").innerHTML =

        `Total Tasks: ${tasks.length}
         | Completed: ${completedTasks}`;
}