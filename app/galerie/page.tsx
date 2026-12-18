
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Galerie photos | Global Hôtel Étena",
  description:
    "Découvrez en images Global Hôtel Étena à N'Djamena : hôtel, chambres, restaurant et salles de conférences.",
};

const gallerySections = [
  {
    title: "Notre hôtel",
    description:
      "Découvrez les espaces et l'environnement de Global Hôtel Étena.",
    images: [
      {
        src: "/images/hotel/hotel.jpg",
        alt: "Vue de Global Hôtel Étena",
      },
      {
        src: "/images/hotel/hotel1.jpg",
        alt: "Entrée de Global Hôtel Étena",
      },
      {
        src: "/images/hotel/hotel2.jpg",
        alt: "Espace de Global Hôtel Étena",
      },
      {
        src: "/images/hotel/hotel3.jpg",
        alt: "Intérieur de Global Hôtel Étena",
      },
    ],
  },
  {
    title: "Nos chambres",
    description:
      "Un aperçu de nos espaces d'hébergement et de confort.",
    images: [
      {
        src: "/images/chambre/chambre1.jpg",
        alt: "Chambre de l'hôtel",
      },
      {
        src: "/images/chambre/chambre2.jpg",
        alt: "Espace chambre",
      },
      {
        src: "/images/chambre/chambre3.jpg",
        alt: "Chambre de Global Hôtel Étena",
      },
      {
        src: "/images/chambre/chambre5.jpg",
        alt: "Aménagement d'une chambre",
      },
      {
        src: "/images/chambre/chambre6.jpg",
        alt: "Intérieur d'une chambre",
      },
      {
        src: "/images/chambre/chambre7.jpg",
        alt: "Espace d'hébergement",
      },
    ],
  },
  {
    title: "Restaurant",
    description:
      "Retrouvez en images l'univers de notre espace de restauration.",
    images: [
      {
        src: "/images/restaurant/restaurant.jpg",
        alt: "Restaurant de Global Hôtel Étena",
      },
      {
        src: "/images/restaurant/restaurant1.jpg",
        alt: "Espace de restauration",
      },
      {
        src: "/images/restaurant/restaurant2.jpg",
        alt: "Restaurant de l'hôtel",
      },
      {
        src: "/images/restaurant/restaurant3.jpg",
        alt: "Cadre du restaurant",
      },
    ],
  },
  {
    title: "Conférences et événements",
    description:
      "Découvrez les espaces dédiés aux rencontres et aux événements professionnels.",
    images: [
      {
        src: "/images/conferences/salle-conference2.jpg",
        alt: "Salle de conférence",
      },
      {
        src: "/images/conferences/salle-conferences1.jpg",
        alt: "Espace de conférence",
      },
      {
        src: "/images/conferences/salle-conferences.jpg",
        alt: "Salle dédiée aux événements",
      },
    ],
  },
  {
    title: "Autres vues de l'établissement",
    description:
      "Quelques autres images pour découvrir l'univers de notre établissement.",
    images: [
      {
        src: "/images/gallerie/galerie.jpg",
        alt: "Vue de l'établissement",
      },
      {
        src: "/images/gallerie/galeri2.jpg",
        alt: "Vue complémentaire de l'hôtel",
      },
      {
        src: "/images/gallerie/galerie1.jpg",
        alt: "Photographie de l'hôtel",
      },
      {
        src: "/images/gallerie/galerie3.jpg",
        alt: "Vue de Global Hôtel Étena",
      },
      {
        src: "/images/gallerie/galerie4.jpg",
        alt: "Photographie de l'établissement",
      },
      {
        src: "/images/gallerie/galerie5.jpg",
        alt: "Espace de l'hôtel",
      },
      {
        src: "/images/gallerie/galerie6.jpg",
        alt: "Vue de l'établissement",
      },
      {
        src: "/images/gallerie/galerie7.jpg",
        alt: "Photographie complémentaire de l'hôtel",
      },
    ],
  },
];

export default function GaleriePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden">
        <Image
          src="/images/hotel/hotel3.jpg"
          alt="Découverte de Global Hôtel Étena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06265C]/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 text-center">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h1 className="font-serif text-4xl font-bold text-white md:text-6xl">
            Notre galerie photos
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
            Explorez notre établissement à travers une sélection
            de photographies de nos espaces, de nos chambres,
            de notre restaurant et de nos salles de conférences.
          </p>

          <div className="mt-9">
            <Link
              href="/reservation"
              className="inline-flex rounded-full bg-[#C6A15B] px-8 py-4 font-semibold text-[#06265C] transition hover:bg-white"
            >
              Réserver un séjour
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
            En images
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C] md:text-4xl">
            Découvrez notre univers
          </h2>

          <p className="mt-6 leading-8 text-[#242833]/75">
            Chaque image vous invite à découvrir un aspect de
            Global Hôtel Étena. Parcourez nos différentes
            catégories et découvrez les espaces de notre établissement
            à N'Djamena.
          </p>
        </div>
      </section>

      {/* GALERIE */}
      <section className="bg-[#F7F8FA] px-6 py-16">
        <div className="mx-auto max-w-7xl space-y-20">
          {gallerySections.map((section, index) => (
            <div key={section.title}>
              <div className="mb-9">
                <span className="text-sm font-bold tracking-widest text-[#C6A15B]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="mt-2 font-serif text-3xl font-bold text-[#06265C] md:text-4xl">
                  {section.title}
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-[#242833]/70">
                  {section.description}
                </p>

                <div className="mt-5 h-1 w-16 rounded-full bg-[#C6A15B]" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.images.map((photo) => (
                  <div
                    key={photo.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#C7CCD5] shadow-sm"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

                                          
      {/* CTA FINAL */}
      <section className="bg-[#F7F8FA] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#06265C] md:text-4xl">
            Préparez votre prochain séjour à N'Djamena
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Notre équipe reste à votre disposition pour vous renseigner
            sur nos prestations et vous accompagner dans votre réservation.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/reservation"
              className="rounded-md bg-[#06265C] px-8 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Réserver maintenant
            </Link>

            <a
              href={`https://wa.me/${HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#06265C]/30 px-8 py-4 font-semibold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
            >
              Contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
