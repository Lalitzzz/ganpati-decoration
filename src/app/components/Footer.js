"use client";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { FaMapMarkerAlt, FaPhone, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const footerText = {
  en: {
    brandName: "Ganpati Light & Floor Sound",
    description: "Professional light decoration, DJ floor, sound system, generators and spiritual event services for all occasions. Transforming events with brilliance and clarity.",
    phone: "94139 28862",
    
    // Quick Links section
    quickLinks: "Quick Links",
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    
    // Contact Info section
    contactInfo: "Contact Info",
    address1: "Nokha Jodha, Jayal, Nagaur",
    address2: "Rajasthan, India",
    pincode: "Pincode: 341023",
    
    // Follow Us section
    followUs: "Follow Us",
    socialDescription: "Stay connected for updates, offers, and event highlights",
    
    // Copyright
    copyright: "© Ganpati Light & Floor Sound. All Rights Reserved.",
    tagline: "Crafting unforgettable experiences with light and sound"
  },
  hi: {
    brandName: "गणपति लाइट एंड फ्लोर साउंड",
    description: "सभी अवसरों के लिए पेशेवर लाइट डेकोरेशन, डीजे फ्लोर, साउंड सिस्टम, जनरेटर और आध्यात्मिक कार्यक्रम सेवाएं। चमक और स्पष्टता के साथ कार्यक्रमों को बदलना।",
    phone: "94139 28862",
    
    // Quick Links section
    quickLinks: "त्वरित लिंक",
    home: "होम",
    about: "हमारे बारे में",
    services: "सेवाएं",
    contact: "संपर्क करें",
    
    // Contact Info section
    contactInfo: "संपर्क जानकारी",
    address1: "नोखा जोधा, जयल, नागौर",
    address2: "राजस्थान, भारत",
    pincode: "पिनकोड: 341023",
    
    // Follow Us section
    followUs: "हमें फॉलो करें",
    socialDescription: "अपडेट, ऑफर और इवेंट हाइलाइट्स के लिए जुड़े रहें",
    
    // Copyright
    copyright: "© गणपति लाइट एंड फ्लोर साउंड। सर्वाधिकार सुरक्षित।",
    tagline: "लाइट और साउंड के साथ अविस्मरणीय अनुभव बनाना"
  }
};

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Info */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
            {footerText[language].brandName}
          </h2>
          <p className="text-sm leading-relaxed">
            {footerText[language].description}
          </p>
          <div className="flex items-center gap-2 pt-2">
            <FaPhone className="text-yellow-400 text-sm" />
            <a 
              href="tel:9413928862" 
              className="text-white font-medium hover:text-yellow-400 transition-colors"
            >
              {footerText[language].phone}
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            {footerText[language].quickLinks}
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link 
                href="/" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                {footerText[language].home}
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                {footerText[language].about}
              </Link>
            </li>
            <li>
              <Link 
                href="/services" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                {footerText[language].services}
              </Link>
            </li>
            <li>
              <Link 
                href="/contact" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                {footerText[language].contact}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            {footerText[language].contactInfo}
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />
              <address className="not-italic leading-relaxed">
                {footerText[language].address1}<br />
                {footerText[language].address2}<br />
                {footerText[language].pincode}
              </address>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone className="text-yellow-400" />
              <a 
                href="tel:9413928862" 
                className="hover:text-yellow-400 transition-colors font-medium"
              >
                {footerText[language].phone}
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            {footerText[language].followUs}
          </h3>
          <p className="text-sm mb-6 text-gray-400">
            {footerText[language].socialDescription}
          </p>
          <div className="flex gap-4">
            <a 
              href="#" 
              className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 transform hover:-translate-y-1"
              aria-label="Facebook"
            >
              <FaFacebook className="text-lg" />
            </a>
            <a 
              href="#" 
              className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 transform hover:-translate-y-1"
              aria-label="Instagram"
            >
              <FaInstagram className="text-lg" />
            </a>
            <a 
              href="#" 
              className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 transform hover:-translate-y-1"
              aria-label="Twitter"
            >
              <FaTwitter className="text-lg" />
            </a>
            <a 
              href="#" 
              className="bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-full transition-all duration-300 transform hover:-translate-y-1"
              aria-label="YouTube"
            >
              <FaYoutube className="text-lg" />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            © {new Date().getFullYear()} {footerText[language].copyright}
          </p>
          <p className="text-gray-500 text-xs md:text-sm">
            {footerText[language].tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;