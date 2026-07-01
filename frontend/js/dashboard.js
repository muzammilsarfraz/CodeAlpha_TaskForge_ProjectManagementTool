const API_URL = "http://localhost:3000/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));
if (user) {

    document.getElementById("navbarUser").innerHTML =
        `👋 ${user.name}`;

}

if (!token) {
    window.location.href = "login.html";
}

if (user) {

    document.getElementById("welcomeText").innerText =
        `👋 Welcome, ${user.name}`;

}

const projectInput = document.getElementById("projectTitle");
const projectDescription = document.getElementById("projectDescription");
const createProjectBtn = document.getElementById("createProjectBtn");
const projectsContainer = document.getElementById("projectsContainer");
const assignedToSelect = document.getElementById("taskAssignedTo");
const taskModal = document.getElementById("taskModal");
const saveTaskBtn = document.getElementById("saveTaskBtn");
const deleteModal = document.getElementById("deleteModal");
const deleteMessage = document.getElementById("deleteMessage");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const projectModal = document.getElementById("projectModal");
const newProjectBtn = document.getElementById("newProjectBtn");
const projectModalTitle = document.getElementById("projectModalTitle");

let currentProjectId = null;
let editingTaskId = null;
let allTasks = [];
let allProjects = [];
let deleteType = "";
let deleteId = "";

// Logout
function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";

}

// Open Modal
function addTask(projectId) {

    currentProjectId = projectId;

    taskModal.style.display = "flex";

}

// Close Modal
function closeModal() {

    taskModal.style.display = "none";

    editingTaskId = null;

    document.getElementById("modalTitle").innerText = "Add New Task";

    saveTaskBtn.innerText = "Create Task";

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("taskPriority").value = "Medium";
    document.getElementById("taskDueDate").value = "";

}

function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.innerText = message;

    toast.className = `toast ${type} show`;

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

function animateCounter(id, endValue){

    let current = 0;

    const element = document.getElementById(id);

    const timer = setInterval(()=>{

        current++;

        element.innerText = current;

        if(current >= endValue){

            clearInterval(timer);

        }

    },40);

}

async function loadUsers() {

    try {

        const response = await fetch(`${API_URL}/users`);

        const users = await response.json();

        assignedToSelect.innerHTML =
            `<option value="">Select User</option>`;

        users.forEach(user => {

            assignedToSelect.innerHTML += `

                <option value="${user._id}">
                    ${user.name}
                </option>

            `;

        });

    } catch (error) {

        console.error(error);

    }

}

function editProject(projectId) {

    const project = allProjects.find(p => p._id === projectId);

    if (!project) return;

    projectModalTitle.innerText = "Edit Project";

    createProjectBtn.innerText = "Update Project";

    createProjectBtn.dataset.projectId = projectId;

    projectInput.value = project.title;

    projectDescription.value = project.description || "";

    projectModal.style.display = "flex";

}

