"use strict";



//rozwiazanie doprowadzone do stanu "działającego" przez DeepSeek ( problemy z importem modułu grok więc jako zwykłe żadanie HTTP)
//... chociaz i tak to jest bardzo analogiczne do jednego z materiałów na stronie kursu
async function getCategoryFromAI(toDo, key) {
    const requestBody = {
        "model": "llama-3.1-8b-instant",
        "messages": [
            {
                "role": "user",
                "content": `I will give you the title and description of the task from my ToDo app.
                You will assign the task to one of the given categories. 
                In return, i want only the word(s) representing the category.
                List of categories: university home duties friends relax other 
                Title: ${toDo.title} 
                Description: ${toDo.description}`
            }
        ],
        "temperature": 1,
        "max_tokens": 10, 
        "top_p": 1,
        "stream": false
    };
    
    console.log('Sending to API:', JSON.stringify(requestBody, null, 2));
    
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${key}`
        },
        body: JSON.stringify(requestBody)
    });
    
    const data = await response.json();
    console.log('API Response:', data);
    return data.choices[0].message.content.trim();
}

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
req.open("GET", "https://api.jsonbin.io/v3/b/690508fdd0ea881f40ca193a/latest", true);
req.setRequestHeader("X-Master-Key", "$2a$10$mI7k.UYKIm5dMLyuHiWPEeqBEF3E6v7v5BgWUZ30TF/nQFYpQ4YCq");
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
    const todoListTable = document.getElementById("toDoListTable");
    todoListTable.innerHTML = "";

    const filterInput = document.getElementById("inputSearch");
    const filterValue = filterInput.value.toLowerCase();
    const lowerDateFilter = document.getElementById("searchAfterThisDate");
    const higherDateFilter = document.getElementById("searchBeforeThisDate");
    const filteredByDatesList = todoList.filter(todo => {
    return isDateAfterGiven(todo.dueDate, lowerDateFilter.value) &&
           isDateBeforeGiven(todo.dueDate, higherDateFilter.value);
    });

    for (let i = 0; i < filteredByDatesList.length; i++) {
        const todo = filteredByDatesList[i];
        
        if (
            filterValue === "" ||
            todo.title.toLowerCase().includes(filterValue) ||
            todo.description.toLowerCase().includes(filterValue) ||
            (todo.place && todo.place.toLowerCase().includes(filterValue))
        ) {
            const todoElement = document.createElement("tr");
            todoElement.className = "todo-item";
            
            const todoContent = `
                <td>${todo.title || 'no title'}</td>
                <td>${todo.description || 'no description'}</td>
                <td>${todo.category || 'no category'}</td>
                <td>${todo.place || 'no place'}</td>
                <td>${formatDate(todo.dueDate)}</td>
            `;
            
            todoElement.innerHTML = todoContent;

            const tdButton = document.createElement("td");
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", function() {
                deleteTodo(i);
            });
            deleteButton.className = "btn btn-primary btn-sm btn-danger"
            tdButton.appendChild(deleteButton);
            todoElement.appendChild(tdButton);
            todoListTable.appendChild(todoElement);
        }
    }
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    window.localStorage.setItem("todos", JSON.stringify(todoList));
    updateJSONbin();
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


    getCategoryFromAI(newTodo, groqApiKey).then(category => {
  newTodo.category = category;
  todoList.push(newTodo);
  window.localStorage.setItem("todos", JSON.stringify(todoList));
  updateJSONbin();
  updateTodoList();
    });

   
    inputTitle.value = '';
    inputDescription.value = '';
    inputPlace.value = '';
    inputDate.value = '';
    
    updateTodoList();
    updateJSONbin();
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById("inputSearch");
    searchInput.addEventListener("input", updateTodoList);
    updateTodoList();
});



let updateJSONbin = function() {
    let req = new XMLHttpRequest();

        req.onreadystatechange = () => {
        if (req.readyState == XMLHttpRequest.DONE) {
        updateTodoList();
        }
    };

    req.open("PUT", "https://api.jsonbin.io/v3/b/690508fdd0ea881f40ca193a", true);
    req.setRequestHeader("Content-Type", "application/json");
    req.setRequestHeader("X-Master-Key", "$2a$10$mI7k.UYKIm5dMLyuHiWPEeqBEF3E6v7v5BgWUZ30TF/nQFYpQ4YCq");
    req.send(JSON.stringify(todoList));
}

function resetDateRange() {
    document.getElementById("searchBeforeThisDate").value= "";
    document.getElementById("searchAfterThisDate").value= "";
}

function isDateAfterGiven (testedDate, otherDate) {
    if(otherDate == "") {
        return true;
    }
    return new Date(testedDate) >= new Date(otherDate);
}

function isDateBeforeGiven (testedDate, otherDate) {
    if(otherDate == "") {
        return true;
    }
    return new Date(testedDate) <= new Date(otherDate);
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById("searchBeforeThisDate");
    searchInput.addEventListener("input", updateTodoList);
    updateTodoList();
});

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById("searchAfterThisDate");
    searchInput.addEventListener("input", updateTodoList);
    updateTodoList();
});


const groqApiKey = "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";


    

    



    
    