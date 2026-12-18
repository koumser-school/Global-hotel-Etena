
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";


export const metadata: Metadata = {
  title: "Conférences et réunions | Global Hôtel Étena",
  description:
    "Découvrez les espaces de conférence et la salle privée de Global Hôtel Étena à N'Djamena, Tchad.",
};

const conferenceImages = [
  {
    src: "/images/conferences/salle-conferences.jpg",
    alt: "Espace de conférence de Global Hôtel Étena",
    title: "Nos espaces de conférence",
  },
  {
    src: "/images/conferences/salle-conferences1.jpg",
    alt: "Salle de conférence de l'hôtel",
    title: "Un cadre pour vos rencontres",
  },
  {
    src: "/images/conferences/salle-conference2.jpg",
    alt: "Espace de réunion de l'hôtel",
    title: "Nos espaces de réunion",
  },
];

export default function ConferencesPage() {
  const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

  return (
    <main className="bg-white text-[#242833]">

      {/* BANNIÈRE PRINCIPALE */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden">
        <Image
          src="/images/conferences/salle-conferences.jpg"
          alt="Espace de conférence de Global Hôtel Étena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06265C]/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 text-white">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Conférences &amp; Réunions
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
            Découvrez nos espaces dédiés aux réunions, aux rencontres
            professionnelles et aux événements privés.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour Global Hôtel Étena, je souhaite obtenir des renseignements sur vos salles de conférence.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-md bg-[#C6A15B] px-8 py-4 font-semibold text-[#06265C] transition hover:bg-white"
          >
            Demander des renseignements
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Nos espaces professionnels
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Des espaces pour vos rencontres et événements
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Global Hôtel Étena met à votre disposition deux salles de
            conférence ainsi qu'une salle de conférence privée.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Ces espaces permettent d'accueillir différents types de rencontres,
            notamment des réunions professionnelles, des séminaires et des
            événements privés.
          </p>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="/images/conferences/salle-conferences1.jpg"
            alt="Espace de rencontre de Global Hôtel Étena"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* PRÉSENTATION DES ESPACES */}
      <section className="bg-[#F7F8FA] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Nos salles
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
              Trois espaces pour vos événements
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Choisissez l'espace adapté à la nature de votre rencontre.
              Contactez notre établissement pour connaître les disponibilités.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <article className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <span className="text-sm font-semibold text-[#C6A15B]">
                Espace 01
              </span>

              <h3 className="mt-4 text-2xl font-bold text-[#06265C]">
                Salle de conférence 1
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Un espace dédié à l'organisation de vos réunions et rencontres
                professionnelles.
              </p>
            </article>

            <article className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <span className="text-sm font-semibold text-[#C6A15B]">
                Espace 02
              </span>

              <h3 className="mt-4 text-2xl font-bold text-[#06265C]">
                Salle de conférence 2
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Un autre espace pour organiser vos réunions, séminaires
                et événements professionnels.
              </p>
            </article>

            <article className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <span className="text-sm font-semibold text-[#C6A15B]">
                Espace 03
              </span>

              <h3 className="mt-4 text-2xl font-bold text-[#06265C]">
                Salle de conférence privée
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Un espace privé destiné à vos rencontres et échanges
                dans un cadre réservé.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* GALERIE PHOTOGRAPHIQUE */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Galerie photos
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Découvrez nos espaces
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            Quelques images pour découvrir les espaces de conférence
            de Global Hôtel Étena.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {conferenceImages.map((image) => (
            <article
              key={image.src}
              className="group overflow-hidden rounded-2xl bg-white shadow-md"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-[#06265C]">
                  {image.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
                                                       
      {/* CONTACT - CTA FINAL */}
      <section className="bg-[#F7F8FA] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#06265C] md:text-4xl">
            Organisez votre prochain événement avec nous
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Contactez notre équipe pour obtenir des renseignements sur
            nos salles, les disponibilités et les conditions de réservation.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/reservation"
              className="rounded-md bg-[#06265C] px-8 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Réserver maintenant
            </Link>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour Global Hôtel Étena, je souhaite me renseigner sur la réservation de vos espaces de conférence.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#06265C]/30 px-8 py-4 font-semibold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
            >
              Contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
