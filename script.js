const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

todoForm.addEventListener('submit', function(e) {
  e.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = '';
});

function addTodo(task) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = task;
  li.appendChild(span);

  span.addEventListener('click', function() {
    li.classList.toggle('done');
  });

  const btn = document.createElement('button');
  btn.textContent = "Done";
  btn.className = "remove-btn";
  btn.addEventListener('click', function() {
    todoList.removeChild(li);
  });

  li.appendChild(btn);
  todoList.appendChild(li);
}
