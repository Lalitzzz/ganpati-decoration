// "use client";
// import Link from "next/link";
// import { useState } from "react";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   return (
//     <nav className="bg-black text-white px-8 py-4 flex justify-between items-center relative">
//       {/* Logo/Brand */}
//       <h1 className="text-2xl font-bold text-yellow-400">
//         Ganpti Light & Floor Sound
//       </h1>

//       {/* Desktop Menu - hidden on mobile */}
//       <ul className="hidden md:flex gap-6">
//         <li><Link href="/">Home</Link></li>
//         <li><Link href="/about">About</Link></li>
//         <li><Link href="/services">Services</Link></li>
//         <li><Link href="/contact">Contact</Link></li>
//         <li><Link href="/programmes">Programmes</Link></li>
//       </ul>

//       {/* Mobile Hamburger Button */}
//       <button 
//         className="md:hidden text-white focus:outline-none"
//         onClick={toggleMenu}
//         aria-label="Toggle menu"
//       >
//         <div className="w-6 h-6 flex flex-col justify-center items-center">
//           <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
//           <span className={`block h-0.5 w-6 bg-white my-1 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
//           <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
//         </div>
//       </button>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="absolute top-full left-0 right-0 bg-black md:hidden z-50">
//           <ul className="flex flex-col items-center py-4 space-y-4">
//             <li><Link href="/" className="block py-2 text-lg hover:text-yellow-400" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
//             <li><Link href="/about" className="block py-2 text-lg hover:text-yellow-400" onClick={() => setIsMenuOpen(false)}>About</Link></li>
//             <li><Link href="/services" className="block py-2 text-lg hover:text-yellow-400" onClick={() => setIsMenuOpen(false)}>Services</Link></li>
//             <li><Link href="/contact" className="block py-2 text-lg hover:text-yellow-400" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
//             <li><Link href="/programmes" className="block py-2 text-lg hover:text-yellow-400" onClick={() => setIsMenuOpen(false)}>Programmes</Link></li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;






"use client";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const navText = {
  en: {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    programmes: "Programmes",
    toggle: "हिंदी",
  },
  hi: {
    home: "होम",
    about: "हमारे बारे में",
    services: "सेवाएं",
    contact: "संपर्क करें",
    programmes: "कार्यक्रम",
    toggle: "English",
  },
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo / Brand */}
      <h1 className="text-2xl font-bold text-yellow-400">
        Ganpti Light & Floor Sound
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="/">{navText[language].home}</Link>
        <Link href="/about">{navText[language].about}</Link>
        <Link href="/services">{navText[language].services}</Link>
        <Link href="/contact">{navText[language].contact}</Link>
        <Link href="/programmes">{navText[language].programmes}</Link>

        {/* Language Toggle Button */}
        <button
          onClick={toggleLanguage}
          className="ml-4 px-3 py-1 border border-yellow-400 text-yellow-400 rounded 
          hover:bg-yellow-400 hover:text-black transition"
        >
          {navText[language].toggle}
        </button>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <div className="w-6 h-6 flex flex-col justify-center items-center">
          <span
            className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white my-1 transition-opacity duration-300 ${
              isMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </div>
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black md:hidden z-50">
          <ul className="flex flex-col items-center py-4 space-y-4 text-lg">
            <li>
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                {navText[language].home}
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                {navText[language].about}
              </Link>
            </li>
            <li>
              <Link href="/services" onClick={() => setIsMenuOpen(false)}>
                {navText[language].services}
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                {navText[language].contact}
              </Link>
            </li>
            <li>
              <Link href="/programmes" onClick={() => setIsMenuOpen(false)}>
                {navText[language].programmes}
              </Link>
            </li>

            {/* Language Toggle - Mobile */}
            <li>
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="mt-2 px-4 py-1 border border-yellow-400 text-yellow-400 rounded 
                hover:bg-yellow-400 hover:text-black transition"
              >
                {navText[language].toggle}
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
