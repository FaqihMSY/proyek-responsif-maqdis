import React from "react";

const MainSection = ({ id, imageSrc, title, subtitle, description, links  }) => {
  return (
    <main id={id} className="flex-1 px-4 py-8 md:px-8 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-1 md:order-1 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src={imageSrc}
                alt="Foto Profil Faqih"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="order-2 md:order-2 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-6 leading-relaxed">
              {subtitle}
            </p>
            <p className="text-base md:text-lg text-gray-500 mb-8">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href={links.portfolio}
                target="_blank"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-1 text-center"
              >
                Lihat Portfolio
              </a>
              <a
                href={links.contact}
                target="_blank"
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors duration-200 font-semibold text-center"
              >
                Hubungi Saya
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainSection;
