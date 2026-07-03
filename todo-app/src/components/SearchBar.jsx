export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      placeholder="Cari todo..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="border w-full rounded-lg p-3 mb-4"
    />
  );
}