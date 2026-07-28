import Navbar from "@/components/Navbar";
import Toolbox from "@/components/Toolbox";
import Breadboard from "@/components/Breadboard";

export default function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="min-h-screen bg-slate-100 p-8">

        {/* Main Layout */}
        <div className="flex gap-8">

          {/* Left Sidebar */}
          <Toolbox />

          {/* Breadboard Workspace */}
          <Breadboard />

        </div>

      </main>
    </>
  );
}