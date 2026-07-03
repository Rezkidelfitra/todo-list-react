export default function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo,
}) {

  const warna =
    todo.priority === "Tinggi"
      ? "bg-red-500"
      : todo.priority === "Sedang"
      ? "bg-yellow-500"
      : "bg-green-500";

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-4 hover:scale-[1.02] transition">

      <div className="flex justify-between">

        <div>

          <div className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            <h2
              className={
                todo.completed
                  ? "line-through text-gray-400"
                  : "font-semibold text-lg"
              }
            >
              {todo.text}
            </h2>

          </div>

          <p className="text-sm text-gray-500 mt-2">
            📅 {todo.date}
          </p>

          <span
            className={`${warna} text-white px-3 py-1 rounded-full text-sm inline-block mt-2`}
          >
            {todo.priority}
          </span>

        </div>

        <div className="space-x-2">

          <button
            onClick={() => {
              const baru = prompt(
                "Edit Todo",
                todo.text
              );

              if (baru) editTodo(todo.id, baru);
            }}
            className="bg-yellow-400 px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => {
              if (
                window.confirm(
                  "Yakin ingin menghapus?"
                )
              ) {
                deleteTodo(todo.id);
              }
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Hapus
          </button>

        </div>

      </div>

    </div>
  );
}