
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Nos services | Global Hôtel Étena",
  description:
    "Découvrez les services de Global Hôtel Étena à N'Djamena : Wi-Fi gratuit, parking sécurisé, transport sur demande, blanchisserie, service en chambre et climatisation.",
};

const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

const services = [
  {
    number: "01",
    title: "Wi-Fi gratuit",
    description:
      "Restez connecté pendant votre séjour grâce à une connexion Wi-Fi gratuite au sein de notre établissement.",
    image: "/images/service/wifi.webp",
    alt: "Service Wi-Fi de Global Hôtel Étena",
  },
  {
    number: "02",
    title: "Parking sécurisé",
    description:
      "Bénéficiez d'un espace de stationnement sécurisé pour votre véhicule pendant votre passage à l'hôtel.",
    image: "/images/service/hotel.webp",
    alt: "Espace de stationnement de Global Hôtel Étena",
  },
  {
    number: "03",
    title: "Service de transport",
    description:
      "Nous disposons d'un véhicule et pouvons organiser une prise en charge sur demande. Contactez notre équipe pour connaître les modalités.",
    image: "/images/service/voiture.webp",
    alt: "Véhicule de transport de Global Hôtel Étena",
  },
  {
    number: "04",
    title: "Blanchisserie",
    description:
      "Profitez d'un service de blanchisserie pour prendre soin de votre linge et voyager avec davantage de confort.",
    image: "/images/service/ordre.webp",
    alt: "Service de blanchisserie de l'hôtel",
  },
  {
    number: "05",
    title: "Service en chambre",
    description:
      "Profitez du confort de votre chambre et bénéficiez du service proposé par notre établissement.",
    image: "/images/service/service.webp",
    alt: "Service en chambre de Global Hôtel Étena",
  },
  {
    number: "06",
    title: "Climatisation",
    description:
      "Toutes nos chambres disposent de la climatisation pour vous offrir un environnement confortable pendant votre séjour.",
    image: "/images/service/climatisaion.webp",
    alt: "Équipement de climatisation des chambres",
  },
];

const additionalServices = [
  {
    title: "Hébergement",
    description:
      "Des chambres et suites pour accueillir les voyageurs dans un cadre confortable.",
    image: "/images/chambre/chambre3.webp",
    href: "/chambres",
    linkLabel: "Découvrir nos chambres",
  },
  {
    title: "Restaurant",
    description:
      "Un espace de restauration pour vos repas et vos moments de convivialité.",
    image: "/images/restaurant/restaurant.webp",
    href: "/restaurant",
    linkLabel: "Découvrir le restaurant",
  },
  {
    title: "Conférences & Événements",
    description:
      "Des espaces dédiés à l'organisation de vos réunions et événements professionnels.",
    image: "/images/conferences/salle-conference2.webp",
    href: "/conferences",
    linkLabel: "Découvrir nos espaces",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function ServicesPage() {
  return (
    <main className="bg-white text-[#242833]">
      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/hotel/hotel3.webp"
          alt="Découverte de Global Hôtel Étena à N'Djamena"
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
              L'expérience Global Hôtel Étena
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Des services pensés
              <span className="block text-[#D8B978]">
                pour votre confort
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Découvrez les prestations de Global Hôtel Étena et
              profitez d'une expérience d'accueil qui accompagne
              chaque moment de votre séjour à N'Djamena.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#D8B978]"
              >
                Réserver un séjour
              </Link>

              <a
                href={getWhatsAppUrl(
                  "Bonjour, je souhaite obtenir des informations sur les services de Global Hôtel Étena."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-white/60 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white/10"
              >
                Nous contacter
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
              Notre engagement
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#06265C] sm:text-4xl">
              Tout pour rendre votre séjour agréable
            </h2>

            <p className="mt-7 text-base leading-8 text-[#555D6B]">
              À Global Hôtel Étena, nous accordons une attention
              particulière au confort et à l'accueil de nos clients.
              Nos différentes prestations sont pensées pour accompagner
              les besoins des voyageurs, des familles et des professionnels.
            </p>

            <p className="mt-5 text-base leading-8 text-[#555D6B]">
              De la connexion Wi-Fi au parking sécurisé, en passant
              par le transport sur demande et le service en chambre,
              découvrez les services disponibles au sein de notre établissement.
            </p>

            <div className="mt-9 h-px w-24 bg-[#C6A15B]" />
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-2 border-l-2 border-[#C6A15B]" />

            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/hotel/hotel1.webp"
                alt="Environnement de Global Hôtel Étena"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -right-3 -top-3 h-20 w-20 border-r-2 border-t-2 border-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* SERVICES PRINCIPAUX */}
      <section className="bg-[#F7F8FA] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Votre confort au quotidien
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#06265C] sm:text-4xl">
              Nos services et équipements
            </h2>

            <p className="mt-6 text-base leading-8 text-[#626A78]">
              Des prestations variées pour vous accompagner tout
              au long de votre expérience à Global Hôtel Étena.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group flex h-full flex-col overflow-hidden bg-white shadow-[0_8px_35px_rgba(6,38,92,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(6,38,92,0.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/55 via-transparent to-transparent" />

                  <span className="absolute bottom-5 left-6 flex h-11 w-11 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <div className="mb-4 h-1 w-12 bg-[#C6A15B]" />

                  <h3 className="text-xl font-bold text-[#06265C]">
                    {service.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#626A78]">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ESPACES COMPLEMENTAIRES */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Découvrez nos espaces
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#06265C] sm:text-4xl">
              Une expérience au-delà de l'hébergement
            </h2>

            <p className="mt-6 text-base leading-8 text-[#626A78]">
              Retrouvez également nos espaces dédiés à l'hébergement,
              à la restauration et à l'organisation de vos événements.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {additionalServices.map((item) => (
              <article
                key={item.title}
                className="group flex h-full flex-col overflow-hidden bg-white shadow-[0_8px_35px_rgba(6,38,92,0.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(6,38,92,0.13)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold text-[#06265C]">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#626A78]">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-7 inline-flex items-center justify-between border-t border-[#E8EAF0] pt-5 text-sm font-semibold text-[#06265C] transition hover:text-[#B28B45]"
                  >
                    {item.linkLabel}
                    <span
                      aria-hidden="true"
                      className="text-xl transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPORT */}
      <section className="bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Un accueil sur demande
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
              Besoin d'un transport pour rejoindre l'hôtel ?
            </h2>

            <p className="mt-7 text-base leading-8 text-[#626A78]">
              Global Hôtel Étena dispose d'un véhicule et peut organiser
              votre prise en charge sur demande, notamment lorsque vous
              vous trouvez à distance de l'établissement.
            </p>

            <p className="mt-5 text-base leading-8 text-[#626A78]">
              Contactez notre équipe pour discuter des modalités
              de votre déplacement.
            </p>

            <a
              href={getWhatsAppUrl(
                "Bonjour Global Hôtel Étena, je souhaite obtenir des informations sur votre service de transport."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#D8B978]"
            >
              Demander un transport
            </a>
          </div>

          <div className="relative aspect-[5/4] overflow-hidden">
            <Image
              src="/images/service/voiture.webp"
              alt="Véhicule de transport de Global Hôtel Étena"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-[#E8EAF0] bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            Global Hôtel Étena · N'Djamena
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
            Préparez votre prochain séjour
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
                "Bonjour, je souhaite obtenir des informations sur les services de Global Hôtel Étena."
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
