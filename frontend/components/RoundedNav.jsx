import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function RoundedNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Our Services", href: "/services" },
    
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{
        y: 0,
        backgroundColor: isScrolled
          ? "rgba(0, 0, 0, 0.8)"
          : "rgba(0, 0, 0, 0.3)",
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] sm:w-[100%] max-w-5xl rounded-full"
    >
      <div className="mx-auto px-4 sm:px-6 py-3 rounded-full backdrop-blur-sm border-2 border-gray-700/50 ">
        <div className="flex items-center justify-between">
         
          <Link to="/" className="text-white font-bold text-lg">
            <img
              src="/svglogoplane.png"
                alt="Logo"
                className="h-20  w-20 rounded-full "
                />
          </Link>

       
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                 onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}

                key={link.label}
                to={link.href}
                className="text-white font-medium hover:text-[#fa6e43] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link 
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}

            to ="/contact" className="px-4 py-2 cursor-pointer bg-[#fa6e43] text-white rounded-full hover:bg-[#e55d34] transition-colors">
                Contact Us
              </Link>
          </div>

        
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white text-2xl"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

     
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-[100%] left-0 w-full rounded-b-2xl bg-black bg-opacity-90 backdrop-blur-md p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  to={link.href}
                  key={link.label}
                  
                  onClick={() => setMenuOpen(false)}
                  className="text-white font-medium hover:text-[#fa6e43] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link to ="/contact" className="px-4 py-2 cursor-pointer bg-[#fa6e43] text-white rounded-full hover:bg-[#e55d34] transition-colors">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
