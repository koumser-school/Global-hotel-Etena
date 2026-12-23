
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  {
    src: "/images/gallerie/galerie.webp",
    alt: "Vue de l'établissement Global Hôtel Étena",
    title: "Notre établissement",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/gallerie/galerie1.webp",
    alt: "Espace intérieur de l'hôtel",
    title: "Nos espaces",
    className: "",
  },
  {
    src: "/images/gallerie/galerie3.webp",
    alt: "Découverte du Global Hôtel Étena",
    title: "Notre cadre",
    className: "",
  },
  {
    src: "/images/gallerie/galerie4.webp",
    alt: "Un aperçu de l'hôtel",
    title: "Votre séjour",
    className: "",
  },

  {
    src: "/images/gallerie/galerie5.webp",
    alt: "Un autre espace du Global Hôtel Étena",
    title: "Notre hospitalité",
    className: "",
 },

];

export function GalleryPreview() {
  return (
    <section className="bg-hotel-cream px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
              En images
            </p>

            <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
              Découvrez notre établissement
            </h2>

            <p className="mt-4 leading-7 text-hotel-charcoal/70">
              Explorez les espaces du Global Hôtel Étena et découvrez
              le cadre qui vous accueille à N'Djamena.
            </p>
          </div>

          <Link
            href="/galerie"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-hotel-blue px-6 py-3 font-semibold text-white transition hover:bg-hotel-blue-light"
          >
            Voir toute la galerie →
          </Link>
        </div>

        <div className="grid auto-rows-[220px] gap-5 sm:grid-cols-2 md:grid-cols-4">
          {galleryImages.map((item) => (
            <article
              key={item.src}
              className={`group relative overflow-hidden rounded-xl ${item.className}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-hotel-blue/80 via-transparent to-transparent" />

              <h3 className="absolute bottom-5 left-5 font-serif text-xl font-semibold text-white">
                {item.title}
              </h3>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
