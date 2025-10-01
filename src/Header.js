import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import heritageLogo from "./assets/img/logo-heritage.png";
import { Menu, X } from "lucide-react"; // Icônes burger & croix

export default function Header({ onShowHeritage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full flex items-center justify-between pr-4 md:pr-8 py-2 bg-white fixed top-0 left-0 z-50 shadow-sm">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={heritageLogo}
          alt="Logo Heritage"
          className="h-8 md:h-10"
        />
      </div>

      {/* Burger Button (mobile uniquement) */}
      <button
        className="md:hidden text-black focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Navigation */}
      <nav
        className={`${
          menuOpen ? "flex" : "hidden"
        } md:flex flex-col md:flex-row items-start md:items-center justify-end gap-2 md:gap-6 font-bold text-base md:text-lg font-sans text-black transition-all duration-300 ease-in-out absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none`}
      >
        <button
          onClick={() => {
            onShowHeritage();
            setMenuOpen(false);
          }}
          className="hover:bg-[#F15A28] rounded px-3 md:px-4 py-2 transition w-full md:w-auto text-left md:text-center"
        >
          POURQUOI HERITAGE ?
        </button>

        <ScrollLink
          to="outils"
          smooth={true}
          duration={500}
          offset={-100}
          onClick={() => setMenuOpen(false)}
          className="hover:bg-[#F15A28] rounded px-3 md:px-4 py-2 transition w-full md:w-auto text-left md:text-center cursor-pointer"
        >
          SOLUTIONS
        </ScrollLink>

        <ScrollLink
          to="ecosysteme"
          smooth={true}
          duration={500}
          offset={-100}
          onClick={() => setMenuOpen(false)}
          className="hover:bg-[#F15A28] rounded px-3 md:px-4 py-2 transition w-full md:w-auto text-left md:text-center cursor-pointer"
        >
          ECOSYSTEME
        </ScrollLink>

         <ScrollLink
          to="join"
          smooth={true}
          duration={500}
          offset={-100}
          onClick={() => setMenuOpen(false)}
          className="hover:bg-[#F15A28] rounded px-3 md:px-4 py-2 transition w-full md:w-auto text-left md:text-center cursor-pointer"
        >
          REJOINDRE LE MOUVEMENT
        </ScrollLink>

        <ScrollLink
          to=""
          smooth={true}
          duration={500}
          offset={-100}
          onClick={() => setMenuOpen(false)}
          className="hover:bg-[#F15A28] rounded px-3 md:px-4 py-2 transition w-full md:w-auto text-left md:text-center cursor-pointer"
        >
          RESSOURCES
        </ScrollLink>
      </nav>
    </header>
  );
}
