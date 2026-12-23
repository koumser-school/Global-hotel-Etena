
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { HOTEL_CONFIG, PUBLIC_NAV_ITEMS } from "@/app/config/hotel";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="relative z-50 w-full shadow-md">

      {/* BARRE SUPÉRIEURE : CONTACT ET RÉSEAUX SOCIAUX */}
      <div className="bg-[#041C45] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">

          {/* LOCALISATION */}
          <a
            href={HOTEL_CONFIG.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 text-xs text-white/85 transition-colors hover:text-hotel-silver md:flex"
          >
            <FaMapMarkerAlt className="shrink-0 text-hotel-gold" />
            <span>{HOTEL_CONFIG.locationLabel}</span>
          </a>

          {/* TÉLÉPHONE ET RÉSEAUX SOCIAUX */}
          <div className="ml-auto flex items-center gap-3 sm:gap-4">

            <a
              href={HOTEL_CONFIG.phoneHref}
              className="flex items-center gap-2 text-xs text-white/90 transition-colors hover:text-hotel-gold"
              aria-label={`Appeler ${HOTEL_CONFIG.phoneDisplay}`}
            >
              <FaPhoneAlt className="text-hotel-gold" />
              <span>{HOTEL_CONFIG.phoneDisplay}</span>
            </a>

            <span className="h-4 w-px bg-white/20" />

            <div className="flex items-center gap-3">

              <a
                href={HOTEL_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Global Hôtel Étena"
                title="WhatsApp"
                className="text-white/85 transition-colors hover:text-hotel-gold"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>

              <a
                href={HOTEL_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Global Hôtel Étena"
                title="Facebook"
                className="text-white/85 transition-colors hover:text-hotel-gold"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>

              <a
                href={HOTEL_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Global Hôtel Étena"
                title="Instagram"
                className="text-white/85 transition-colors hover:text-hotel-gold"
              >
                <FaInstagram className="h-4 w-4" />
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* BARRE PRINCIPALE : LOGO ET NAVIGATION */}
      <div className="border-b border-hotel-silver/30 bg-hotel-blue text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

          {/* LOGO OFFICIEL */}
          <Link
            href="/"
            aria-label="Accueil Global Hôtel Étena"
            onClick={closeMenu}
            className="shrink-0 transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/branding/logo-global-hotel.webp"
              alt="Logo officiel Global Hôtel Étena"
              width={110}
              height={90}
              priority
              className="h-14 w-auto object-contain sm:h-20"
            />
          </Link>

          {/* NAVIGATION ORDINATEUR */}
          <nav
            aria-label="Navigation principale"
            className="hidden xl:flex xl:items-center xl:gap-4"
          >
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-xs font-medium text-white/90 transition-colors hover:text-hotel-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* RÉSERVATION ET MENU MOBILE */}
          <div className="flex items-center gap-2 sm:gap-3">

            <Link
              href="/reservation"
              className="rounded-lg bg-hotel-gold px-3 py-2.5 text-sm font-semibold text-hotel-blue transition-colors hover:bg-white sm:px-4"
            >
              Réserver
            </Link>

            {/* BOUTON HAMBURGER */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/30 transition-colors hover:bg-white/10 xl:hidden"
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
      </div>

      {/* MENU DÉROULANT MOBILE */}
      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        aria-hidden={!menuOpen}
        className={`absolute left-0 top-full z-50 w-full border-t border-white/10 bg-hotel-blue shadow-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-5 py-3">

          {PUBLIC_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="border-b border-white/10 py-3 text-sm font-medium text-white/90 transition-colors hover:pl-2 hover:text-hotel-gold"
            >
              {item.label}
            </Link>
          ))}

          {/* CONTACT ET LOCALISATION SUR MOBILE */}
          <div className="mt-4 space-y-4 pb-3">

            <a
              href={HOTEL_CONFIG.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-white/85"
            >
              <FaMapMarkerAlt className="mt-1 shrink-0 text-hotel-gold" />
              <span>{HOTEL_CONFIG.locationLabel}</span>
            </a>

            <a
              href={HOTEL_CONFIG.phoneHref}
              className="flex items-center gap-3 text-sm text-white/85"
            >
              <FaPhoneAlt className="text-hotel-gold" />
              <span>{HOTEL_CONFIG.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-5 pt-1">
              <a
                href={HOTEL_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-white transition-colors hover:text-hotel-gold"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>

              <a
                href={HOTEL_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white transition-colors hover:text-hotel-gold"
              >
                <FaFacebookF className="h-5 w-5" />
              </a>

              <a
                href={HOTEL_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white transition-colors hover:text-hotel-gold"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
