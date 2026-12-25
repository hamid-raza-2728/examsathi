
import { useState } from "react";
import {
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mockOpen, setMockOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();

  const closeMenu = () => {
    setIsOpen(false);
    setMockOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Class 10", path: "/class10" },
    { name: "Class 12", path: "/class12" },
    { name: "Guide 📚", path: "/guide" },
    { name: "Study resources", path: "/#study-paths" },
    { name: "Bihar Board Info", path: "/bihar-board-info" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white px-4 md:px-8 py-4 shadow-md relative z-50">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={closeMenu}
        >
          <div className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <GraduationCap size={28} color="white" />
          </div>

          <h1 className="text-xl font-bold">
            <span className="text-[#172554]">Exam</span>
            <span className="text-[#2563EB]">Saathi</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-4 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="whitespace-nowrap text-gray-700 hover:text-blue-600 font-medium transition"
            >
              {link.name}
            </Link>
          ))}

          {/* Mock Test Dropdown */}
          <div className="relative">
            <button
              onClick={() => setMockOpen(!mockOpen)}
              className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium transition"
              aria-expanded={mockOpen}
            >
              Mock Tests
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  mockOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mockOpen && (
              <div className="absolute top-full right-0 mt-3 w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-50">
                <Link
                  to="/class10/bihar/mock-test"
                  onClick={() => setMockOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  Class 10 Mock Test
                </Link>

                <Link
                  to="/class12/bihar/mock-test"
                  onClick={() => setMockOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  Class 12 Mock Test
                </Link>
              </div>
            )}
          </div>

          {/* Auth (Desktop) */}
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="whitespace-nowrap rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                Dashboard
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-2 font-medium text-gray-700 transition hover:text-blue-600"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="font-medium text-gray-700 transition hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-slate-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden flex flex-col gap-4 mt-5 pt-4 border-t border-gray-200">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Mock Test Dropdown */}
          <div>
            <button
              onClick={() => setMockOpen(!mockOpen)}
              className="flex items-center justify-between w-full text-gray-700 hover:text-blue-600 font-medium"
              aria-expanded={mockOpen}
            >
              Mock Tests
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  mockOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mockOpen && (
              <div className="pl-4 mt-3 flex flex-col gap-3">
                <Link
                  to="/class10/bihar/mock-test"
                  onClick={closeMenu}
                  className="text-sm text-gray-600 hover:text-blue-600"
                >
                  Class 10 Mock Test
                </Link>

                <Link
                  to="/class12/bihar/mock-test"
                  onClick={closeMenu}
                  className="text-sm text-gray-600 hover:text-blue-600"
                >
                  Class 12 Mock Test
                </Link>
              </div>
            )}
          </div>

          {/* Auth (Mobile) */}
          {isLoggedIn ? (
            <div className="flex flex-col gap-3 border-t border-gray-200 pt-4">
              <Link
                to="/dashboard"
                onClick={closeMenu}
                className="inline-flex w-fit items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                My Dashboard
              </Link>
              <Link
                to="/profile"
                onClick={closeMenu}
                className="flex items-center gap-2 font-medium text-gray-700"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                {user.name} — My Profile
              </Link>
              <button
                onClick={() => {
                  closeMenu();
                  logout();
                }}
                className="flex w-fit items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
              <Link
                to="/login"
                onClick={closeMenu}
                className="font-medium text-gray-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
