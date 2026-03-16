import { useState } from "react";
import { Menu, Sun, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const baseLinkClass =
    "rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/80";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-light/90 backdrop-blur">
      <nav
        className="section-shell flex h-20 items-center justify-between"
        aria-label="Main navigation"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-dark">
            <Sun size={20} />
          </div>
          <div>
            <p className="font-heading text-xl font-bold">SuryaSaathi</p>
            <p className="text-xs text-slate-500">Solar Energy Company</p>
          </div>
        </NavLink>

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${baseLinkClass} ${
                  isActive
                    ? "bg-dark text-light"
                    : "text-dark hover:bg-primary/40 hover:text-dark"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="rounded-full border border-slate-300 p-2 text-dark lg:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="section-shell flex flex-col gap-2 border-t border-slate-200/80 py-4 lg:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${baseLinkClass} text-center ${
                  isActive
                    ? "bg-dark text-light"
                    : "bg-white text-dark hover:bg-primary/40"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;
