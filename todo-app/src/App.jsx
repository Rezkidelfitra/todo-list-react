import { useEffect, useState } from "react";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import Stats from "./components/Stats";

function App() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Mengubah judul tab browser
  useEffect(() => {
    document.title = `Todo (${todos.filter(todo => !todo.completed).length})`;
  }, [todos]);

  // Tambah Todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  // Hapus Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Checklist
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Edit Todo
  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  // Filter + Search
  const filteredTodos = todos.filter(todo => {
    const cocok =
      todo.text.toLowerCase().includes(search.toLowerCase());

    if (filter === "active")
      return !todo.completed && cocok;

    if (filter === "completed")
      return todo.completed && cocok;

    return cocok;
  });

  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const active = total - completed;

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-2xl mx-auto">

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

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />
        <div className="text-right mt-6">

<button
onClick={()=>{
if(window.confirm("Hapus semua todo?")){
setTodos([]);
}
}}
className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
>

🗑 Hapus Semua

</button>

</div>
        <Stats
          total={total}
          completed={completed}
          active={active}
        />

      </div>

    </div>
  );
}

export default App;