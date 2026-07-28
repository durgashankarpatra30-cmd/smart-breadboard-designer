import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400">
          ⚡ Smart Breadboard Designer
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link href="/" className="hover:text-cyan-400 transition">
            Designer
          </Link>

          <Link href="/" className="hover:text-cyan-400 transition">
            Learn
          </Link>

          <Link href="/" className="hover:text-cyan-400 transition">
            Materials
          </Link>
        </div>
      </div>
    </nav>
  );
}