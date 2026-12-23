
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Notre hôtel",
    description:
      "Découvrez un cadre accueillant et un environnement agréable pour votre séjour à N'Djamena.",
    image: "/images/hotel/hotel3.webp",
    link: "/a-propos",
  },
  {
    title: "Salles de conférences",
    description:
      "Des espaces adaptés à vos réunions, séminaires et événements professionnels.",
    image: "/images/conferences/salle-conference2.webp",
    link: "/conferences",
  },
  {
    title: "Restaurant",
    description:
      "Profitez d'un espace de restauration convivial pour vos moments de détente.",
    image: "/images/restaurant/restaurant2.webp",
    link: "/restaurant",
  },
  {
    title: "Hébergement",
    description:
      "Découvrez nos chambres et profitez d'un cadre confortable pendant votre séjour.",
    image: "/images/chambre/chambre1.webp",
    link: "/chambres",
  },
];

export function Services() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
            Découvrez nos prestations
          </p>

          <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
            Nos services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-hotel-charcoal/70">
            Le Global Hôtel Étena vous accueille dans un cadre pensé
            pour votre confort, vos événements et vos moments de détente.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-xl bg-hotel-cream shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-hotel-blue">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-hotel-charcoal/70">
                  {service.description}
                </p>

                <Link
                  href={service.link}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-hotel-blue transition hover:text-hotel-blue-light"
                >
                  En savoir plus
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