async function deleteProject(projectId, confirmed = false)  {



    if (!confirmed) {

    const project = allProjects.find(
        p => p._id === projectId
    );

    openDeleteModal(
        "project",
        projectId,
        project?.title || ""
    );

    return;

}

    try {

        const response = await fetch(
            `${API_URL}/projects/${projectId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {

            showToast(data.message, "error");
            return;

        }

        showToast("Project deleted successfully", "success");

        loadProjects();

    } catch (error) {

        console.error(error);

        showToast("Something went wrong", "error");

    }

}

function openDeleteModal(type, id, name = "") {

    deleteType = type;
    deleteId = id;

    if (type === "project") {

        deleteMessage.innerText =
            `Are you sure you want to delete "${name}"? This will also delete all tasks in this project.`;

    } else {

        deleteMessage.innerText =
            "Are you sure you want to delete this task?";

    }

    deleteModal.style.display = "flex";

}

function closeDeleteModal() {

    deleteModal.style.display = "none";

    deleteType = "";
    deleteId = "";

}

function openProjectModal() {

    projectModalTitle.innerText = "Create Project";

    createProjectBtn.innerText = "Create Project";

    delete createProjectBtn.dataset.projectId;

    projectInput.value = "";

    projectDescription.value = "";

    projectModal.style.display = "flex";

}

function closeProjectModal() {

    projectModal.style.display = "none";

}

// Load Projects
async function loadProjects() {

    const response = await fetch(`${API_URL}/projects`, {

        headers: {

            Authorization: `Bearer ${token}`

        }

    });

    const projects = await response.json();

    if (projects.length === 0) {

    projectsContainer.innerHTML = `

        <div class="empty-projects">

            <div class="empty-project-icon">

                📁

            </div>

            <h2>No Projects Yet</h2>

            <p>

                Create your first project to start managing tasks.

            </p>

            <button
                class="new-project-btn"
                onclick="openProjectModal()">

                ➕ New Project

            </button>

        </div>

    `;

    document.getElementById("projectCount").innerText = 0;
    document.getElementById("taskCount").innerText = 0;
    document.getElementById("completedCount").innerText = 0;

    return;

}

    allProjects = projects;

    animateCounter("projectCount", projects.length);

let totalTasks = 0;

let completedTasks = 0;

    projectsContainer.innerHTML = "";
    allTasks = [];

    for (const project of projects) {

        const taskResponse = await fetch(

            `${API_URL}/tasks/project/${project._id}`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const tasks = await taskResponse.json();
        allTasks.push(...tasks);

        totalTasks += tasks.length;

completedTasks += tasks.filter(task => task.status === "Completed").length;

        const todo = tasks.filter(task => task.status === "To Do");

        const progress = tasks.filter(task => task.status === "In Progress");

        const completed = tasks.filter(task => task.status === "Completed");

        projectsContainer.innerHTML += `

<div class="project-card">

<div class="project-header">

    <div>

        <h2>📁 ${project.title}</h2>

        <p class="project-description">
            ${project.description || "No description"}
        </p>

    </div>

    <div class="project-actions">

    <button
        class="edit-project-btn"
        onclick="editProject('${project._id}')">

        ✏ Edit

    </button>

</div>

</div>

<div class="project-info">

    <span>👤 ${project.owner?.name || "Unknown"}</span>

    <span>📅 ${new Date(project.createdAt).toLocaleDateString()}</span>

    <span>📋 ${tasks.length} Tasks</span>

</div>

<div class="project-actions">

    <button
        class="edit-project-btn"
        onclick="editProject('${project._id}')">

        ✏ Edit Project

    </button>

    <button
        class="delete-project-btn"
        onclick="deleteProject('${project._id}')">

        🗑 Delete Project

    </button>

</div>

<div class="board">

    <div class="column">

        <h3>📝 To Do</h3>

        ${renderTasks(todo, project._id)}

    </div>

    <div class="column">

        <h3>🚀 In Progress</h3>

        ${renderTasks(progress, project._id)}

    </div>

    <div class="column">

        <h3>✅ Completed</h3>

        ${renderTasks(completed, project._id)}

    </div>

</div>

<button

class="add-task-btn"

onclick="addTask('${project._id}')">

➕ Add Task

</button>

</div>

`;
tasks.forEach(task => {

    loadComments(task._id);

});

    }

    animateCounter("taskCount", totalTasks);

animateCounter("completedCount", completedTasks);

}



function renderTasks(tasks, projectId) {

    if (tasks.length === 0) {

    return `

    <div class="empty-state">

        <div class="empty-icon">

            📋

        </div>

        <h4>No Tasks Yet</h4>

        <p>

            Create your first task for this column.

        </p>

        <button
            class="add-task-btn"
            onclick="addTask('${projectId}')">

            ➕ Add Task

        </button>

    </div>

    `;

}

    return tasks.map(task => `

    <div class="task-card">

        <h4>${task.title}</h4>

        <p>${task.description || ""}</p>

        <p class="assigned-user">
    👤 Assigned:
    ${task.assignedTo ? task.assignedTo.name : "Unassigned"}
</p>

        <p class="priority ${task.priority.toLowerCase()}">
    ${task.priority}
</p>

        <p>📅 ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}</p>

        <label class="status-label">

    📌 Status

</label>

        <select
class="status-select ${task.status.replace(/\s/g,'').toLowerCase()}"
onchange="updateTaskStatus('${task._id}', this.value)">

            <option value="To Do" ${task.status==="To Do"?"selected":""}>To Do</option>

            <option value="In Progress" ${task.status==="In Progress"?"selected":""}>In Progress</option>

            <option value="Completed" ${task.status==="Completed"?"selected":""}>Completed</option>

        </select>

        <div class="comments-section">

    <h4>💬 Comments</h4>

    <div class="comments-list" id="comments-${task._id}">

        Loading...

    </div>

    <input
        type="text"
        id="comment-${task._id}"
        placeholder="Write a comment">

    <button
        onclick="addComment('${task._id}')">

        Add Comment

    </button>

</div>


        <div class="task-actions">

    <button
        class="edit-task-btn"
        onclick="editTask('${task._id}')">

        ✏ Edit

    </button>

    <button
        class="delete-task-btn"
        onclick="deleteTask('${task._id}')">

        🗑 Delete

    </button>

</div>

    </div>

    `).join("");

}

// Create Project
createProjectBtn.addEventListener("click", async () => {

    const title = projectInput.value.trim();
    const description = projectDescription.value.trim();

    if (!title) {

        showToast("Enter project title", "warning");

        return;

    }

    const projectId = createProjectBtn.dataset.projectId;

const url = projectId
    ? `${API_URL}/projects/${projectId}`
    : `${API_URL}/projects`;

const method = projectId
    ? "PUT"
    : "POST";

    

await fetch(url,{

        method,

        headers: {

            "Content-Type": "application/json",

            Authorization: `Bearer ${token}`

        },

        body: JSON.stringify({

            title,

            description

        })

    });

    projectInput.value = "";

    projectDescription.value = "";

    createProjectBtn.innerText =
    "Create Project";

delete createProjectBtn.dataset.id;

    loadProjects();
    closeProjectModal();

});

// Save Task
saveTaskBtn.addEventListener("click", async () => {

    const title = document.getElementById("taskTitle").value.trim();

    const description = document.getElementById("taskDescription").value.trim();

    const priority = document.getElementById("taskPriority").value;

    const dueDate = document.getElementById("taskDueDate").value;

    const assignedTo = assignedToSelect.value;

    if (!title) {

        showToast("Enter task title", "warning");

        return;

    }

    const url = editingTaskId
    ? `${API_URL}/tasks/${editingTaskId}`
    : `${API_URL}/tasks`;

const method = editingTaskId ? "PUT" : "POST";

    await fetch(url, {

    method,

    headers: {

        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`

    },

    body: JSON.stringify({

        title,
        description,
        assignedTo,
        priority,
        dueDate,
        project: currentProjectId

    })

});

    closeModal();

    loadProjects();

});

