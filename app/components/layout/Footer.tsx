
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG, PUBLIC_NAV_ITEMS } from "@/app/config/hotel";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-hotel-blue text-white">

      {/* Partie principale */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">

        {/* Identité de l'hôtel */}
        <div className="space-y-5">
          <Link href="/" className="inline-block">
            <Image
              src="/images/branding/logo-global-hotel.jpg"
              alt="Logo Global Hôtel Étena"
              width={150}
              height={100}
              className="h-20 w-auto object-contain"
            />
          </Link>

          <div className="h-px w-16 bg-hotel-silver" />

          <p className="max-w-xs text-sm leading-7 text-white/85">
            {HOTEL_CONFIG.tagline}
          </p>

          <p className="text-xs leading-6 text-white/60">
            {HOTEL_CONFIG.disclaimer}
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Navigation
          </h3>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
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

        {/* Coordonnées */}
        <div className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Nous trouver
          </h3>

          <div className="space-y-4 text-sm leading-7 text-white/85">
            <p>{HOTEL_CONFIG.locationLabel}</p>

            <div>
              <p className="mb-1 text-xs uppercase tracking-wider text-hotel-silver">
                Téléphone
              </p>

              <a
                href={HOTEL_CONFIG.phoneHref}
                className="transition-colors hover:text-hotel-silver"
              >
                {HOTEL_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Réservation */}
        <div className="space-y-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-hotel-silver">
            Votre séjour
          </h3>

          <p className="text-sm leading-7 text-white/80">
            Découvrez notre établissement et contactez-nous pour préparer votre séjour.
          </p>

          <Link
            href="/reservation"
            className="inline-flex items-center justify-center rounded-lg border border-hotel-silver bg-hotel-silver px-6 py-3 text-sm font-semibold text-hotel-blue transition-all duration-300 hover:bg-white hover:border-white"
          >
            Faire une réservation
          </Link>
        </div>
      </div>

      {/* Bas du Footer */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:text-left">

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
