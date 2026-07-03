export default function Stats({
  total,
  completed,
  active,
}) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-6">

      <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
        <h2 className="text-xl font-bold">
          {total}
        </h2>
        <p>Total</p>
      </div>

      <div className="bg-green-500 text-white p-4 rounded-lg text-center">
        <h2 className="text-xl font-bold">
          {completed}
        </h2>
        <p>Selesai</p>
      </div>

      <div className="bg-red-500 text-white p-4 rounded-lg text-center">
        <h2 className="text-xl font-bold">
          {active}
        </h2>
        <p>Belum</p>
      </div>

    </div>
  );
}