cancelDeleteBtn.addEventListener("click", () => {

    closeDeleteModal();

});

confirmDeleteBtn.addEventListener("click", async () => {

    const id = deleteId;
    const type = deleteType;

    closeDeleteModal();

    if (type === "task") {

        await deleteTask(id, true);

    } else if (type === "project") {

        await deleteProject(id, true);

    }

});

newProjectBtn.addEventListener("click", openProjectModal);


async function updateTaskStatus(taskId, status) {

    try {



        const response = await fetch(`${API_URL}/tasks/${taskId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                status

            })

        });

        const data = await response.json();

        if (!response.ok) {

            showToast(data.message, "error");

            return;

        }

        loadProjects();

        event.target.className =
`status-select ${status.replace(/\s/g,'').toLowerCase()}`;

    } catch (error) {

        console.error(error);

    }

}

async function deleteTask(taskId, confirmed = false) {

    if (!confirmed) {

        openDeleteModal("task", taskId);

        return;

    }

    try {

        const response = await fetch(`${API_URL}/tasks/${taskId}`, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const data = await response.json();

        if (!response.ok) {

            showToast(data.message, "error");

            return;

        }

        loadProjects();

    } catch (error) {

        console.error(error);

    }

}

async function loadComments(taskId) {

    try {

        const response = await fetch(`${API_URL}/comments/${taskId}`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const comments = await response.json();

        const container = document.getElementById(`comments-${taskId}`);

        if (!container) return;

        if (comments.length === 0) {

            container.innerHTML = "<p>No comments yet.</p>";

            return;

        }

        container.innerHTML = comments.map(comment => `

            <div class="comment">

                <strong>${comment.user.name}</strong><br>

                ${comment.text}

            </div>

        `).join("");

    } catch (error) {

        console.error(error);

    }

}

function editTask(taskId) {

    const task = allTasks.find(t => t._id === taskId);

    if (!task) return;

    editingTaskId = task._id;
    currentProjectId = task.project._id || task.project;

    document.getElementById("modalTitle").innerText = "Edit Task";
    saveTaskBtn.innerText = "Save Changes";

    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDescription").value = task.description || "";
    document.getElementById("taskPriority").value = task.priority;
    document.getElementById("taskDueDate").value =
        task.dueDate ? task.dueDate.split("T")[0] : "";

    taskModal.style.display = "flex";

}

async function addComment(taskId) {

    const input = document.getElementById(`comment-${taskId}`);

    const text = input.value.trim();

    if (!text) {

        showToast("Please enter a comment.", "warning");

        return;

    }

    try {

        const response = await fetch(`${API_URL}/comments`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                task: taskId,

                text: text

            })

        });

        const data = await response.json();

        if (!response.ok) {

            showToast(data.message, "error");

            return;

        }

        input.value = "";

        loadComments(taskId);

    } catch (error) {

        console.error(error);

    }

}

loadUsers();
loadProjects();