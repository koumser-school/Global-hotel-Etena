
const testimonials = [
  {
    initials: "A. M.",
    context: "Séjour d'affaires · 3 nuits",
    comment:
      "Un établissement agréable, avec des chambres propres et un environnement calme. Une expérience appréciable lors de mon séjour professionnel.",
  },
  {
    initials: "F. D.",
    context: "Week-end en famille",
    comment:
      "Un accueil chaleureux et un restaurant convivial. Un cadre agréable pour profiter d'un séjour en famille.",
  },
  {
    initials: "M. N.",
    context: "Séjour de 3 nuits",
    comment:
      "Une suite spacieuse, un parking sécurisé et un cadre confortable. Une adresse intéressante pour séjourner à N'Djamena.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hotel-blue-light">
            L'expérience de nos visiteurs
          </p>

          <h2 className="font-serif text-3xl font-bold text-hotel-blue sm:text-4xl">
            Ils parlent de leur séjour
          </h2>

          <p className="mt-5 leading-7 text-hotel-charcoal/70">
            Découvrez quelques exemples de retours présentés
            dans notre prototype.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.initials}
              className="rounded-2xl border border-hotel-silver/50 bg-hotel-cream p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-hotel-blue text-sm font-bold text-white">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="font-bold text-hotel-blue">
                    {testimonial.initials}
                  </h3>
                  <p className="text-xs text-hotel-charcoal/60">
                    {testimonial.context}
                  </p>
                </div>
              </div>

              <div className="mt-6 text-2xl text-hotel-gold" aria-hidden="true">
                “
              </div>

              <p className="text-sm leading-7 text-hotel-charcoal/75">
                {testimonial.comment}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-hotel-charcoal/50">
          Présentation illustrative — témoignages à valider par la direction.
        </p>
      </div>
    </section>
  );
}
