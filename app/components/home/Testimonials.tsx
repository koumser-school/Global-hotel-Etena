
import Link from "next/link";
import { FaQuoteRight, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    initials: "A. M.",
    context: "Séjour professionnel · 3 nuits",
    comment:
      "Un séjour agréable dans un cadre calme. La propreté des chambres et le confort de l'établissement contribuent à une expérience reposante.",
  },
  {
    initials: "F. D.",
    context: "Séjour en famille · Week-end",
    comment:
      "Une expérience accueillante. Le restaurant et la qualité de l'accueil font partie des éléments que nous avons particulièrement appréciés.",
  },
  {
    initials: "M. N.",
    context: "Séjour · 3 nuits",
    comment:
      "La suite offre un bel espace pour se détendre. Le parking sécurisé est également un avantage appréciable pendant le séjour.",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
      {/* DÉCORATION */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C6A15B]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#06265C]/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* EN-TÊTE */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A88443]">
            L'expérience Global Hôtel Étena
          </span>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#06265C] sm:text-4xl">
            L'hospitalité au cœur de chaque séjour
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C6A15B]" />

          <p className="mt-5 text-sm leading-7 text-[#606978] sm:text-base">
            Le confort, l'accueil et l'attention portée à chaque détail
            participent à faire de votre séjour une expérience agréable.
          </p>
        </div>

        {/* CARTES */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.initials}
              className="group relative flex h-full flex-col rounded-2xl border border-[#E8EAF0] bg-white p-7 shadow-[0_8px_30px_rgba(6,38,92,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(6,38,92,0.10)] sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#06265C] text-sm font-semibold text-white">
                  {testimonial.initials}
                </span>

                <FaQuoteRight className="h-7 w-7 text-[#C6A15B]/60 transition-colors group-hover:text-[#C6A15B]" />
              </div>

              <p className="flex-1 text-sm leading-7 text-[#515B6B]">
                « {testimonial.comment} »
              </p>

              <div className="mt-7 border-t border-[#EEF0F4] pt-5">
                <p className="font-semibold text-[#06265C]">
                  {testimonial.initials}
                </p>

                <p className="mt-1 text-xs text-[#8A929F]">
                  {testimonial.context}
                </p>
              </div>

              <span className="absolute bottom-0 left-7 h-[3px] w-0 rounded-full bg-[#C6A15B] transition-all duration-300 group-hover:w-16 sm:left-8" />
            </article>
          ))}
        </div>

        {/* NOTE DE TRANSPARENCE */}
        <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-5 text-[#8A929F]">
          Présentation illustrative : ces témoignages sont des exemples de
          mise en page et ne constituent pas des avis clients authentifiés.
        </p>

        {/* APPEL À L'ACTION */}
        <div className="mt-10 text-center">
          <Link
            href="/reservation"
            className="group inline-flex items-center gap-3 rounded-md bg-[#06265C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0B3B78]"
          >
            Préparer mon séjour
            <FaArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
