import React from "react";

const Footer = ({ socialLinks }) => {
  return (
    <footer className="bg-gray-900 text-white px-4 py-8 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                aria-label={`Kunjungi profil ${link.name} saya`}
                className="group"
              >
                <img
                  src={link.icon}
                  alt={`${link.name} icon`}
                  className="w-6 h-6 filter brightness-0 invert hover:opacity-75 transition-opacity duration-200"
                />
              </a>
            ))}
          </div>
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2025 Portfolio Saya. Semua hak dilindungi.</p>
            <p className="mt-1">
              Dibuat dengan Kopi menggunakan React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
