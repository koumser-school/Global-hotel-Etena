
const advantages = [
  {
    number: "01",
    title: "Un cadre accueillant",
    description:
      "Un établissement pensé pour recevoir les visiteurs dans un environnement agréable.",
  },
  {
    number: "02",
    title: "Des espaces de conférence",
    description:
      "Des salles dédiées aux réunions, séminaires et rencontres professionnelles.",
  },
  {
    number: "03",
    title: "Un espace de restauration",
    description:
      "Un restaurant pour accompagner vos moments de détente et de convivialité.",
  },
  {
    number: "04",
    title: "Une localisation à N'Djamena",
    description:
      "Retrouvez notre établissement à Étena, à droite après le péage.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-hotel-cream px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
            L'expérience Global Hôtel Étena
          </p>

          <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
            Pourquoi nous choisir ?
          </h2>

          <p className="mt-5 leading-7 text-hotel-charcoal/70">
            Découvrez les atouts de notre établissement et profitez
            d'un cadre adapté à vos séjours et à vos événements.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage) => (
            <article
              key={advantage.number}
              className="rounded-xl border border-hotel-silver/60 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="font-serif text-4xl font-bold text-hotel-silver">
                {advantage.number}
              </span>

              <h3 className="mt-5 text-lg font-bold text-hotel-blue">
                {advantage.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-hotel-charcoal/70">
                {advantage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
