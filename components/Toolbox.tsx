"use client";

import { Battery, Lightbulb, Cable, Square } from "lucide-react";

type ToolboxProps = {
  selectedComponent: string;
  setSelectedComponent: React.Dispatch<React.SetStateAction<string>>;
};

export default function Toolbox({
  selectedComponent,
  setSelectedComponent,
}: ToolboxProps) {
  const tools = [
    {
      name: "Battery",
      icon: Battery,
      color: "text-green-600",
    },
    {
      name: "Resistor",
      icon: Square,
      color: "text-orange-500",
    },
    {
      name: "LED",
      icon: Lightbulb,
      color: "text-yellow-500",
    },
    {
      name: "Wire",
      icon: Cable,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="w-64 bg-white rounded-xl shadow-lg p-5">
      <h2 className="text-xl font-bold mb-5">
        Toolbox
      </h2>

      <div className="space-y-4">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <div
              key={tool.name}
              onClick={() => setSelectedComponent(tool.name)}
              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                selectedComponent === tool.name
                  ? "bg-cyan-100 border-cyan-500"
                  : "hover:bg-slate-100"
              }`}
            >
              <Icon className={tool.color} />
              <span>{tool.name}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t pt-4">
        <p className="text-sm font-medium text-slate-600">
          Selected Component
        </p>

        <p className="mt-2 text-lg font-bold text-cyan-600">
          {selectedComponent || "None"}
        </p>
      </div>
    </div>
  );
}