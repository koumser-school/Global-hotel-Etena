
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Conférences et événements | Global Hôtel Étena",
  description:
    "Organisez vos conférences, réunions et événements à Global Hôtel Étena, à N’Djamena. Découvrez nos espaces publics et notre salle de réunion privée.",
};

const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

const spaces = [
  {
    number: "01",
    title: "Salle de conférence 1",
    category: "Espace événementiel",
    description:
      "Un espace destiné à accueillir vos événements, conférences et rencontres professionnelles dans un cadre agréable.",
    image: "/images/conferences/salle-conferences.webp",
    alt: "Première salle de conférence de Global Hôtel Étena",
    message:
      "Bonjour, je souhaite obtenir des informations sur la location de la salle de conférence 1 pour un événement.",
  },
  {
    number: "02",
    title: "Salle de conférence 2",
    category: "Espace événementiel",
    description:
      "Un cadre adapté à l'organisation de vos événements, séminaires, conférences et rencontres.",
    image: "/images/conferences/salle-conference2.webp",
    alt: "Deuxième salle de conférence de Global Hôtel Étena",
    message:
      "Bonjour, je souhaite obtenir des informations sur la location de la salle de conférence 2 pour un événement.",
  },
  {
    number: "03",
    title: "Salle de réunion privée",
    category: "Espace privé · Sur réservation",
    description:
      "Un espace réservé aux réunions privées et aux échanges professionnels nécessitant un cadre plus confidentiel.",
    image: "/images/conferences/salle-conferences1.webp",
    alt: "Salle de réunion privée de Global Hôtel Étena",
    message:
      "Bonjour, je souhaite réserver la salle de réunion privée de Global Hôtel Étena.",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function ConferencesPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/conferences/salle-conferences.webp"
          alt="Espace événementiel de Global Hôtel Étena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041A40]/95 via-[#06265C]/80 to-[#06265C]/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D8B978]">
              <span className="h-px w-10 bg-[#D8B978]" />
              Événements & rencontres professionnelles
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Des espaces adaptés
              <span className="block text-[#D8B978]">
                à vos événements
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Conférences, réunions et événements professionnels :
              découvrez les espaces de Global Hôtel Étena et trouvez
              le cadre adapté à vos rencontres.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={getWhatsAppUrl(
                  "Bonjour, je souhaite obtenir des informations sur vos espaces événementiels."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#D8B978]"
              >
                Demander des informations
              </a>

              <a
                href="#nos-espaces"
                className="inline-flex items-center justify-center border border-white/60 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white/10"
              >
                Découvrir nos espaces
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Un cadre pour vos rencontres
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#06265C] sm:text-4xl">
              Faites de vos événements des moments réussis
            </h2>

            <p className="mt-7 text-base leading-8 text-[#555D6B]">
              Global Hôtel Étena met à votre disposition deux salles
              de conférence destinées à accueillir vos événements
              et rencontres professionnelles, ainsi qu&apos;une salle
              de réunion privée disponible sur réservation.
            </p>

            <p className="mt-5 text-base leading-8 text-[#555D6B]">
              Que vous organisiez une conférence, un séminaire ou une
              réunion privée, notre équipe est à votre disposition
              pour vous renseigner sur les possibilités d&apos;accueil.
            </p>

            <div className="mt-9 h-px w-24 bg-[#C6A15B]" />
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-2 border-l-2 border-[#C6A15B]" />

            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/conferences/salle-conferences1.webp"
                alt="Espace de réunion privée de Global Hôtel Étena"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -right-3 -top-3 h-20 w-20 border-r-2 border-t-2 border-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* NOS ESPACES */}
      <section
        id="nos-espaces"
        className="scroll-mt-24 bg-[#F7F8FA] px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Nos espaces
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#06265C] sm:text-4xl">
              Des espaces pour chaque occasion
            </h2>

            <p className="mt-6 text-base leading-8 text-[#626A78]">
              Découvrez nos trois espaces et contactez notre équipe
              pour préparer votre événement ou réserver une salle.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {spaces.map((space) => (
              <article
                key={space.number}
                className="group flex h-full flex-col overflow-hidden bg-white shadow-[0_8px_35px_rgba(6,38,92,0.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(6,38,92,0.13)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    {space.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B28B45]">
                    {space.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#06265C]">
                    {space.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#626A78]">
                    {space.description}
                  </p>

                  <a
                    href={getWhatsAppUrl(space.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-between border-t border-[#E8EAF0] pt-5 text-sm font-semibold text-[#06265C] transition hover:text-[#B28B45]"
                  >
                    {space.number === "03"
                      ? "Demander une réservation"
                      : "Organiser un événement"}

                    <span
                      aria-hidden="true"
                      className="text-xl transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACCOMPAGNEMENT */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 border border-[#E8EAF0] p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B28B45]">
              Préparons votre événement
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-[#06265C] sm:text-3xl">
              Un projet de conférence ou de réunion ?
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#626A78]">
              Contactez notre équipe pour présenter votre projet,
              connaître les disponibilités et obtenir des informations
              sur les conditions de réservation.
            </p>
          </div>

          <a
            href={getWhatsAppUrl(
              "Bonjour, je souhaite discuter de l'organisation d'un événement à Global Hôtel Étena."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center whitespace-nowrap bg-[#06265C] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0B3B78]"
          >
            Contacter notre équipe
          </a>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-[#E8EAF0] bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            Global Hôtel Étena · N&apos;Djamena
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
            Votre prochain événement commence ici
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#626A78]">
            Notre équipe est disponible pour répondre à vos demandes
            et vous accompagner dans la préparation de votre événement.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center bg-[#06265C] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0B3B78]"
            >
              Faire une demande
            </Link>

            <a
              href={getWhatsAppUrl(
                "Bonjour, je souhaite obtenir des informations sur les espaces de Global Hôtel Étena."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#C6A15B]/10"
            >
              Nous contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
