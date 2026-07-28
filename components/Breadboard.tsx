export default function Breadboard() {
  const rows = 8;
  const cols = 12;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
      <h2 className="text-xl font-bold mb-6">
        Breadboard
      </h2>

      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        {Array.from({ length: rows * cols }).map((_, index) => (
          <div
            key={index}
            className="aspect-square rounded-md border border-slate-300 bg-slate-100 hover:bg-cyan-200 transition cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
}