const addBtn = document.querySelector('#addBtn');
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');
const toggle = document.getElementById('darkModeToggle');

// Load dark mode from localStorage
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    toggle.checked = true;
}

// Toggle dark mode
toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
});

// Add task
addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="task-actions">
            <input type="checkbox" class="task-check">
            <button class="delete">Delete</button>
        </div>
    `;
    list.appendChild(li);
    input.value = "";
});

// Handle task check and delete (event delegation)
list.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
        e.target.closest("li").remove();
    }
});

list.addEventListener("change", function (e) {
    if (e.target.classList.contains("task-check")) {
        const taskText = e.target.closest("li").querySelector(".task-text");
        taskText.classList.toggle("completed");
    }
});
