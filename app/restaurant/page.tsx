
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Restaurant | Global Hôtel Étena",
  description:
    "Découvrez le restaurant de Global Hôtel Étena à N'Djamena : un cadre agréable pour profiter de repas et de boissons.",
};

const restaurantImages = [
  {
    src: "/images/restaurant/restaurant.jpg",
    alt: "Vue du restaurant de Global Hôtel Étena",
    title: "Notre cadre",
  },
  {
    src: "/images/restaurant/restaurant1.jpg",
    alt: "Espace de restauration",
    title: "Un espace accueillant",
  },
  {
    src: "/images/restaurant/restaurant2.jpg",
    alt: "Présentation de repas",
    title: "Nos repas",
  },
  {
    src: "/images/restaurant/restaurant3.jpg",
    alt: "Vue de la restauration",
    title: "Notre restauration",
  },
];

export default function RestaurantPage() {
  return (
    <main className="bg-white text-[#242833]">

      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden">
        <Image
          src="/images/restaurant/restaurant.jpg"
          alt="Restaurant de Global Hôtel Étena"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-[#06265C]/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 text-white">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Restaurant &amp; Gastronomie
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
            Découvrez notre espace de restauration et profitez d’un moment
            agréable autour de repas et de boissons.
          </p>

          <Link
            href="/reservation"
            className="mt-9 inline-flex rounded-md bg-[#C6A15B] px-8 py-4 font-semibold text-[#06265C] transition hover:bg-white"
          >
            Nous contacter
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Notre restaurant
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Un espace dédié aux plaisirs de la table
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Global Hôtel Étena vous accueille dans son espace de restauration.
            Que vous souhaitiez profiter d’un repas ou partager une boisson,
            découvrez un cadre pensé pour vos moments de détente.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Notre restaurant participe à l’expérience d’accueil et de confort
            proposée par l’établissement.
          </p>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="/images/restaurant/restaurant1.jpg"
            alt="Espace intérieur du restaurant"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* REPAS ET BOISSONS */}
      <section className="bg-[#F7F8FA] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Notre offre
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
              Repas et boissons
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Profitez de notre espace de restauration pour vos repas
              et vos moments de convivialité autour d’une boisson.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-72">
                <Image
                  src="/images/restaurant/restaurant2.jpg"
                  alt="Repas proposés au restaurant"
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#06265C]">
                  Nos repas
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  Un espace pour profiter de repas dans le cadre de votre séjour
                  ou lors de vos visites à l’hôtel.
                </p>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-72">
                <Image
                  src="/images/restaurant/restaurant3.jpg"
                  alt="Espace de restauration et boissons"
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#06265C]">
                  Nos boissons
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  Retrouvez un espace convivial pour accompagner vos moments
                  de détente autour d’une boisson.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* GALERIE */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Galerie photos
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Découvrez notre restaurant
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {restaurantImages.map((image) => (
            <div
              key={image.src}
              className="group overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-[#06265C]">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT - CTA FINAL */}
      <section className="bg-white px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#06265C] md:text-4xl">
            Envie de découvrir notre restaurant ?
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Contactez notre établissement pour obtenir davantage
            d’informations sur notre restaurant et ses prestations.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={`https://wa.me/${HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#06265C] px-8 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Contacter sur WhatsApp
            </a>

            <Link
              href="/reservation"
              className="rounded-md border border-[#06265C]/30 px-8 py-4 font-semibold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
            >
              Réserver un séjour
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
