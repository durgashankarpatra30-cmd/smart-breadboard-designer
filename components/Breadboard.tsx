"use client";

type PlacedComponent = {
  id: number;
  type: string;
  row: number;
  col: number;
};

type BreadboardProps = {
  selectedComponent: string;
  placedComponents: PlacedComponent[];
  setPlacedComponents: React.Dispatch<
    React.SetStateAction<PlacedComponent[]>
  >;
};

export default function Breadboard({
  selectedComponent,
  placedComponents,
  setPlacedComponents,
}: BreadboardProps) {
  const rows = 8;
  const cols = 12;

  const handleCellClick = (index: number) => {
    // Don't place anything if no component is selected
    if (!selectedComponent) return;

    const row = Math.floor(index / cols);
    const col = index % cols;

    // Check if this cell already has a component
    const alreadyPlaced = placedComponents.find(
      (component) => component.row === row && component.col === col
    );

    if (alreadyPlaced) return;

    setPlacedComponents((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: selectedComponent,
        row,
        col,
      },
    ]);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">
          Breadboard
        </h2>

        <div className="px-4 py-2 rounded-lg bg-slate-100 border">
          <span className="text-sm text-slate-600">
            Selected:
          </span>{" "}
          <span className="font-semibold text-cyan-600">
            {selectedComponent || "None"}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        {Array.from({ length: rows * cols }).map((_, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;

          const placedComponent = placedComponents.find(
            (component) =>
              component.row === row &&
              component.col === col
          );

          return (
            <div
              key={index}
              onClick={() => handleCellClick(index)}
              className="aspect-square rounded-md border border-slate-300 bg-slate-100 hover:bg-cyan-200 transition cursor-pointer flex items-center justify-center text-xl"
            >
              {placedComponent?.type === "Battery" && "🔋"}
              {placedComponent?.type === "LED" && "💡"}
              {placedComponent?.type === "Wire" && "➖"}
              {placedComponent?.type === "Resistor" && "🟫"}
            </div>
          );
        })}
      </div>

      {/* Debug Section */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">
          Placed Components
        </h3>

        <pre className="bg-slate-100 p-4 rounded-lg text-sm overflow-auto">
          {JSON.stringify(placedComponents, null, 2)}
        </pre>
      </div>
    </div>
  );
}