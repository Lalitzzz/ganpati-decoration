"use client";
import Link from "next/link";
import { FaMapMarkerAlt, FaPhone, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Info */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
            Ganpati Light & Floor Sound
          </h2>
          <p className="text-sm leading-relaxed">
            Professional light decoration, DJ floor, sound system,
            generators and spiritual event services for all occasions.
            Transforming events with brilliance and clarity.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <FaPhone className="text-yellow-400 text-sm" />
            <a 
              href="tel:9413928862" 
              className="text-white font-medium hover:text-yellow-400 transition-colors"
            >
              94139 28862
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link 
                href="/" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                About
              </Link>
            </li>
            <li>
              <Link 
                href="/services" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                Services
              </Link>
            </li>
            <li>
              <Link 
                href="/contact" 
                className="hover:text-yellow-400 transition-colors flex items-center gap-2 hover:translate-x-1 duration-300"
              >
                <span className="w-1 h-1 bg-yellow-400 rounded-full"></span>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            Contact Info
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />
              <address className="not-italic leading-relaxed">
                Nokha Jodha, Jayal, Nagaur<br />
                Rajasthan, India<br />
                Pincode: 341023
              </address>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone className="text-yellow-400" />
              <a 
                href="tel:9413928862" 
                className="hover:text-yellow-400 transition-colors font-medium"
              >
                94139 28862
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-yellow-400/30 inline-block">
            Follow Us
          </h3>
          <p className="text-sm mb-6 text-gray-400">
            Stay connected for updates, offers, and event highlights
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
            © {new Date().getFullYear()} Ganpati Light & Floor Sound. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-xs md:text-sm">
            Crafting unforgettable experiences with light and sound
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;