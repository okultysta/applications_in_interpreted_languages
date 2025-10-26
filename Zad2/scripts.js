"use strict";
let todoList = [];

function initList() {
    let savedList = window.localStorage.getItem("todos");
    if (savedList) {
        todoList = JSON.parse(savedList);
    } else {
        todoList.push(
            {
                title: "Learn JS",
                description: "Create a demo application for my TODO's",
                place: "445",
                category: '',
                dueDate: new Date(2024,10,16)
            },
            {
                title: "Lecture test",
                description: "Quick test from the first three lectures",
                place: "F6",
                category: '',
                dueDate: new Date(2024,10,17)
            }
        );
    }
}
//initList(); 

let req = new XMLHttpRequest();
req.open("GET", "https://api.jsonbin.io/v3/b/68fe1a6743b1c97be98233a1/latest", true);
req.setRequestHeader("X-Master-Key", "$2a$10$R8UiOrB/4fWozVzzVRErze01kWLChELu0Kqezqe8E6fvQbz8xumD.");
req.send();
req.onreadystatechange = () => {
  if (req.readyState == XMLHttpRequest.DONE) {
    const response = JSON.parse(req.responseText);
    todoList = response.record || response;
    updateTodoList();
  }
};

function formatDate(date) {
    if (!date) return 'Brak daty';
    const d = new Date(date);
    return d.toLocaleDateString('pl-PL');
}

function updateTodoList() {
    const todoListDiv = document.getElementById("todoListView");
    todoListDiv.innerHTML = "";

    const filterInput = document.getElementById("inputSearch");
    const filterValue = filterInput.value.toLowerCase();

    for (let i = 0; i < todoList.length; i++) {
        const todo = todoList[i];
        
        if (
            filterValue === "" ||
            todo.title.toLowerCase().includes(filterValue) ||
            todo.description.toLowerCase().includes(filterValue) ||
            (todo.place && todo.place.toLowerCase().includes(filterValue))
        ) {
            const todoElement = document.createElement("div");
            todoElement.className = "todo-item";
            
            const todoContent = `
                <h3>${todo.title || 'Brak tytułu'}</h3>
                <p><strong>Opis:</strong> ${todo.description || 'Brak opisu'}</p>
                <p><strong>Miejsce:</strong> ${todo.place || 'Nie podano'}</p>
                <p><strong>Termin:</strong> ${formatDate(todo.dueDate)}</p>
            `;
            
            todoElement.innerHTML = todoContent;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Usuń";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", function() {
                deleteTodo(i);
            });
            
            todoElement.appendChild(deleteButton);
            todoListDiv.appendChild(todoElement);
        }
    }
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    window.localStorage.setItem("todos", JSON.stringify(todoList));
    let req = new XMLHttpRequest();

    req.onreadystatechange = () => {
    if (req.readyState == XMLHttpRequest.DONE) {
       updateTodoList();
    }
};

req.open("PUT", "https://api.jsonbin.io/v3/b/68fe1a6743b1c97be98233a1", true);
req.setRequestHeader("Content-Type", "application/json");
req.setRequestHeader("X-Master-Key", "$2a$10$R8UiOrB/4fWozVzzVRErze01kWLChELu0Kqezqe8E6fvQbz8xumD.");
req.send(JSON.stringify(todoList));
}

function addTodo() {
    const inputTitle = document.getElementById("inputTitle");
    const inputDescription = document.getElementById("inputDescription");
    const inputPlace = document.getElementById("inputPlace");
    const inputDate = document.getElementById("inputDate");

    const newTodo = {
        title: inputTitle.value,
        description: inputDescription.value,
        place: inputPlace.value,
        category: '',
        dueDate: inputDate.value ? new Date(inputDate.value) : null
    };

    todoList.push(newTodo);
    window.localStorage.setItem("todos", JSON.stringify(todoList));
    
    // Czyszczenie formularza
    inputTitle.value = '';
    inputDescription.value = '';
    inputPlace.value = '';
    inputDate.value = '';
    
    updateTodoList();
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById("inputSearch");
    searchInput.addEventListener("input", updateTodoList);
    updateTodoList();
});



let updateJSONbin = function() {
    
    }