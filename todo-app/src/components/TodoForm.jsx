import { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Sedang");

  const submit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addTodo(text, priority);

    setText("");
    setPriority("Sedang");
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white shadow-lg rounded-xl p-5 mb-6"
    >
      <div className="flex flex-col md:flex-row gap-3">

        <input
          type="text"
          placeholder="Masukkan todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-3"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border rounded-lg px-3 py-3"
        >
          <option>Tinggi</option>
          <option>Sedang</option>
          <option>Rendah</option>
        </select>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
        >
          Tambah
        </button>

      </div>
    </form>
  );
}