
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden">
      {/* Image d'arrière-plan */}
      <Image
        src="/images/hotel/hotel.jpg"
        alt="Global Hôtel Étena à N'Djamena"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Voile sombre pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-hotel-blue/65" />

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-hotel-silver">
            Bienvenue au Global Hôtel Étena
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
            Le prestige d’un séjour inoubliable
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
            Découvrez un cadre accueillant à N’Djamena, où confort et
            hospitalité vous accompagnent tout au long de votre séjour.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/chambres"
              className="rounded-lg bg-hotel-silver px-7 py-3.5 font-semibold text-hotel-blue transition hover:bg-white"
            >
              Découvrir nos chambres
            </Link>

            <Link
              href="/reservation"
              className="rounded-lg border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-hotel-blue"
            >
              Réserver maintenant
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
