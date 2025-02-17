import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "Inicio", href: "#hero" },
    { label: "Servicios", href: "#features" },
    { label: "Testimonios", href: "#testimonials" },
    { label: "Contacto", href: "#contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-colors ${
        isScrolled ? "bg-blue-700 shadow-lg" : "bg-blue-600"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-2xl font-bold text-white">TravelNow</h1>
        {/* Menú para pantallas grandes */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.1 }}
                className="text-white"
              >
                <a href={item.href} className="hover:underline">
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        {/* Botón de menú para móviles */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            <i className="bi bi-list text-3xl"></i>
          </button>
        </div>
      </div>
      {/* Menú móvil */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-blue-600">
          <ul className="flex flex-col space-y-2 py-4">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <a
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white block hover:underline"
                >
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
