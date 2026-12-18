
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Nos services | Global Hôtel Étena",
  description:
    "Découvrez les services de Global Hôtel Étena à N'Djamena : Wi-Fi gratuit, parking sécurisé, transport sur demande, blanchisserie, service en chambre et climatisation.",
};

const services = [
  {
    number: "01",
    title: "Wi-Fi gratuit",
    description:
      "Restez connecté pendant votre séjour grâce à une connexion Wi-Fi gratuite au sein de l'établissement.",
    image: "/images/service/wifi.jpg",
    alt: "Service Wi-Fi de Global Hôtel Étena",
  },
  {
    number: "02",
    title: "Parking sécurisé",
    description:
      "Bénéficiez d'un espace de stationnement sécurisé pour votre véhicule pendant votre passage à l'hôtel.",
    image: "/images/service/hotel.jpg",
    alt: "Espace de stationnement de Global Hôtel Étena",
  },
  {
    number: "03",
    title: "Service de transport",
    description:
      "L'hôtel dispose d'un véhicule et peut organiser une prise en charge sur demande. Contactez notre équipe pour connaître les modalités.",
    image: "/images/service/voiture.jpg",
    alt: "Accueil de Global Hôtel Étena",
  },
  {
    number: "04",
    title: "Blanchisserie",
    description:
      "Profitez d'un service de blanchisserie pour prendre soin de votre linge et voyager avec plus de confort.",
    image: "/images/service/ordre.jpg",
    alt: "Service de blanchisserie",
  },
  {
    number: "05",
    title: "Service en chambre",
    description:
      "Profitez du confort de votre chambre et bénéficiez du service proposé par notre établissement.",
    image: "/images/service/service.jpg",
    alt: "Service en chambre de Global Hôtel Étena",
  },
  {
    number: "06",
    title: "Climatisation",
    description:
      "Toutes nos chambres disposent de la climatisation pour vous offrir un environnement confortable pendant votre séjour.",
    image: "/images/service/climatisaion.jpg",
    alt: "Équipement de climatisation de Global Hôtel Étena",
  },
];

const additionalServices = [
  {
    title: "Hébergement",
    description:
      "Des chambres et suites pour accueillir les voyageurs dans un cadre confortable.",
    image: "/images/chambre/chambre3.jpg",
    href: "/chambres",
    linkLabel: "Découvrir nos chambres",
  },
  {
    title: "Restaurant & Bar",
    description:
      "Un espace de restauration pour vos repas et vos moments de convivialité.",
    image: "/images/restaurant/restaurant.jpg",
    href: "/restaurant",
    linkLabel: "Découvrir le restaurant",
  },
  {
    title: "Conférences & Événements",
    description:
      "Des espaces dédiés à l'organisation de vos réunions et rencontres professionnelles.",
    image: "/images/conferences/salle-conference2.jpg",
    href: "/conferences",
    linkLabel: "Découvrir nos salles",
  },
];

export default function ServicesPage() {
  const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

  return (
    <main className="bg-white text-[#242833]">

      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden">
        <Image
          src="/images/hotel/hotel3.jpg"
          alt="Découverte de Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06265C]/75" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 text-white">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Global Hôtel Étena
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Des services pensés pour votre confort
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
            Découvrez les prestations de Global Hôtel Étena et profitez
            d'une expérience d'accueil qui accompagne chaque moment
            de votre séjour à N'Djamena.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/reservation"
              className="inline-flex justify-center rounded-md bg-[#C6A15B] px-8 py-4 font-semibold text-[#06265C] transition hover:bg-white"
            >
              Réserver un séjour
            </Link>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center rounded-md border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#06265C]"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Nos prestations
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Tout pour rendre votre séjour agréable
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            À Global Hôtel Étena, nous accordons une attention particulière
            au confort et à l'accueil de nos clients. Nos différentes
            prestations sont pensées pour répondre aux besoins des voyageurs,
            des familles et des professionnels.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            De la connexion Wi-Fi au parking sécurisé, en passant par le
            transport sur demande et le service en chambre, découvrez les
            services disponibles au sein de notre établissement.
          </p>
        </div>

        <div className="relative min-h-[380px] overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="/images/hotel/hotel1.jpg"
            alt="Environnement de Global Hôtel Étena"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* SERVICES PRINCIPAUX */}
      <section className="bg-[#F7F8FA] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Votre confort au quotidien
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
              Nos services et équipements
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Des prestations variées pour vous accompagner tout au long
              de votre expérience à Global Hôtel Étena.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/50 to-transparent" />

                  <span className="absolute bottom-5 left-6 text-sm font-bold tracking-widest text-white">
                    {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <div className="mb-4 h-1 w-12 rounded-full bg-[#C6A15B]" />

                  <h3 className="text-xl font-bold text-[#06265C]">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRESTATIONS COMPLEMENTAIRES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Découvrez nos espaces
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#06265C] md:text-4xl">
            Une expérience au-delà de l'hébergement
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Retrouvez également nos espaces dédiés à la restauration,
            à l'hébergement et aux rencontres professionnelles.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {additionalServices.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-[#06265C]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex font-semibold text-[#0B3B78] transition hover:text-[#C6A15B]"
                >
                  {item.linkLabel} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TRANSPORT */}
      <section className="relative overflow-hidden bg-white px-6 py-20 text-hotel-blue">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Un accueil sur demande
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Besoin d'un transport pour rejoindre l'hôtel ?
            </h2>

            <p className="mt-6 leading-8 text-hotel-blue/80">
              Global Hôtel Étena dispose d'un véhicule et peut organiser
              votre prise en charge sur demande, notamment lorsque vous
              vous trouvez à distance de l'établissement.
            </p>

            <p className="mt-4 leading-8 text-hotel-blue/80">
              Contactez notre équipe pour discuter des modalités
              de votre déplacement.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Bonjour Global Hôtel Étena, je souhaite obtenir des informations sur votre service de transport."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-md bg-[#C6A15B] px-8 py-4 font-semibold text-[#06265C] transition hover:bg-white"
            >
              Demander un transport
            </a>
          </div>

          <div className="relative min-h-[350px] overflow-hidden rounded-2xl">
            <Image
              src="/images/service/voiture.jpg"
              alt="Vehicule de transport de Global hotel etena"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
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
              href={`https://wa.me/${whatsappNumber}`}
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
