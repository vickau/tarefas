// Tarefas iniciais padrão
const defaultTodos = [
  {
    id: 1,
    text: "Criar funcionalidade X no sistema",
    category: "Trabalho",
    isCompleted: false,
  },
  {
    id: 2,
    text: "Ir para a academia",
    category: "Pessoal",
    isCompleted: false,
  },
  {
    id: 3,
    text: "Estudar React",
    category: "Estudos",
    isCompleted: false,
  },
];

// Estado da aplicação (carrega do localStorage ou usa o padrão)
let todos = JSON.parse(localStorage.getItem("todos_app_data")) || defaultTodos;
let search = "";
let filter = "All";
let sort = "";

// Elementos do DOM
const todoListEl = document.getElementById("todo-list");
const searchInputEl = document.getElementById("search-input");
const filterSelectEl = document.getElementById("filter-select");
const sortAscBtn = document.getElementById("sort-asc");
const sortDescBtn = document.getElementById("sort-desc");
const todoFormEl = document.getElementById("todo-form");
const todoTitleInput = document.getElementById("todo-title");
const todoCategorySelect = document.getElementById("todo-category");

// Salva no localStorage
function saveTodos() {
  localStorage.setItem("todos_app_data", JSON.stringify(todos));
}

// Renderiza a lista na tela aplicando filtro, busca e ordenação
function renderTodos() {
  todoListEl.innerHTML = "";

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "Completed") return todo.isCompleted;
      if (filter === "Incomplete") return !todo.isCompleted;
      return true;
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "Asc") return a.text.localeCompare(b.text);
      if (sort === "Desc") return b.text.localeCompare(a.text);
      return 0;
    });

  if (filteredTodos.length === 0) {
    todoListEl.innerHTML = '<p class="empty-message">Nenhuma tarefa encontrada.</p>';
    return;
  }

  filteredTodos.forEach((todo) => {
    const todoDiv = document.createElement("div");
    todoDiv.className = `todo ${todo.isCompleted ? "completed" : ""}`;

    todoDiv.innerHTML = `
      <div class="content">
        <p>${escapeHTML(todo.text)}</p>
        <p class="category">(${escapeHTML(todo.category)})</p>
      </div>
      <div class="actions">
        <button type="button" class="complete" data-id="${todo.id}">Completar</button>
        <button type="button" class="remove" data-id="${todo.id}">x</button>
      </div>
    `;

    todoListEl.appendChild(todoDiv);
  });
}

// Evita injeção de HTML nos textos digitados
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Adicionar tarefa
todoFormEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = todoTitleInput.value.trim();
  const category = todoCategorySelect.value;

  if (!text || !category) {
    alert("Por favor, preencha o título e selecione uma categoria.");
    return;
  }

  const newTodo = {
    id: Math.floor(Math.random() * 100000),
    text,
    category,
    isCompleted: false,
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();

  todoTitleInput.value = "";
  todoCategorySelect.value = "";
});

// Completar ou Excluir tarefa (delegação de eventos)
todoListEl.addEventListener("click", (e) => {
  const id = Number(e.target.getAttribute("data-id"));
  if (!id) return;

  if (e.target.classList.contains("complete")) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    );
    saveTodos();
    renderTodos();
  }

  if (e.target.classList.contains("remove")) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
  }
});

// Pesquisa em tempo real
searchInputEl.addEventListener("input", (e) => {
  search = e.target.value;
  renderTodos();
});

// Filtro por status
filterSelectEl.addEventListener("change", (e) => {
  filter = e.target.value;
  renderTodos();
});

// Ordenação alfabética
sortAscBtn.addEventListener("click", () => {
  sort = "Asc";
  renderTodos();
});

sortDescBtn.addEventListener("click", () => {
  sort = "Desc";
  renderTodos();
});

// Inicializa a lista ao carregar a página
renderTodos();