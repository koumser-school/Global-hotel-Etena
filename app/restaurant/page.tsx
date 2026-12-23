
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export const metadata: Metadata = {
  title: "Restaurant | Global Hôtel Étena",
  description:
    "Découvrez le restaurant de Global Hôtel Étena à N'Djamena. Un espace accueillant pour profiter de repas et de boissons dans un cadre agréable.",
};

const whatsappNumber = HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

const galleryImages = [
  {
    src: "/images/restaurant/restaurant2.webp",
    alt: "Repas présenté au restaurant de Global Hôtel Étena",
    title: "Nos repas",
    description: "Un aperçu de notre offre de restauration.",
  },
  {
    src: "/images/restaurant/restaurant3.webp",
    alt: "Espace de restauration de Global Hôtel Étena",
    title: "Notre restauration",
    description: "Un cadre pour vos moments de convivialité.",
  },
];

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function RestaurantPage() {
  return (
    <main className="bg-white text-[#242833]">
      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/restaurant/restaurant.webp"
          alt="Restaurant de Global Hôtel Étena"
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
              L&apos;art de recevoir
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Restaurant
              <span className="block text-[#D8B978]">
                & Gastronomie
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Découvrez l&apos;espace de restauration de Global Hôtel
              Étena et profitez d&apos;un moment agréable autour d&apos;un
              repas ou d&apos;une boisson.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={getWhatsAppUrl(
                  "Bonjour, je souhaite obtenir des informations sur le restaurant de Global Hôtel Étena."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#D8B978]"
              >
                Nous contacter
              </a>

              <a
                href="#decouvrir"
                className="inline-flex items-center justify-center border border-white/60 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white/10"
              >
                Découvrir le restaurant
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="decouvrir"
        className="scroll-mt-24 px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Notre restaurant
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#06265C] sm:text-4xl">
              Un espace dédié aux plaisirs de la table
            </h2>

            <p className="mt-7 text-base leading-8 text-[#555D6B]">
              Au sein de Global Hôtel Étena, notre espace de restauration
              vous accueille dans un cadre agréable pour vos moments
              autour d&apos;un repas ou d&apos;une boisson.
            </p>

            <p className="mt-5 text-base leading-8 text-[#555D6B]">
              Que vous séjourniez à l&apos;hôtel ou que vous souhaitiez
              découvrir notre restaurant, profitez d&apos;un espace
              pensé pour accompagner vos moments de détente et de
              convivialité.
            </p>

            <div className="mt-9 h-px w-24 bg-[#C6A15B]" />
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-2 border-l-2 border-[#C6A15B]" />

            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/restaurant/restaurant1.webp"
                alt="Espace intérieur du restaurant de Global Hôtel Étena"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -right-3 -top-3 h-20 w-20 border-r-2 border-t-2 border-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* REPAS ET RESTAURATION */}
      <section className="bg-[#F7F8FA] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              Notre univers culinaire
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#06265C] sm:text-4xl">
              Repas et moments de convivialité
            </h2>

            <p className="mt-6 text-base leading-8 text-[#626A78]">
              Découvrez notre espace de restauration et profitez
              d&apos;un cadre agréable pour vos moments à table.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {galleryImages.map((item, index) => (
              <article
                key={item.src}
                className="group overflow-hidden bg-white shadow-[0_8px_35px_rgba(6,38,92,0.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(6,38,92,0.13)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    0{index + 1}
                  </div>
                </div>

                <div className="p-7 lg:p-9">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B28B45]">
                    Global Hôtel Étena
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-[#06265C]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#626A78]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
              L&apos;expérience Étena
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
              Le plaisir de partager un bon moment
            </h2>

            <p className="mt-6 text-base leading-8 text-[#626A78]">
              Parce que l&apos;hospitalité passe aussi par les moments
              de partage, le restaurant complète l&apos;expérience
              proposée par Global Hôtel Étena.
            </p>

            <p className="mt-5 text-base leading-8 text-[#626A78]">
              Nous vous invitons à découvrir notre établissement et
              à contacter notre équipe pour toute demande concernant
              le restaurant.
            </p>

            <a
              href={getWhatsAppUrl(
                "Bonjour, je souhaiterais obtenir davantage d'informations sur le restaurant de Global Hôtel Étena."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#06265C] transition hover:text-[#B28B45]"
            >
              En savoir plus
              <span aria-hidden="true" className="text-xl">
                →
              </span>
            </a>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src="/images/restaurant/restaurant.webp"
              alt="Vue du restaurant de Global Hôtel Étena"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-[#E8EAF0] bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            Global Hôtel Étena · N&apos;Djamena
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
            Venez découvrir notre restaurant
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#626A78]">
            Pour toute information concernant notre espace de restauration,
            notre équipe se tient à votre disposition.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppUrl(
                "Bonjour, je souhaite obtenir des informations sur le restaurant de Global Hôtel Étena."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#06265C] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0B3B78]"
            >
              Nous contacter sur WhatsApp
            </a>

            <Link
              href="/reservation"
              className="inline-flex items-center justify-center border border-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition duration-300 hover:bg-[#C6A15B]/10"
            >
              Réserver un séjour
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
