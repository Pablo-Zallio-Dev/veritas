"use client";
import React, { useState } from "react";
import iconActive from "@/public/icons/icon_arrowLink.svg";
import iconDisabled from "@/public/icons/icon_btnLink.svg";
import Image from "next/image";
import Link from "next/link";

const NavLinks: React.FC = ({}) => {
  const [activeSection, setActiveSection] = useState("inicio");

  const navLinks = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "carrer", label: "Carrer", href: "#carrer" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  return (
    <nav className=" flex gap-8 ">
      {navLinks.map((link) => {
        const isActive = activeSection === link.id;

        return (
          <Link
            className={`  flex px-2 ${isActive ? " text-Gold " : " text-PrimaryBlue "} transition-colors duration-300 `}
            key={link.id}
            href={link.href}
            onClick={() => setActiveSection(link.id)}
          >
            <div className="w-6 flex items-center justify-center">
              <div className="relative w-6 h-6 flex items-center justify-center">
                {/* Icono Dorado (Activo) */}
                <Image
                  src={iconActive}
                  alt=""
                  className={`
      absolute top-1/2 -translate-y-1/2 mr-3.5 transition-all duration-300
      ${isActive ? "opacity-100" : "opacity-0"}
    `}
                />

                {/* Icono Azul (Deshabilitado) */}
                <Image
                  src={iconDisabled}
                  alt=""
                  className={`
      absolute top-1/2 -translate-y-1/2  transition-all duration-300
      ${isActive ? "opacity-0" : "opacity-100"}
    `}
                />
              </div>
            </div>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavLinks;
