const form = document.getElementById("todo-form")
const input = document.getElementById("todo-input")
const todoList = document.getElementById("todo-list")

let todos = [];

function loadTodos () {
    const savedTodos = localStorage.getItem("todos")
    if(savedTodos) {
        todos = JSON.parse(savedTodos);
        renderTodos();
    }
}

function saveTodos (){
    localsStorage.setItem("todos", JSON.stringify(todos))
}

function renderTodos(){
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        if(todo.completed) li.classList.add("completed")

        const span = document.createElement("span")
        span.classList.add(todo-text);
        span.textContent = todo.text;
        span.addEventListener("click", () => toggleComplete(index))

        const deleteBtn = document.createElement("button")
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", () => deleteTodo(index))

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.append(li);
    });
}

function addTodo(text) {
    if(text.trim() === ""){
        alert("please add me task!");
        return;   
    }
}