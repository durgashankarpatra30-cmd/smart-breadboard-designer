import { Battery, Lightbulb, Cable, Square } from "lucide-react";

export default function Toolbox() {
  return (
    <div className="w-64 bg-white rounded-xl shadow-lg p-5">
      <h2 className="text-xl font-bold mb-5">
        Toolbox
      </h2>

      <div className="space-y-4">

        <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-slate-100 cursor-pointer">
          <Battery className="text-green-600" />
          <span>Battery</span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-slate-100 cursor-pointer">
          <Square className="text-orange-500" />
          <span>Resistor</span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-slate-100 cursor-pointer">
          <Lightbulb className="text-yellow-500" />
          <span>LED</span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-slate-100 cursor-pointer">
          <Cable className="text-blue-500" />
          <span>Wire</span>
        </div>

      </div>
    </div>
  );
}