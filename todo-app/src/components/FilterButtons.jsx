export default function FilterButtons({
  filter,
  setFilter,
}) {
  return (
    <div className="flex gap-3 mb-5">

      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded ${
          filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Semua
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-4 py-2 rounded ${
          filter === "active"
            ? "bg-green-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Aktif
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded ${
          filter === "completed"
            ? "bg-purple-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Selesai
      </button>

    </div>
  );
}