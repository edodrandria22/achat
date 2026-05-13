"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu as MenuIcon, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "Accueil",
    href: "/",
  },
  {
    label: "Formations",
    href: "/formations",
  },
  {
    label: "Boutique",
    href: "/boutique",
  },
  {
    label: "À propos",
    href: "/a-propos",
  },
  {
    label: "Avis élèves",
    href: "/avis-eleves",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActiveMenu = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* HEADER */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-3xl md:text-4xl font-serif font-bold text-black">
              K
            </span>

            <div className="flex flex-col gap-0">
              <span className="text-xs font-bold tracking-wider text-[#C47B7B]">
                BEAUTY
              </span>
              <span className="text-xs font-light tracking-wider text-gray-500">
                ACADEMY
              </span>
            </div>
          </Link>

          {/* NAVIGATION - DESKTOP */}
          <nav className="hidden md:flex space-x-8 text-sm font-bold">
            {navItems.map((item) => {
              const active = isActiveMenu(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative transition ${
                    active
                      ? "text-[#C47B7B]"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item.label}

                  {active && (
                    <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#C47B7B] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-3 md:gap-5">
            <Search className="w-5 h-5 text-gray-700 cursor-pointer hover:text-gray-900" />

            <div className="relative cursor-pointer">
              <ShoppingBag className="w-5 h-5 text-gray-700 hover:text-gray-900" />
              <span className="absolute -top-2 -right-2 bg-[#C47B7B] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                2
              </span>
            </div>

            <Link
              href="/contact"
              className="hidden md:block bg-[#C47B7B] hover:bg-[#b06a6a] text-white px-5 py-2 rounded-full text-sm font-medium transition"
            >
              Réserver un appel
            </Link>

            {/* BOUTON MENU MOBILE */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-700"
              aria-label="Ouvrir ou fermer le menu"
            >
              {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* MENU MOBILE */}
        {isOpen && (
          <nav className="md:hidden bg-gray-50 border-t border-gray-200 px-4 py-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const active = isActiveMenu(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 px-3 rounded-md text-sm font-medium transition ${
                      active
                        ? "bg-[#C47B7B] text-white"
                        : "text-gray-700 hover:text-gray-900 hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-[#C47B7B] hover:bg-[#b06a6a] text-white px-5 py-2 rounded-full text-sm font-medium transition w-full mt-2 text-center"
              >
                Réserver un appel
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}