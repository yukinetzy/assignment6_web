// Task 0
console.log("Name: Sultan");
console.log("Group: SE-2423");
alert("Hello, JavaScript World!");

// Task 1
let hero = "Sultan";
let age = 21;
let isHuman = false;

console.log(hero + " age: " + age);
console.log("Is he human? " + isHuman);
console.log("Next year age: " + (age + 1));

// Task 2 - Change content
document.getElementById("changeTextBtn").addEventListener("click", () => {
    document.getElementById("intro").textContent = "Welcome, Reze, to your next mission.";
});

// Task 3 - Change styles
const box = document.getElementById("styleBox");
document.getElementById("bgBtn").addEventListener("click", () => {
    box.style.backgroundColor = "#3c096c";
});
document.getElementById("fontBtn").addEventListener("click", () => {
    box.style.fontSize = "20px";
});

// Task 4 - Add/Remove elements
const list = document.getElementById("itemList");
document.getElementById("addItem").addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = "New item added!";
    list.appendChild(li);
});
document.getElementById("removeItem").addEventListener("click", () => {
    if (list.lastChild) list.removeChild(list.lastChild);
});

// Task 5 - Mouse events
const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseover", () => {
    mouseBox.style.backgroundColor = "#9d4edd";
});
mouseBox.addEventListener("mouseout", () => {
    mouseBox.style.backgroundColor = "#4a148c";
});

// Task 6 - Keyboard events
const input = document.getElementById("liveInput");
const display = document.getElementById("displayText");
input.addEventListener("keyup", () => {
    display.textContent = "You typed: " + input.value;
});

// Task 7 - Form validation
document.getElementById("myForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();
    const msg = document.getElementById("errorMsg");

    if (!name || !email || !pass) {
        msg.textContent = "All fields are required!";
        msg.style.color = "red";
    } else {
        msg.textContent = "Form submitted successfully!";
        msg.style.color = "lime";
    }
});

// Task 8 - Mini Project (To-Do List)
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
let tasks = [];

document.getElementById("addTask").addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return;
    const li = document.createElement("li");
    li.textContent = text + " — mission accepted.";
    li.addEventListener("click", () => li.classList.toggle("completed"));

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.addEventListener("click", () => {
        taskList.removeChild(li);
        tasks = tasks.filter(t => t !== text);
    });

    li.appendChild(del);
    taskList.appendChild(li);
    tasks.push(text);
    taskInput.value = "";
});
