
import Link from "next/link";

export function BookingCTA() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
          Global Hôtel Étena
        </p>

        <h2 className="font-serif text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl lg:text-5xl">
          Préparez votre prochain séjour à N'Djamena
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
          Profitez de notre hospitalité et découvrez un cadre accueillant
          pour vos séjours, vos repas et vos événements professionnels.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <Link
            href="/reservation"
            className="rounded-lg bg-[#06265C] px-8 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
          >
            Demander une réservation
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border border-[#06265C]/30 px-8 py-4 font-semibold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
          >
            Nous contacter
          </Link>

        </div>
      </div>
    </section>
  );
}
