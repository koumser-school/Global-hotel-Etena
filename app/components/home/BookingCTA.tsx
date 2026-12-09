
import Link from "next/link";

export function BookingCTA() {
  return (
    <section className="bg-hotel-blue px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-hotel-silver">
          Global Hôtel Étena
        </p>

        <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Préparez votre prochain séjour à N'Djamena
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/80">
          Profitez de notre hospitalité et découvrez un cadre accueillant
          pour vos séjours, vos repas et vos événements professionnels.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/reservation"
            className="rounded-lg bg-hotel-silver px-8 py-4 font-semibold text-hotel-blue transition hover:bg-white"
          >
            Demander une réservation
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-hotel-blue"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
