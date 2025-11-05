const app = document.getElementById('app');

const wrapper = document.createElement('div');
wrapper.className = "max-w-xl mx-auto mt-12 p-6 bg-white rounded-2xl shadow";

const h1 = document.createElement('h1');
h1.textContent = "To-Do List";
h1.className = "text-2xl font-semibold mb-4 text-slate-800";

const inputRow = document.createElement('div');
inputRow.className = "flex items-center mb-4";

const input = document.createElement('input');
input.type = "text";
input.placeholder = "Write a task...";
input.className = "flex-1 border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring focus:ring-slate-200";

const addBtn = document.createElement('button');
addBtn.textContent = "Add Task";
addBtn.className = "ml-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:scale-[.99] transition";

const list = document.createElement('ul');
list.className = "space-y-2";

inputRow.appendChild(input);
inputRow.appendChild(addBtn);

wrapper.appendChild(h1);
wrapper.appendChild(inputRow);
wrapper.appendChild(list);

app.appendChild(wrapper);

// ===== LocalStorage =====
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// ===== create li =====
function createTaskItem(text, completed = false) {
  const li = document.createElement('li');
  li.className = "flex items-center justify-between px-4 py-2 bg-slate-50 rounded-xl border border-slate-200";

  const span = document.createElement('span');
  span.textContent = text;
  span.className = "text-slate-700";
  if (completed) span.classList.add('line-through', 'text-slate-400');

  const removeBtn = document.createElement('button');
  removeBtn.textContent = "Remove";
  removeBtn.className = "text-sm px-2 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600";

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    tasks = tasks.filter(t => t.text !== text);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  li.addEventListener('click', () => {
    span.classList.toggle('line-through');
    span.classList.toggle('text-slate-400');
    // تحديث حالة completion فالlocalStorage
    tasks = tasks.map(t => t.text === text ? {...t, completed: !t.completed} : t);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  li.appendChild(span);
  li.appendChild(removeBtn);

  return li;
}

// ===== add task =====
function addTask() {
  const val = input.value.trim();
  if (val === "") {
    alert("Please enter a task.");
    return;
  }
  const item = createTaskItem(val);
  list.appendChild(item);
  tasks.push({text: val, completed: false});
  localStorage.setItem('tasks', JSON.stringify(tasks));
  input.value = "";
  input.focus();
}

// ===== load tasks from localStorage =====
tasks.forEach(t => {
  const item = createTaskItem(t.text, t.completed);
  list.appendChild(item);
});

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});
