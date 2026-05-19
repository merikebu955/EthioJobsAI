import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Rocket, GraduationCap, ChevronRight, LogOut } from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Academy", path: "/academy" },
    { label: "Features", path: "/features" },
    { label: "About", path: "/about" },
  ];

  const isDashboard = location.pathname.startsWith("/dashboard");

  if (isDashboard) return null;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4",
        scrolled ? "bg-white/80 backdrop-blur-md shadow-lg py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-ethiopia-green rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Rocket size={24} />
          </div>
          <span className="text-xl font-bold font-display tracking-tight">
            EthioJobs <span className="text-ethiopia-green">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-ethiopia-green",
                location.pathname === link.path ? "text-ethiopia-green" : "text-gray-600"
              )}
            >
              {link.label}
            </Link>
          ))}
          
          <div className="h-6 w-px bg-gray-100 mx-2" />

          {user ? (
            <div className="flex items-center gap-3">
               <Link
                to="/dashboard"
                className="bg-gray-50 text-gray-900 border border-gray-100 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-100 transition-all shadow-sm flex items-center gap-2"
              >
                Dashboard
              </Link>
              <button 
                onClick={() => logout()}
                className="w-10 h-10 rounded-full bg-ethiopia-green/10 border border-ethiopia-green/20 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform group relative"
                title="Log Out"
              >
                <img src={`https://i.pravatar.cc/100?u=${user.id}`} alt="User" className="w-full h-full object-cover group-hover:opacity-20 transition-opacity" />
                <LogOut size={16} className="absolute inset-0 m-auto text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-xl hover:bg-ethiopia-green transition-all"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t md:hidden flex flex-col p-6 gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-lg font-medium text-gray-700"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
               <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="bg-red-500 text-white px-5 py-3 rounded-xl text-center font-bold"
              >
                Sign Out
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-ethiopia-green text-white px-5 py-3 rounded-xl text-center font-bold"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
