
import Image from "next/image";
import Link from "next/link";

const rooms = [
  {
    image: "/images/chambre/chambre1.webp",
    title: "Chambre VIP",
    category: "Confort et élégance",
    price: "30 000",
    description:
      "Profitez d'un espace confortable et élégant, pensé pour vous offrir un séjour agréable à N'Djamena.",
    features: [
      "Grand lit double",
      "Climatisation",
      "Wi-Fi gratuit",
      "Espace bureau",
    ],
  },
  {
    image: "/images/chambre/chambre2.webp",
    title: "Suite",
    category: "Espace et raffinement",
    price: "40 000",
    description:
      "Découvrez une suite spacieuse avec un espace salon, idéale pour un séjour placé sous le signe du confort.",
    features: [
      "Lit double premium",
      "Salon avec fauteuils",
      "Climatisation",
      "Wi-Fi gratuit",
    ],
  },
];

export function RoomsPreview() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* En-tête de la section */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
              Votre confort au quotidien
            </p>

            <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
              Nos chambres et suites
            </h2>

            <p className="mt-4 leading-7 text-hotel-charcoal/70">
              Découvrez nos espaces de séjour alliant confort,
              élégance et tranquillité au Global Hôtel Étena.
            </p>
          </div>

          <Link
            href="/chambres"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-hotel-blue px-6 py-3 font-semibold text-white transition hover:bg-hotel-blue-light"
          >
            Toutes nos chambres →
          </Link>
        </div>

        {/* Cartes des chambres */}
        <div className="grid gap-8 md:grid-cols-2">
          {rooms.map((room) => (
            <article
              key={room.title}
              className="group overflow-hidden rounded-2xl border border-hotel-silver/50 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-6">
                  <p className="text-sm font-medium uppercase tracking-widest text-white/80">
                    {room.category}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {room.title}
                  </h3>
                </div>
              </div>

              {/* Informations */}
              <div className="p-7">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-hotel-silver/50 pb-5">
                  <div>
                    <p className="text-sm text-hotel-charcoal/60">
                      Tarif par nuit
                    </p>
                    <p className="mt-1 text-3xl font-bold text-hotel-blue">
                      {room.price}
                      <span className="ml-2 text-sm font-semibold text-hotel-charcoal/60">
                        FCFA
                      </span>
                    </p>
                  </div>

                  <span className="rounded-full bg-hotel-cream px-4 py-2 text-xs font-semibold uppercase tracking-wider text-hotel-blue">
                    À partir de
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-hotel-charcoal/70">
                  {room.description}
                </p>

                {/* Prestations */}
                <div className="mt-6">
                  <h4 className="text-sm font-bold text-hotel-blue">
                    Équipements et prestations
                  </h4>

                  <ul className="mt-4 grid grid-cols-2 gap-3">
                    {room.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-hotel-charcoal/75"
                      >
                        <span className="text-hotel-gold">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/chambres"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-hotel-blue px-5 py-3 font-semibold text-white transition hover:bg-hotel-blue-light"
                >
                  Découvrir cette chambre →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-hotel-charcoal/50">
          Tarifs indicatifs par nuit. Disponibilités et conditions à confirmer auprès de l'hôtel.
        </p>
      </div>
    </section>
  );
}
