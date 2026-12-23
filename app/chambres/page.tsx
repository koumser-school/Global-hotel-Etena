
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Nos chambres et suites | Global Hôtel Étena",
  description:
    "Découvrez les chambres VIP et les suites de Global Hôtel Étena à N'Djamena. Consultez les équipements, les tarifs par nuit et préparez votre séjour.",
};

const roomCategories = [
  {
    id: "vip",
    name: "Chambre VIP",
    subtitle: "Un espace agréable pour votre séjour",
    price: "30 000",
    capacity: "1 à 2 personnes",
    description:
      "Profitez d'un espace de séjour pensé pour votre repos et votre confort. La chambre VIP dispose des équipements essentiels pour vos déplacements professionnels ou personnels.",
    features: [
      "Grand lit double",
      "Climatisation",
      "Wi-Fi gratuit",
      "Espace bureau",
    ],
    images: [
      {
        src: "/images/chambre/chambre1.jpg",
        alt: "Chambre VIP de Global Hôtel Étena",
      },
      {
        src: "/images/chambre/chambre2.jpg",
        alt: "Vue intérieure de la chambre VIP",
      },
      {
        src: "/images/chambre/chambre3.jpg",
        alt: "Aménagement de la chambre VIP",
      },
    ],
  },
  {
    id: "suite",
    name: "Suite",
    subtitle: "Un espace supplémentaire pour votre confort",
    price: "40 000",
    capacity: "1 à 2 personnes",
    description:
      "La suite offre un cadre de séjour plus spacieux, associant un espace de repos et un salon aménagé avec des fauteuils, pour profiter d'un environnement confortable.",
    features: [
      "Lit double premium",
      "Salon avec fauteuils",
      "Climatisation",
      "Wi-Fi gratuit",
    ],
    images: [
      {
        src: "/images/chambre/chambre5.jpg",
        alt: "Suite de Global Hôtel Étena",
      },
      {
        src: "/images/chambre/chambre6.jpg",
        alt: "Vue intérieure de la suite",
      },
      {
        src: "/images/chambre/chambre7.jpg",
        alt: "Aménagement de la suite",
      },
    ],
  },
];

