import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Award,
  Utensils,
  Globe,
  Mic,
  MessageSquare,
  Megaphone,
}
from "lucide-react";
import logo from "./logos.png";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Internships", path: "/internships" },
  { name: "Collaborations", path: "/collaborations" },
  {
    name: "Sponsorship",
    dropdown: [
      { name: "College Fest & Tech Event", path: "/sponsorship", icon: <Award className="h-4 w-4" /> },
      { name: "Food Stalls", path: "/foodstalls", icon: <Utensils className="h-4 w-4" /> },
      { name: "Artist & Production", path: "/artistproduction", icon: <Mic className="h-4 w-4" /> },
    ],
  },
  {
    name: "Marketing",
    dropdown: [
      { name: "Google Services", path: "/googleservices", icon: <Globe className="h-4 w-4" /> },
      { name: "Branding & Promotion", path: "/brandingpromotion", icon: <Megaphone className="h-4 w-4" /> },
    ],
  },
  { name: "Brands", path: "/brands" },
  { name: "Events", path: "/techevents" },
  { name: "Contact Us", path: "/contact", icon: <MessageSquare className="h-4 w-4" /> },
];

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${scrolled ? "bg-[#0f172a]/90 backdrop-blur-xl shadow-md" : "bg-transparent"}
    `}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="w-40 sm:w-48 md:w-52 lg:w-80 xl:w-100 object-contain transition-all" style={{

                marginLeft: "-140px",
                marginTop: "20px"


              }}
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center flex-1 space-x-2 lg:space-x-4 xl:space-x-6">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 250, damping: 15 }}
                >
                  {item.dropdown ? (
                    <>
                      <button
                        className={`flex items-center gap-1 px-3 py-2 font-medium text-sm lg:text-base transition-colors
                        ${hoveredItem === item.name || location.pathname === item.path
                            ? "text-cyan-400"
                            : "text-gray-300 hover:text-white"
                          }`}
                      >
                        {item.name}
                        <ChevronDown className="h-4 w-4" />
                      </button>

                      {/* Dropdown */}
                      <AnimatePresence>
                        {hoveredItem === item.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64
                            bg-gradient-to-br from-[#1e293b]/90 to-[#0f172a]/90 backdrop-blur-xl
                            rounded-xl shadow-xl border border-white/10 overflow-hidden"
                          >
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.path}
                                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-200 hover:text-cyan-400 hover:bg-white/10 transition"
                              >
                                {sub.icon}
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`relative px-3 py-2 font-medium text-sm lg:text-base transition
                      ${location.pathname === item.path
                          ? "text-cyan-400"
                          : "text-gray-300 hover:text-white"
                        }`}
                    >
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full transition-all group-hover:w-full"></span>
                      {item.icon && <span className="inline-block mr-1">{item.icon}</span>}
                      {item.name}
                    </Link>
                  )}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[80%] bg-gradient-to-b from-[#0f172a] to-[#1e293b] z-40 overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 pt-6 pb-4 border-b border-white/10">
              <img src={logo} alt="Logo" className="w-44 sm:w-52 object-contain" />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-white bg-white/10 p-2 rounded-lg hover:bg-white/20 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={26} />
              </motion.button>
            </div>

            {/* Menu Items */}
            <div className="pt-6 pb-12 px-6 space-y-4">
              {navItems.map((item) => (
                <div key={item.name} className="border-b border-white/10 pb-3">
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setExpandedMobileMenu(
                            expandedMobileMenu === item.name ? null : item.name
                          )
                        }
                        className="flex justify-between w-full text-left text-lg font-semibold text-white"
                      >
                        {item.name}
                        <motion.div
                          animate={{ rotate: expandedMobileMenu === item.name ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {expandedMobileMenu === item.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="pl-4 mt-2 space-y-2"
                          >
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition text-base"
                              >
                                {sub.icon}
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className="block text-lg text-gray-200 hover:text-pink-400 transition font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.icon && <span className="inline-block mr-2">{item.icon}</span>}
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
