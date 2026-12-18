
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Nos chambres | Global Hôtel Étena",
  description:
    "Découvrez les chambres de Global Hôtel Étena à N'Djamena, au Tchad. Consultez notre galerie et contactez-nous pour connaître les tarifs.",
};

const roomImages = [
  {
    src: "/images/chambre/chambre1.jpg",
    alt: "Chambre de Global Hôtel Étena",
  },
  {
    src: "/images/chambre/chambre2.jpg",
    alt: "Vue intérieure d'une chambre de l'hôtel",
  },
  {
    src: "/images/chambre/chambre3.jpg",
    alt: "Aménagement intérieur d'une chambre",
  },
  {
    src: "/images/chambre/chambre5.jpg",
    alt: "Espace de chambre de Global Hôtel Étena",
  },
  {
    src: "/images/chambre/chambre6.jpg",
    alt: "Vue d'une chambre de l'établissement",
  },
  {
    src: "/images/chambre/chambre7.jpg",
    alt: "Autre vue des chambres de l'hôtel",
  },
];

export default function ChambresPage() {
  return (
    <main className="bg-white text-[#242833]">
      {/* HERO */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden">
        <Image
          src="/images/chambre/chambre1.jpg"
          alt="Chambre de Global Hôtel Étena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#061A3D]/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 text-white">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-[#D8B66B]">
            Global Hôtel Étena
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Nos chambres, votre espace de tranquillité
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Découvrez les espaces de séjour de Global Hôtel Étena et
            préparez votre prochaine expérience à N&apos;Djamena.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/reservation"
              className="rounded-md bg-[#C6A15B] px-7 py-4 font-semibold text-[#06265C] transition hover:bg-[#d8b875]"
            >
              Réserver une chambre
            </Link>

            <a
              href={`tel:${HOTEL_CONFIG.phoneDisplay.replace(/\s/g, "")}`}
              className="rounded-md border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#06265C]"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Votre séjour
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Découvrez nos espaces de séjour
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            À Global Hôtel Étena, nous souhaitons offrir à chaque visiteur
            un cadre agréable pour son séjour. Découvrez les différentes
            vues de nos chambres à travers notre galerie photographique.
          </p>
        </div>
      </section>

      {/* GALERIE DES CHAMBRES */}
      <section className="bg-[#F7F8FA] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
                Galerie photographique
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#06265C] md:text-4xl">
                Nos chambres en images
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              Explorez les photos de nos chambres et contactez notre équipe
              pour obtenir les informations correspondant à votre séjour.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roomImages.map((room, index) => (
              <div
                key={room.src}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.src}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between px-5 py-4">
                  <h3 className="font-semibold text-[#06265C]">
                    Chambre – Vue {index + 1}
                  </h3>

                  <span className="text-sm font-medium text-[#C6A15B]">
                    Global Hôtel Étena
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFORT ET INFORMATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative min-h-[340px] overflow-hidden rounded-xl">
            <Image
              src="/images/chambre/chambre7.jpg"
              alt="Vue intérieure d'une chambre de Global Hôtel Étena"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Votre expérience
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#06265C] md:text-4xl">
              Préparez un séjour qui vous ressemble
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Chaque séjour répond à des besoins différents. Notre équipe
              est à votre disposition pour vous renseigner sur les chambres,
              leurs caractéristiques, les équipements disponibles et les
              conditions de réservation.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              N&apos;hésitez pas à nous contacter avant votre arrivée afin
              d&apos;obtenir les informations nécessaires et de préparer
              votre séjour dans les meilleures conditions.
            </p>

            <Link
              href="/reservation"
              className="mt-8 inline-flex rounded-md bg-[#06265C] px-7 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Demander une réservation
            </Link>
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section className="bg-[#F7F8FA] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-[#C6A15B]/40 bg-white p-8 shadow-sm md:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
                Informations tarifaires
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
                Tarifs de nos chambres
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Nos tarifs seront présentés ici après confirmation des
                différentes catégories de chambres et des prix officiels
                auprès de l&apos;hôtel.
              </p>

              <div className="mt-8 rounded-lg bg-[#F7F8FA] p-6">
                <p className="font-semibold text-[#06265C]">
                  Vous souhaitez connaître nos tarifs ?
                </p>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Contactez directement notre équipe pour obtenir les
                  informations tarifaires et les disponibilités.
                </p>

                <a
                  href={`https://wa.me/${HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-md bg-[#C6A15B] px-7 py-4 font-semibold text-[#06265C] transition hover:bg-[#d8b875]"
                >
                  Demander les tarifs sur WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-white px-6 pt-20 pb-8 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Votre prochain séjour commence ici
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Contactez notre équipe pour préparer votre séjour à N&apos;Djamena.
            Nous serons heureux de vous renseigner.
          </p>

          <Link
            href="/reservation"
            className="mt-8 inline-flex rounded-md bg-[#C6A15B] px-8 py-4 font-bold text-[#06265C] transition hover:bg-[#d8b875]"
          >
            Accéder à la réservation
          </Link>

          <p className="mt-6 text-sm text-gray-600">
            Étena, à droite après le péage, N&apos;Djamena, Tchad
          </p>
        </div>
      </section>
    </main>
  );
}
