import { useEffect, useState } from "react";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import Stats from "./components/Stats";

function App() {
  // ==========================
  // State
  // ==========================
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  // ==========================
  // useEffect
  // ==========================

  // Mengubah judul browser
  useEffect(() => {
    document.title = `Todo (${
      todos.filter((todo) => !todo.completed).length
    })`;
  }, [todos]);

  // Menyimpan Todo ke Local Storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Menyimpan Dark Mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // ==========================
  // CRUD Todo
  // ==========================

  // Tambah Todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  // Hapus Todo
  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  };

  // Checklist Todo
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  // Edit Todo
  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: newText,
            }
          : todo
      )
    );
  };

  // ==========================
  // Search & Filter
  // ==========================

  const filteredTodos = todos.filter((todo) => {
    const cocok = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "active")
      return !todo.completed && cocok;

    if (filter === "completed")
      return todo.completed && cocok;

    return cocok;
  });

  // ==========================
  // Statistik
  // ==========================

  const total = todos.length;
  const completed = todos.filter(
    (todo) => todo.completed
  ).length;
  const active = total - completed;

  const progress =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <div className="max-w-4xl mx-auto p-8">

        {/* Dark Mode */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-5 py-2 rounded-xl shadow-lg"
          >
            {darkMode
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"}
          </button>
        </div>

        <Header />

        <TodoForm addTodo={addTodo} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterButtons
          filter={filter}
          setFilter={setFilter}
        />

        {/* Progress */}
        <div
          className={`rounded-xl shadow-lg p-5 my-6 ${
            darkMode
              ? "bg-slate-800"
              : "bg-white"
          }`}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg">
              📈 Progress Penyelesaian
            </h3>

            <span className="font-bold text-blue-500">
              {progress}%
            </span>
          </div>

          <div className="w-full bg-gray-300 rounded-full h-5 overflow-hidden">
            <div
              className={`h-5 rounded-full transition-all duration-700 ${
                progress < 40
                  ? "bg-red-500"
                  : progress < 70
                  ? "bg-yellow-400"
                  : "bg-green-500"
              }`}
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

        {/* Tombol */}
        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={() => {
              if (
                window.confirm(
                  "Hapus semua todo?"
                )
              ) {
                setTodos([]);
              }
            }}
            className="bg-red-600 hover:bg-red-700 transition duration-300 shadow-lg text-white px-5 py-3 rounded-xl"
          >
            🗑 Hapus Semua
          </button>

          <button
            onClick={() => {
              if (
                window.confirm(
                  "Hapus semua data yang tersimpan?"
                )
              ) {
                localStorage.removeItem("todos");
                setTodos([]);
              }
            }}
            className="bg-gray-700 hover:bg-gray-800 transition duration-300 shadow-lg text-white px-5 py-3 rounded-xl"
          >
            ♻ Reset Data
          </button>

        </div>

        <Stats
          total={total}
          completed={completed}
          active={active}
        />

        {/* Footer */}
        <footer
          className={`text-center mt-10 text-sm ${
            darkMode
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          Dibuat dengan sebaik mungkin untuk tugas 2 menggunakan React + Tailwind CSS
        </footer>

      </div>
    </div>
  );
}

export default App;