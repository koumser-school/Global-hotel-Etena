
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG, PUBLIC_NAV_ITEMS } from "@/app/config/hotel";

export function Header() {
  return (
    <header className="w-full border-b border-hotel-silver/30 bg-hotel-blue text-hotel-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">

        {/* Logo officiel */}
        <Link
          href="/"
          aria-label="Accueil Global Hôtel Étena"
          className="shrink-0 transition-opacity hover:opacity-90"
        >
          <Image
            src="/images/branding/logo-global-hotel.jpg"
            alt="Logo officiel Global Hôtel Étena"
            width={110}
            height={90}
            priority
            className="h-16 w-auto object-contain sm:h-20"
          />
        </Link>

        {/* Navigation principale */}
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

        {/* Téléphone et réservation */}
        <div className="flex items-center gap-3">
          <a
            href={HOTEL_CONFIG.phoneHref}
            className="hidden rounded-lg border border-hotel-silver/50 px-3 py-2 text-xs font-medium text-hotel-white transition-colors hover:border-hotel-silver hover:text-hotel-silver sm:inline-block"
          >
            {HOTEL_CONFIG.phoneDisplay}
          </a>

          <Link
            href="/reservation"
            className="rounded-lg bg-hotel-silver px-4 py-2.5 text-sm font-semibold text-hotel-blue transition-colors hover:bg-white"
          >
            Réserver
          </Link>
        </div>
      </div>

      {/* Navigation mobile */}
      <nav
        aria-label="Navigation mobile"
        className="flex gap-4 overflow-x-auto border-t border-hotel-white/10 px-4 py-3 lg:hidden"
      >
        {PUBLIC_NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-medium text-hotel-white/90 transition-colors hover:text-hotel-silver"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
