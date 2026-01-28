import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '#home' },
    // { name: 'ABOUT', href: '#section' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-5">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="relative">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center transform rotate-45">
                <span className="text-white font-bold text-xl transform -rotate-45">A</span>
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-gray-900 leading-none">DARSH</h1>
                <div className="w-16 h-0.5 bg-yellow-500"></div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveSection(item.name.toLowerCase())}
                className={`relative px-5 py-2 text-sm font-semibold tracking-wider transition-all duration-300 group ${
                  activeSection === item.name.toLowerCase()
                    ? 'text-yellow-500'
                    : 'text-gray-700 hover:text-yellow-500'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 transform origin-left transition-transform duration-300 ${
                  activeSection === item.name.toLowerCase()
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="relative px-8 py-3 bg-black text-white font-semibold text-sm rounded-full overflow-hidden group"
            >
              <a href='#contact' className="relative z-10">LET'S TALK</a>
              <span className="absolute inset-0 bg-linear-to-r from-yellow-400 to-orange-500 transform scale-x-0 rounded-4xl group-hover:scale-x-105 transition-transform duration-300 origin-left"></span>
             
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-white overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}>
          <div className="flex flex-col space-y-2 pt-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.name.toLowerCase());
                  setIsMobileMenuOpen(false);
                }}
                className={`px-4 py-3 flex justify-center text-sm font-semibold tracking-wider rounded-lg transition-all duration-300 ${
                  activeSection === item.name.toLowerCase()
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-4 py-3 bg-black text-white text-sm font-semibold text-center rounded-lg hover:bg-gray-800 transition-colors mt-2"
            >
              LET'S TALK
            </a>
          </div>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className={`h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 transform origin-left transition-transform duration-500 ${
        isScrolled ? 'scale-x-100' : 'scale-x-0'
      }`}></div>
    </nav>
  );
}