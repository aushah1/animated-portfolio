import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-brand-black/80 backdrop-blur-sm px-4 py-4 sm:px-8 sm:py-5 md:px-12 md:py-6 lg:px-20">
      <nav className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        <div className="text-base sm:text-lg font-bold">Aushah Gowhar</div>
        <button
          type="button"
          className="sm:hidden rounded p-2 text-white hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}>
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round">
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <div
          id="primary-navigation"
          className={`${isMenuOpen ? "block" : "hidden"} w-full pt-4 sm:block sm:w-auto sm:pt-0`}>
          <div className="flex flex-col gap-3 text-sm font-medium opacity-80 sm:flex-row sm:gap-8">
            <a
              className="hover:text-brand-orange transition-colors"
              href="#"
              onClick={() => setIsMenuOpen(false)}>
              Home
            </a>
            <a
              className="hover:text-brand-orange transition-colors"
              href="#about"
              onClick={() => setIsMenuOpen(false)}>
              About
            </a>
            <a
              className="hover:text-brand-orange transition-colors"
              href="#projects"
              onClick={() => setIsMenuOpen(false)}>
              Projects
            </a>
            <a
              className="hover:text-brand-orange transition-colors"
              href="#contact"
              onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
