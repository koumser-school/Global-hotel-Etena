
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "À propos | Global Hôtel Étena",
  description:
    "Découvrez Global Hôtel Étena, établissement hôtelier 3 étoiles fondé en 2025 à N'Djamena, au Tchad.",
};

const values = [
  {
    number: "01",
    title: "L'hospitalité",
    description:
      "Accueillir chaque client avec attention, disponibilité et considération.",
  },
  {
    number: "02",
    title: "Le confort",
    description:
      "Proposer un environnement agréable pour les séjours professionnels et personnels.",
  },
  {
    number: "03",
    title: "La qualité",
    description:
      "Veiller à la qualité de l'accueil et des prestations proposées.",
  },
];

const services = [
  {
    title: "Hébergement",
    description: "Des espaces dédiés au repos et au confort de nos clients.",
    image: "/images/chambre/chambre1.webp",
    alt: "Chambre de Global Hôtel Étena",
    link: "/chambres",
  },
  {
    title: "Restauration",
    description: "Un espace de restauration pour vos moments de détente.",
    image: "/images/restaurant/restaurant2.webp",
    alt: "Restaurant de Global Hôtel Étena",
    link: "/restaurant",
  },
  {
    title: "Conférences et événements",
    description: "Des espaces destinés aux réunions et événements.",
    image: "/images/conferences/salle-conference2.webp",
    alt: "Salle de conférence de Global Hôtel Étena",
    link: "/conferences",
  },
];

export default function AboutPage() {
  const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

  return (
    <main className="bg-white text-[#242833]">
                                                  
{/* HERO */}
<section className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-[#06265C] lg:min-h-[680px]">

  <Image
    src="/images/hotel/hotel3.webp"
    alt="Vue de Global Hôtel Étena à N'Djamena"
    fill
    priority
    sizes="100vw"
    className="object-cover object-center"
  />

  {/* Superposition pour améliorer la lisibilité */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#041936]/95 via-[#06265C]/75 to-[#06265C]/25" />
  <div className="absolute inset-0 bg-gradient-to-t from-[#041936]/45 via-transparent to-transparent" />

  <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-10 lg:py-36">

    <div className="max-w-3xl">

      <div className="mb-7 flex items-center gap-3">
        <span className="h-px w-10 bg-[#D5B878]" />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D5B878] sm:text-sm">
          Bienvenue chez Global Hôtel Étena
        </p>
      </div>

      <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-7xl">
        L'hospitalité au cœur
        <span className="mt-2 block text-[#D5B878]">
          de votre séjour.
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
        À N'Djamena, Global Hôtel Étena vous accueille dans un
        établissement réunissant hébergement, restauration et
        espaces de rencontre, pour vos séjours personnels
        et professionnels.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">

        <Link
          href="/reservation"
          className="inline-flex min-h-14 items-center justify-center rounded-sm bg-[#C6A15B] px-8 py-4 text-sm font-bold text-[#06265C] transition duration-300 hover:bg-white"
        >
          Préparer mon séjour
          <span className="ml-3" aria-hidden="true">→</span>
        </Link>

        <Link
          href="/contact"
          className="inline-flex min-h-14 items-center justify-center rounded-sm border border-white/60 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#06265C]"
        >
          Découvrir notre établissement
        </Link>

      </div>
    </div>
  </div>
</section>


      {/* PRESENTATION */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10">
        <div className="relative min-h-[420px] overflow-hidden rounded-sm">
          <Image
            src="/images/hotel/hotel.webp"
            alt="Établissement Global Hôtel Étena"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
            Qui sommes-nous ?
          </p>

                             <div
  className="mt-5 flex items-center gap-2"
  aria-label="Hôtel 3 étoiles"
>
  {[1, 2, 3].map((star) => (
    <span
      key={star}
      className="text-2xl text-[#C6A15B]"
      aria-hidden="true"
    >
      ★
    </span>
  ))}

  <span className="ml-2 text-sm font-semibold text-[#06265C]">
    Hôtel 3 étoiles
  </span>
</div>

          <div className="mt-7 space-y-5 text-base leading-8 text-gray-600">
            <p>
              Fondé en 2025, Global Hôtel Étena est un établissement
              hôtelier 3 étoiles situé à N'Djamena, au Tchad.
            </p>

            <p>
              Notre établissement réunit plusieurs espaces et services
              destinés aux voyageurs, aux clients en déplacement
              professionnel et aux personnes souhaitant organiser
              des rencontres ou des événements.
            </p>

            <p>
              Notre ambition est de faire de chaque visite une expérience
              agréable, grâce à un accueil attentif et un environnement
              confortable.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-6 border-t border-gray-200 pt-7">
            <div>
              <p className="text-4xl font-bold text-[#06265C]">2025</p>
              <p className="mt-2 text-sm text-gray-500">
                Année de fondation
              </p>
            </div>

            <div>
              <p className="text-4xl font-bold text-[#06265C]">3 étoiles</p>
              <p className="mt-2 text-sm text-gray-500">
                Catégorie de l'établissement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
              Notre engagement
            </p>

            <h2 className="text-3xl font-bold text-[#06265C] sm:text-4xl">
              Notre vision et nos valeurs
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Nous souhaitons offrir un cadre accueillant dans lequel
              chaque client peut profiter d'un séjour agréable.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-sm font-bold tracking-widest text-[#C6A15B]">
                  {value.number}
                </span>

                <h3 className="mt-6 text-xl font-bold text-[#06265C]">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
              Nos espaces
            </p>

            <h2 className="max-w-2xl text-3xl font-bold text-[#06265C] sm:text-4xl">
              Tout pour rendre votre expérience agréable
            </h2>
          </div>

          <p className="max-w-md leading-7 text-gray-600">
            Découvrez les différents espaces et services proposés
            par notre établissement.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-[#06265C]">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-14 leading-7 text-gray-600">
                  {service.description}
                </p>

                <Link
                  href={service.link}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#A78342] transition hover:text-[#06265C]"
                >
                  Découvrir <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
            
{/* LOCALISATION ET CTA FINAL */}
<section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
  <div className="mx-auto max-w-7xl">
    <div className="grid items-center gap-12 lg:grid-cols-2">

      <div>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
          Notre emplacement
        </p>

        <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
          Une adresse à retrouver au cœur d'Étena
        </h2>

        <p className="mt-6 leading-8 text-gray-600">
          Situé à Étena, à droite après le péage, à N'Djamena,
          Global Hôtel Étena vous accueille dans un cadre dédié
          au confort et à l'hospitalité.
        </p>

        <p className="mt-4 leading-8 text-gray-600">
          Pour toute information concernant votre séjour,
          notre équipe reste à votre disposition.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-sm bg-[#06265C] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0B3B78]"
          >
            Nous contacter
          </Link>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-[#06265C]/30 px-7 py-4 text-sm font-bold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="relative min-h-[350px] overflow-hidden rounded-sm">
        <Image
          src="/images/hotel/hotel2.webp"
          alt="Vue de Global Hôtel Étena à N'Djamena"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

    </div>
  </div>
</section>

    </main>
  );
}