export default function ChambresPage() {
  const phoneNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

  return (
    <main className="bg-white text-[#242833]">

      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/chambre/chambre1.jpg"
          alt="Chambre VIP de Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041936]/95 via-[#06265C]/75 to-[#06265C]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">

            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#D5B878]">
              Hébergement · Global Hôtel Étena
            </p>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Des espaces pensés pour votre confort.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Découvrez nos chambres VIP et nos suites,
              et choisissez l'espace qui correspond à vos
              envies pour votre séjour à N'Djamena.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/reservation"
                className="rounded-sm bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#06265C] transition hover:bg-white"
              >
                Réserver une chambre
              </Link>

              <a
                href={`tel:${HOTEL_CONFIG.phoneDisplay.replace(/\s/g, "")}`}
                className="rounded-sm border border-white/70 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#06265C]"
              >
                Nous contacter
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
            Votre espace de séjour
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] sm:text-4xl">
            Trouvez la chambre qui vous correspond
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            Que vous soyez en déplacement professionnel ou en séjour
            personnel, Global Hôtel Étena vous propose différentes
            catégories d'hébergement. Découvrez leurs caractéristiques,
            leurs équipements et leurs tarifs.
          </p>

        </div>
      </section>

      {/* CATÉGORIES DE CHAMBRES */}
      <section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
              Nos hébergements
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#06265C] sm:text-4xl">
              Découvrez nos catégories
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
              Chaque catégorie dispose de ses propres caractéristiques
              pour vous accompagner tout au long de votre séjour.
            </p>
          </div>

          <div className="space-y-12">
            {roomCategories.map((room, index) => (
              <article
                key={room.id}
                id={room.id}
                className="overflow-hidden rounded-sm border border-gray-200 bg-white shadow-sm"
              >
                <div className="grid lg:grid-cols-2">

                  {/* PHOTOGRAPHIES */}
                  <div className="grid grid-cols-2 gap-2 bg-[#F7F8FA] p-2">
                    {room.images.map((image, imageIndex) => (
                      <div
                        key={image.src}
                        className={`relative overflow-hidden ${
                          imageIndex === 0
                            ? "col-span-2 aspect-[16/9]"
                            : "aspect-[4/3]"
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition duration-700 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>

                  {/* INFORMATIONS */}
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#A78342]">
                      {index === 0 ? "Confort et fonctionnalité" : "Espace et détente"}
                    </p>

                    <h3 className="mt-4 text-3xl font-bold text-[#06265C] sm:text-4xl">
                      {room.name}
                    </h3>

                    <p className="mt-2 text-base font-medium text-gray-500">
                      {room.subtitle}
                    </p>

                    <p className="mt-6 leading-8 text-gray-600">
                      {room.description}
                    </p>

                    <div className="mt-7 border-y border-gray-200 py-6">

                      <p className="text-sm font-bold uppercase tracking-wider text-[#06265C]">
                        Équipements et caractéristiques
                      </p>

                      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                        {room.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 text-sm text-gray-600"
                          >
                            <span
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6A15B]/15 text-[#A78342]"
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>

                    </div>

                    <div className="mt-7 flex flex-wrap items-end justify-between gap-5">

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                          Tarif par nuit
                        </p>

                        <p className="mt-2 text-3xl font-bold text-[#06265C]">
                          {room.price}{" "}
                          <span className="text-base font-semibold">
                            FCFA
                          </span>
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                          {room.capacity}
                        </p>
                      </div>

                      <Link
                        href="/reservation"
                        className="rounded-sm bg-[#06265C] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0B3B78]"
                      >
                        Réserver
                      </Link>

                    </div>

                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-sm leading-7 text-gray-500">
            Tarifs indiqués par nuit. Disponibilité et conditions de séjour
            à confirmer auprès de notre équipe.
          </p>

        </div>
      </section>

      {/* CONFORT ET SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          <div className="relative min-h-[380px] overflow-hidden rounded-sm">
            <Image
              src="/images/chambre/chambre7.jpg"
              alt="Espace intérieur d'une suite de Global Hôtel Étena"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
              Votre confort au quotidien
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
              Un séjour dans un cadre agréable
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Chez Global Hôtel Étena, nous accordons une attention
              particulière au confort de nos clients. Nos chambres
              disposent de la climatisation et du Wi-Fi gratuit pour
              accompagner vos moments de repos et vos activités.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Notre équipe reste disponible pour vous renseigner
              sur les chambres, les disponibilités et les conditions
              de réservation.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#A78342] transition hover:text-[#06265C]"
            >
              Besoin d'informations ?
              <span aria-hidden="true">→</span>
            </Link>

          </div>
        </div>
      </section>
                                            
{/* CTA FINAL */}
<section className="bg-white px-6 py-20 lg:px-10">
  <div className="mx-auto max-w-4xl text-center">

    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#A78342]">
      Global Hôtel Étena · N'Djamena
    </p>

    <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
      Préparez votre prochain séjour
    </h2>

    <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
      Choisissez votre catégorie de chambre et contactez notre
      équipe pour organiser votre séjour à Global Hôtel Étena.
    </p>

    <div className="mt-9 flex flex-wrap justify-center gap-4">

      <Link
        href="/reservation"
        className="rounded-sm bg-[#06265C] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0B3B78]"
      >
        Réserver maintenant
      </Link>

      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#06265C]/30 px-8 py-4 text-sm font-bold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
      >
        Contacter sur WhatsApp
      </a>

    </div>

    <p className="mt-8 text-sm text-gray-500">
      Étena, à droite après le péage, N'Djamena, Tchad
    </p>

  </div>
</section>

    </main>
  );
}
