import React, { useState } from "react";

const Header = ({ logoSrc, navLinks }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md px-4 py-4 md:px-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" aria-label="Homepage">
          <img
            src={logoSrc}
            alt="Website Logo"
            className="w-8 h-8 md:w-10 md:h-10"
          />
        </a>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="md:hidden flex flex-col space-y-1 w-6 h-6 justify-center z-20"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-opacity duration-300 ease-in-out ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-700 transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></div>
        </button>
      </div>
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden mt-4 pb-4 border-t border-gray-200"
        >
          <div className="flex flex-col space-y-4 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                onClick={handleLinkClick}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-2 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
