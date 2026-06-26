import { useState } from "react";
import { Menu, X } from "lucide-react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Features", "Pricing", "Testimonials", "FAQ"];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-gray-200">
      <nav className="section flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[#114C5A] flex items-center justify-center text-white font-bold text-lg">
            AI
          </div>

          <div>
            <h1 className="font-bold text-xl font-mono text-[#172B36]">
              AIFlow
            </h1>

            <p className="text-xs text-gray-500">Data Automation</p>
          </div>
        </div>

        {/* Desktop Links */}

        <ul className="hidden lg:flex gap-10 font-medium text-gray-700">
          {navLinks.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#114C5A] transition duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}

        <div className="hidden lg:flex gap-4">
          <button className="px-5 py-2 rounded-lg border border-gray-300 hover:border-[#114C5A] hover:text-[#114C5A] transition">
            Login
          </button>

          <button className="px-5 py-2 rounded-lg bg-[#114C5A] text-white hover:scale-105 transition duration-300">
            Get Started
          </button>
        </div>

        {/* Mobile Button */}

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="flex flex-col p-6 gap-5">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700"
              >
                {item}
              </a>
            ))}

            <button className="border rounded-lg py-2">Login</button>

            <button className="bg-[#114C5A] text-white rounded-lg py-2">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
