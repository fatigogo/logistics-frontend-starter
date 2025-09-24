// src/components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home" },
    { path: "/dashboard", label: "Dashboard" },
    { path: "/tracking", label: "Tracking" },
  ];

  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-600">🚚 Logistics</h1>

      {/* Links */}
      <ul className="flex space-x-8 relative">
        {links.map((link) => (
          <li key={link.path} className="relative">
            <Link
              to={link.path}
              className={`${
                location.pathname === link.path
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-500"
              } font-medium transition`}
            >
              {link.label}
            </Link>

            {/* Animated underline for active link */}
            {location.pathname === link.path && (
              <motion.div
                layoutId="underline"
                className="absolute left-0 -bottom-1 h-0.5 w-full bg-blue-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
