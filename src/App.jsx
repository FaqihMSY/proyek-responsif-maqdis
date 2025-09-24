import React from "react";
import Header from "./components/Header";
import MainSection from "./components/MainSection";
import Footer from "./components/Footer";
import profileImage from "./assets/faqih_img.png";
import logo from "./assets/react.svg";
import githubIcon from "./assets/icon-github.svg";
import linkedinIcon from "./assets/icon-linkedin.svg";

const navLinks = [
  { label: "Home", url: "#home" },
  { label: "About", url: "#about" },
  { label: "Contact", url: "#contact" },
];

const socialLinks = [
  { name: "GitHub", url: "https://github.com/FaqihMSY", icon: githubIcon },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/faqihmuhammadsyuhada",
    icon: linkedinIcon,
  },
];
const buttonLinks = {
  portfolio: "https://github.com/FaqihMSY",
  contact: "https://linkedin.com/in/faqihmuhammadsyuhada",
};
const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header logoSrc={logo} navLinks={navLinks} />
      <MainSection
        id="home"
        imageSrc={profileImage}
        title={
          <>
            Selamat Datang di{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Portfolio Saya
            </span>
          </>
        }
        subtitle="Saya adalah seorang mahasiswa sekaligus developer yang masih mengeksplor dunia pemrograman."
        description="Mari berkolaborasi untuk mewujudkan ide-ide kreatif Anda menjadi realitas digital yang memukau."
        links={buttonLinks} 
      />
      <Footer socialLinks={socialLinks} />
    </div>
  );
};

export default App;
