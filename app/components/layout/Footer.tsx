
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

const facebookUrl =
  "https://www.facebook.com/profile.php?id=61586310646591";

  const instagramUrl =
  "https://www.instagram.com/global_hotel_etena?cnvx=ZGV0M2todWVjZjU5";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Global+Hotel+Etena+N%27Djamena+Tchad";

const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

const whatsappUrl = `https://wa.me/${whatsappNumber}`;

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-auto bg-hotel-blue text-white">
      {/* PARTIE PRINCIPALE */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-7 px-5 py-8 sm:grid-cols-2 sm:gap-8 sm:px-6 sm:py-9 lg:grid-cols-4 lg:gap-6">

        {/* IDENTITÉ DE L'HÔTEL */}
        <div className="space-y-3">
          <Link href="/" className="inline-block">
            <Image
              src="/images/branding/logo-global-hotel.webp"
              alt="Logo Global Hôtel Étena"
              width={150}
              height={100}
              className="h-16 w-auto object-contain"
            />
          </Link>

          <div className="h-px w-16 bg-hotel-silver" />

          <p className="max-w-xs text-sm leading-6 text-white/85">
            {HOTEL_CONFIG.tagline}
          </p>

          {/* INFORMATIONS SUR LES TARIFS */}
          <p className="text-xs leading-5 text-white/70">
            Découvrez nos chambres et nos prestations. Contactez notre équipe
            pour connaître nos tarifs actualisés, vérifier les disponibilités
            et préparer votre séjour en toute sérénité.
          </p>

          {/* RÉSEAUX SOCIAUX */}
          <div className="flex items-center gap-3 pt-2">
            <Link
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Global Hôtel Étena"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-hotel-silver hover:bg-hotel-silver hover:text-hotel-blue"
            >
              <FaFacebookF className="h-4 w-4" />
            </Link>

            <Link
  href={instagramUrl}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram Global Hôtel Étena"
  title="Suivez Global Hôtel Étena sur Instagram"
  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-hotel-silver hover:bg-hotel-silver hover:text-hotel-blue"
>
  <FaInstagram className="h-4 w-4" />
</Link>

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Global Hôtel Étena"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-hotel-silver hover:bg-hotel-silver hover:text-hotel-blue"
            >
              <FaWhatsapp className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Navigation
          </h3>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/80 transition-colors duration-300 hover:text-hotel-silver"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COORDONNÉES */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Nous trouver
          </h3>

          <div className="space-y-4 text-sm leading-6 text-white/85">
            {/* ADRESSE */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-hotel-silver"
            >
              <FaMapMarkerAlt className="mt-1 h-5 w-5 shrink-0 text-hotel-silver" />
              <span>{HOTEL_CONFIG.locationLabel}</span>
            </a>

            {/* TÉLÉPHONE */}
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wider text-hotel-silver">
                Téléphone
              </p>

              <a
                href={HOTEL_CONFIG.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-hotel-silver"
              >
                <FaPhoneAlt className="h-4 w-4 shrink-0 text-hotel-silver" />
                <span>{HOTEL_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            {/* WHATSAPP */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors hover:text-hotel-silver"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0 text-hotel-silver" />
              <span>Nous contacter sur WhatsApp</span>
            </a>
          </div>
        </div>

        {/* RÉSERVATION */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Votre séjour
          </h3>

          <p className="text-sm leading-6 text-white/80">
            Découvrez notre établissement et contactez-nous pour préparer votre séjour.
          </p>

          <Link
            href="/reservation"
            className="inline-flex items-center justify-center rounded-lg border border-hotel-silver bg-hotel-silver px-4 py-2.5 text-xs font-semibold text-hotel-blue transition-all duration-300 hover:border-white hover:bg-white"
          >
            Faire une réservation
          </Link>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 pt-2 text-xs text-white/70 transition-colors hover:text-hotel-silver"
          >
            <FaMapMarkerAlt className="h-4 w-4" />
            Voir notre localisation
          </a>
        </div>
      </div>

      {/* BAS DU FOOTER */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-3 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-xs text-white/60">
            © {currentYear} {HOTEL_CONFIG.name}. Tous droits réservés.
          </p>

          <p className="text-xs tracking-wide text-white/60">
            Hospitalité • Confort • Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
