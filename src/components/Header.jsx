import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-brand-black/80 backdrop-blur-sm px-6 py-6 md:px-12 lg:px-20">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-lg font-bold">Aushah Gowhar</div>
        <div className="flex gap-4 md:gap-8 text-sm font-medium opacity-80">
          <a className="hover:text-brand-orange transition-colors" href="#">
            Home
          </a>
          <a
            className="hover:text-brand-orange transition-colors"
            href="#about">
            About
          </a>
          <a className="hover:text-brand-orange transition-colors" href="#work">
            Projects
          </a>
          <a
            className="hover:text-brand-orange transition-colors"
            href="#contact">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
