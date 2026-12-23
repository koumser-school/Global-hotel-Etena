
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Galerie photos | Global Hôtel Étena",
  description:
    "Découvrez en images Global Hôtel Étena à N'Djamena : hôtel, chambres, restaurant et salles de conférences.",
};

const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

const gallerySections = [
  {
    number: "01",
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
    number: "02",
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
    number: "03",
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
    number: "04",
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
        alt: "Salle de réunion privée",
      },
      {
        src: "/images/conferences/salle-conferences.jpg",
        alt: "Salle dédiée aux événements",
      },
    ],
  },
  {
    number: "05",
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

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function GaleriePage() {
  return (
    <main className="bg-white text-[#242833]">
      {/* HERO */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/hotel/hotel3.jpg"
          alt="Découverte de Global Hôtel Étena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041A40]/90 via-[#06265C]/75 to-[#06265C]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D8B978]">
              <span className="h-px w-10 bg-[#D8B978]" />
              Global Hôtel Étena
              <span className="h-px w-10 bg-[#D8B978]" />
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Notre galerie
              <span className="block text-[#D8B978]">photographique</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Explorez notre établissement à travers une sélection
              de photographies de nos espaces, de nos chambres,
              de notre restaurant et de nos salles de conférences.
            </p>

            <div className="mt-10">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#D8B978]"
              >
                Réserver un séjour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            En images
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#06265C] sm:text-4xl">
            Découvrez notre univers
          </h2>

          <p className="mt-6 text-base leading-8 text-[#626A78]">
            Chaque image vous invite à découvrir un aspect de
            Global Hôtel Étena. Parcourez nos différentes catégories
            et découvrez les espaces de notre établissement à N'Djamena.
          </p>

          <div className="mx-auto mt-8 h-px w-20 bg-[#C6A15B]" />
        </div>
      </section>

      {/* GALERIE */}
      <section className="bg-[#F7F8FA] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-24">
          {gallerySections.map((section) => (
            <div key={section.number}>
              <div className="mb-10">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    {section.number}
                  </span>

                  <div className="h-px flex-1 bg-[#DCE0E8]" />
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#06265C] sm:text-3xl">
                  {section.title}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#626A78] sm:text-base">
                  {section.description}
                </p>

                <div className="mt-5 h-1 w-14 bg-[#C6A15B]" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.images.map((photo) => (
                  <div
                    key={photo.src}
                    className="group relative aspect-[4/3] overflow-hidden bg-[#E8EAF0] shadow-[0_8px_30px_rgba(6,38,92,0.07)]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="text-sm font-medium text-white">
                        {photo.alt}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center border border-white/70 text-lg text-white">
                        ↗
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-[#E8EAF0] bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            Global Hôtel Étena · N'Djamena
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
            Préparez votre prochain séjour à N'Djamena
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#626A78]">
            Notre équipe reste à votre disposition pour vous renseigner
            sur nos prestations et vous accompagner dans votre réservation.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center bg-[#06265C] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0B3B78]"
            >
              Réserver maintenant
            </Link>

            <a
              href={getWhatsAppUrl(
                "Bonjour, je souhaite obtenir des informations sur Global Hôtel Étena."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#C6A15B]/10"
            >
              Contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
