document.addEventListener('DOMContentLoaded', () => {
  // ── Dark Mode Toggle ──
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function applyTheme(dark) {
    html.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    themeToggle.querySelector('.icon-sun').classList.toggle('hidden', !dark);
    themeToggle.querySelector('.icon-moon').classList.toggle('hidden', dark);
  }

  const savedTheme = localStorage.getItem('theme');
  applyTheme(savedTheme ? savedTheme === 'dark' : true);

  themeToggle.addEventListener('click', () => {
    applyTheme(!html.classList.contains('dark'));
  });

  // ── State ──
  let todos = [];
  let currentFilter = 'all';

  try {
    todos = JSON.parse(localStorage.getItem('todos')) || [];
  } catch {
    todos = [];
  }

  function saveTodos() {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch {
      // localStorage quota exceeded — silently fail
    }
  }

  // ── DOM References ──
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const todoFooter = document.getElementById('todo-footer');
  const taskCount = document.getElementById('task-count');
  const clearCompletedBtn = document.getElementById('clear-completed');
  const emptyState = document.getElementById('empty-state');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // ── Rendering ──
  function getFilteredTodos() {
    if (currentFilter === 'active') return todos.filter(t => !t.completed);
    if (currentFilter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }

  function renderTodos() {
    const filtered = getFilteredTodos();
    todoList.innerHTML = '';

    filtered.forEach(todo => {
      const li = createTodoElement(todo);
      todoList.appendChild(li);
    });

    // Update count
    const activeCount = todos.filter(t => !t.completed).length;
    taskCount.textContent = `${activeCount}개의 할 일`;

    // Show/hide clear completed
    const completedCount = todos.filter(t => t.completed).length;
    clearCompletedBtn.classList.toggle('hidden', completedCount === 0);

    // Show/hide footer and empty state
    if (todos.length === 0) {
      todoFooter.classList.add('hidden');
      emptyState.classList.remove('hidden');
    } else {
      todoFooter.classList.remove('hidden');
      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
      }
    }
  }

  function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = 'group flex items-center gap-3 px-5 py-4 border-b border-slate-200/10 dark:border-white/5 last:border-b-0 hover:bg-slate-100/50 dark:hover:bg-white/5 transition-colors';
    li.dataset.id = todo.id;
    li.draggable = true;

    // Checkbox
    const toggle = document.createElement('button');
    toggle.className = `todo-toggle w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
      todo.completed
        ? 'bg-gradient-to-r from-blue-500 to-violet-500 border-transparent'
        : 'border-slate-400 dark:border-gray-600 hover:border-blue-400'
    }`;
    toggle.innerHTML = todo.completed
      ? '<svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>'
      : '';
    toggle.addEventListener('click', () => toggleTodo(todo.id));

    // Text
    const text = document.createElement('span');
    text.className = `todo-text flex-1 ${todo.completed ? 'line-through text-slate-400 dark:text-gray-600' : ''}`;
    text.textContent = todo.text;
    text.addEventListener('dblclick', () => startEdit(li, todo));

    // Edit input
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'todo-edit hidden flex-1 bg-transparent border-b-2 border-blue-400 px-1 py-0.5 text-slate-800 dark:text-gray-200 focus:outline-none';
    editInput.value = todo.text;

    // Action buttons
    const actions = document.createElement('div');
    actions.className = 'flex gap-1 opacity-0 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity';

    const editBtn = document.createElement('button');
    editBtn.className = 'p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-400 dark:text-gray-500';
    editBtn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>';
    editBtn.addEventListener('click', () => startEdit(li, todo));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'p-1.5 rounded-lg hover:bg-red-500/10 transition-colors text-slate-400 dark:text-gray-500 hover:text-red-400';
    deleteBtn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(toggle);
    li.appendChild(text);
    li.appendChild(editInput);
    li.appendChild(actions);

    // Drag events
    li.addEventListener('dragstart', handleDragStart);
    li.addEventListener('dragover', handleDragOver);
    li.addEventListener('dragleave', handleDragLeave);
    li.addEventListener('drop', handleDrop);
    li.addEventListener('dragend', handleDragEnd);

    return li;
  }

  // ── CRUD ──
  function addTodo(text) {
    const todo = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      text: text,
      completed: false,
      createdAt: Date.now(),
    };
    todos.unshift(todo);
    saveTodos();
    renderTodos();

    const firstItem = todoList.firstElementChild;
    if (firstItem) firstItem.classList.add('todo-enter');
  }

  function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    }
  }

  function deleteTodo(id) {
    const li = todoList.querySelector(`[data-id="${id}"]`);
    if (li) {
      li.classList.add('todo-exit');
      li.addEventListener('animationend', () => {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
      }, { once: true });
    }
  }

  function startEdit(li, todo) {
    const text = li.querySelector('.todo-text');
    const editInput = li.querySelector('.todo-edit');

    text.classList.add('hidden');
    editInput.classList.remove('hidden');
    editInput.value = todo.text;
    editInput.focus();
    editInput.select();

    function saveEdit() {
      const newText = editInput.value.trim();
      if (!newText) {
        deleteTodo(todo.id);
        return;
      }
      todo.text = newText;
      saveTodos();
      renderTodos();
    }

    function cancelEdit() {
      editInput.value = todo.text;
      text.classList.remove('hidden');
      editInput.classList.add('hidden');
    }

    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveEdit();
      } else if (e.key === 'Escape') {
        cancelEdit();
      }
    }, { once: true });

    editInput.addEventListener('blur', () => {
      if (!editInput.classList.contains('hidden')) {
        saveEdit();
      }
    }, { once: true });
  }

  function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
  }

  // ── Drag & Drop ──
  let dragSrcIndex = null;

  function handleDragStart(e) {
    const id = this.dataset.id;
    dragSrcIndex = todos.findIndex(t => t.id === id);
    this.classList.add('todo-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    this.classList.add('todo-drag-over');
  }

  function handleDragLeave() {
    this.classList.remove('todo-drag-over');
  }

  function handleDrop(e) {
    e.preventDefault();
    this.classList.remove('todo-drag-over');

    const targetId = this.dataset.id;
    const targetIndex = todos.findIndex(t => t.id === targetId);

    if (dragSrcIndex !== null && dragSrcIndex !== targetIndex) {
      const [moved] = todos.splice(dragSrcIndex, 1);
      todos.splice(targetIndex, 0, moved);
      saveTodos();
      renderTodos();
    }
  }

  function handleDragEnd() {
    this.classList.remove('todo-dragging');
    document.querySelectorAll('.todo-drag-over').forEach(el => el.classList.remove('todo-drag-over'));
  }

  // ── Event Listeners ──
  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) {
      todoInput.classList.add('shake');
      todoInput.addEventListener('animationend', () => todoInput.classList.remove('shake'), { once: true });
      return;
    }
    addTodo(text);
    todoInput.value = '';
    todoInput.focus();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTodos();
    });
  });

  clearCompletedBtn.addEventListener('click', clearCompleted);

  // ── Initial Render ──
  renderTodos();
});
