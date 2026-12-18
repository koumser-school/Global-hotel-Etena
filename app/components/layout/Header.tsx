
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG, PUBLIC_NAV_ITEMS } from "@/app/config/hotel";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="relative w-full border-b border-hotel-silver/30 bg-hotel-blue text-hotel-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

        {/* Logo officiel */}
        <Link
          href="/"
          aria-label="Accueil Global Hôtel Étena"
          onClick={closeMenu}
          className="shrink-0 transition-opacity hover:opacity-90"
        >
          <Image
            src="/images/branding/logo-global-hotel.jpg"
            alt="Logo officiel Global Hôtel Étena"
            width={110}
            height={90}
            priority
            className="h-14 w-auto object-contain sm:h-20"
          />
        </Link>

        {/* Navigation ordinateur */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex lg:items-center lg:gap-5"
        >
          {PUBLIC_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-hotel-white/90 transition-colors hover:text-hotel-silver"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Téléphone, réservation et menu mobile */}
        <div className="flex items-center gap-2 sm:gap-3">

          <a
            href={HOTEL_CONFIG.phoneHref}
            className="hidden rounded-lg border border-hotel-silver/50 px-3 py-2 text-xs font-medium text-hotel-white transition-colors hover:border-hotel-silver hover:text-hotel-silver sm:inline-block"
          >
            {HOTEL_CONFIG.phoneDisplay}
          </a>

          <Link
            href="/reservation"
            className="rounded-lg bg-hotel-silver px-3 py-2.5 text-sm font-semibold text-hotel-blue transition-colors hover:bg-white sm:px-4"
          >
            Réserver
          </Link>

          {/* Bouton hamburger : visible sur mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-hotel-white/30 transition-colors hover:bg-hotel-white/10 lg:hidden"
          >
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu déroulant mobile */}
      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        className={`absolute left-0 top-full z-50 w-full border-t border-hotel-white/10 bg-hotel-blue shadow-lg transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-5 py-3">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-hotel-white/10 py-3 text-sm font-medium text-hotel-white/90 transition-colors hover:pl-2 hover:text-hotel-silver"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
