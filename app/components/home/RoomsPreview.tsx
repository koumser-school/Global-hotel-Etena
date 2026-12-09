
import Image from "next/image";
import Link from "next/link";

const rooms = [
  {
    image: "/images/chambre/chambre1.jpg",
    title: "Un espace de repos",
    description:
      "Découvrez un espace accueillant pour profiter de votre séjour.",
  },
  {
    image: "/images/chambre/chambre2.jpg",
    title: "Confort et détente",
    description:
      "Un cadre agréable pour vos moments de repos.",
  },
  {
    image: "/images/chambre/chambre3.jpg",
    title: "Votre séjour à N'Djamena",
    description:
      "Découvrez les espaces de séjour du Global Hôtel Étena.",
  },
];

export function RoomsPreview() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
              Votre confort au quotidien
            </p>

            <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
              Découvrez nos chambres
            </h2>

            <p className="mt-4 leading-7 text-hotel-charcoal/70">
              Découvrez les espaces de séjour du Global Hôtel Étena
              et préparez votre prochaine visite.
            </p>
          </div>

          <Link
            href="/chambres"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-hotel-blue px-6 py-3 font-semibold text-white transition hover:bg-hotel-blue-light"
          >
            Toutes nos chambres →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {rooms.map((room) => (
            <article
              key={room.image}
              className="group overflow-hidden rounded-xl bg-hotel-cream shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-hotel-blue">
                  {room.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-hotel-charcoal/70">
                  {room.description}
                </p>

                <Link
                  href="/chambres"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-hotel-blue hover:text-hotel-blue-light"
                >
                  Découvrir →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
