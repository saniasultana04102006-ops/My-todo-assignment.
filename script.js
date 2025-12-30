// 1. SELECT ELEMENTS
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

// 2. CREATE & READ
function addTodo() {
    const taskValue = input.value;

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Create the list item (li)
    const li = document.createElement("li");
    
    // Create the text part (Update/Read)
    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskValue}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    // Add to the list (Read)
    list.appendChild(li);
    input.value = ""; // Clear the box
}

// 3. UPDATE (Mark as done)
function toggleTask(element) {
    element.parentElement.classList.toggle("checked");
}

// 4. DELETE
function deleteTask(button) {
    const itemToDelete = button.parentElement;
    itemToDelete.remove();
}