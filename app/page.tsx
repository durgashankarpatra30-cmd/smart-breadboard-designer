"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Toolbox from "@/components/Toolbox";
import Breadboard from "@/components/Breadboard";

export default function Home() {
  const [selectedComponent, setSelectedComponent] = useState("");
  const [placedComponents, setPlacedComponents] = useState<
  {
    id: number;
    type: string;
    row: number;
    col: number;
  }[]
>([]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="flex gap-8">
          <Toolbox
            selectedComponent={selectedComponent}
            setSelectedComponent={setSelectedComponent}
          />

          <Breadboard
            selectedComponent={selectedComponent}
            placedComponents={placedComponents}
            setPlacedComponents={setPlacedComponents}
          />
        </div>
      </main>
    </>
  );
}