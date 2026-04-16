let todoList = [];
const containerElement = document.querySelector(".todo-container");
const inputElement = document.querySelector("#todo-input");
const dateElement = document.querySelector("#todo-date");
const addButton = document.querySelector(".btn-todo");

addButton.addEventListener("click", function() {
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;

  if (todoItem.trim() === '') return;

  todoList.push({ item: todoItem, dueDate: todoDate });
  inputElement.value = "";
  dateElement.value = "";
  displayItems();
});

containerElement.addEventListener('click', function(event) {
  if (event.target.classList.contains('btn-delete')) {
    let index = Number(event.target.dataset.index);
    todoList.splice(index, 1);
    displayItems();
  }
});

function displayItems() {
  let newHTML = "";

  for (let index = 0; index < todoList.length; index++) {
    let { item, dueDate } = todoList[index];
    let displayDate = dueDate ? dueDate : 'No date';

    newHTML += `
         
        <span>${item}</span>
        <span>${displayDate}</span>
        <button class="btn-delete btn" data-index="${index}">Delete</button>
        
        `;
  }
  containerElement.innerHTML = newHTML;
}
