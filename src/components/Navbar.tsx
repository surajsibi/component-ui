"use client";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icons";
import { useState } from "react";

export default function Navbar() {
  const [lightMode, setLightMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/Docs", label: "Docs" },
    { href: "/components", label: "Components" },
    { href: "/about", label: "About us" },
    { href: "/blog", label: "Blog" },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-gray-900 sticky top-0 z-50 content-center  border-b h-18  w-full border-red-800 py-3">
        <div className="px-6 flex items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8 flex-1">
            <Link 
            key="logo"
              href="/" 
              className="text-white font-bold text-2xl hover:text-gray-300 transition-colors"
              onClick={closeMobileMenu}
            >
              Arvasit
            </Link>
            
            {/* nav  */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.href}
                  href={link.href} 
                  className="text-gray-300 hover:text-white font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            
            <button 
              className="hidden lg:flex items-center gap-2 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 font-medium px-4 py-2 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
              aria-label="Search documentation"
            >
              <svg 
                className="w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
              <span className="text-sm">Search documentation...</span>
            </button>

{/* github  */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center justify-center w-10 h-10 border border-gray-700 hover:border-gray-600 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
              aria-label="GitHub repository"
            >
              <Image 
                src="/github.svg" 
                alt="GitHub" 
                width={20} 
                height={20} 
                className="invert" 
              />
            </a>

{/* theme  */}
            <button 
              className="hidden sm:flex items-center justify-center w-10 h-10 border border-gray-700 hover:border-gray-600 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
              onClick={() => setLightMode(!lightMode)}
              aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
            >
              <Icon 
                name={lightMode ? "Sun" : "Moon"} 
                size={20} 
                color="#e5e7eb"
                className="transition-transform duration-200"
              />
            </button>

{/* mobile menu  */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 border border-gray-700 hover:border-gray-600 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <Icon 
                name={mobileMenuOpen ? "X" : "Menu"} 
                size={24} 
                color="#e5e7eb"
                className="transition-transform duration-200"
              />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
         
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          
          
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-gray-900 border-l border-gray-800 md:hidden transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
     
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <span className="text-white font-bold text-xl">Arvasit</span>

                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white font-medium rounded-lg transition-all duration-200"
                    aria-label="GitHub repository"
                  >
                    <Image 
                      src="/github.svg" 
                      alt="GitHub" 
                      width={20} 
                      height={20} 
                      className="invert" 
                    />
                  </a>

                  <button 
                    className="flex items-center justify-center w-6 h-6  hover:border-gray-600 rounded-lg transition-all duration-200"
                    onClick={() => setLightMode(!lightMode)}
                    aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
                  >
                    <Icon 
                      name={lightMode ? "Sun" : "Moon"} 
                      size={20} 
                      color="#e5e7eb"
                    />
                  </button>
                </div>
                
                <button
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center w-7 h-7 border border-gray-700 hover:border-gray-600 rounded-lg transition-all duration-200"
                  aria-label="Close menu"
                >
                  <Icon name="X" size={20} color="#e5e7eb" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="flex-1 overflow-y-auto p-6">
                <ul className="space-y-4">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block text-gray-300 hover:text-white font-medium text-lg py-2 transition-colors"
                        onClick={closeMobileMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
}
