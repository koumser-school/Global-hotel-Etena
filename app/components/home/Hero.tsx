
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


const slides = [
  {
    image: "/images/hotel/hotel.webp",
    alt: "Façade de Global Hôtel Étena",
  },
  {
    image: "/images/hotel/hotel1.webp",
    alt: "Autre vue de Global Hôtel Étena",
  },
  {
    image: "/images/chambre/chambre1.webp",
    alt: "Chambre de Global Hôtel Étena",
  },
  {
    image: "/images/chambre/chambre2.webp",
    alt: "Autre chambre de Global Hôtel Étena",
  },
  {
    image: "/images/restaurant/restaurant1.webp",
    alt: "Restaurant de Global Hôtel Étena",
  },
  {
    image: "/images/restaurant/restaurant2.webp",
    alt: "Autre vue du restaurant de Global Hôtel Étena",
  },
  {
    image: "/images/conferences/salle-conferences1.webp",
    alt: "Salle de conférence de Global Hôtel Étena",
  },
  {
    image: "/images/conferences/salle-conference2.webp",
    alt: "Autre salle de conférence de Global Hôtel Étena",
  },
];

const SLIDE_DURATION = 6000;

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Défilement automatique toutes les 6 secondes
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, []);

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-hotel-blue sm:min-h-[740px]"
      aria-label="Présentation de Global Hôtel Étena"
    >
      {/* Images du diaporama */}
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            quality={85}
            className={`object-cover object-center ${
              activeSlide === index ? "animate-hero-zoom" : "scale-100"
            }`}
          />
        </div>
      ))}

      {/* Voile cinématographique */}
      <div className="absolute inset-0 bg-gradient-to-r from-hotel-blue/95 via-hotel-blue/75 to-hotel-blue/35" />
      <div className="absolute inset-0 bg-black/10" />

      {/* Contenu fixe */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-12 bg-hotel-gold" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-hotel-gold sm:text-sm">
              Global Hôtel Étena · N'Djamena
            </p>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            L'élégance du confort,
            <span className="mt-2 block text-hotel-gold">
              l'excellence de l'accueil.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
            Découvrez un lieu où hospitalité, confort et sérénité
            se rencontrent au cœur d'Étena, à N'Djamena.
            Toute notre équipe vous accueille pour un séjour agréable.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/reservation"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-hotel-gold px-8 py-4 text-sm font-bold text-hotel-blue transition duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Réserver mon séjour
              <span className="ml-3 text-lg" aria-hidden="true">
                →
              </span>
            </Link>

            <Link
              href="/chambres"
              className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/70 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white hover:text-hotel-blue"
            >
              Découvrir nos chambres
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-white/20 pt-6">
            <span className="text-2xl font-serif text-hotel-gold">✦</span>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/75">
              Hospitalité · Confort · Accueil
            </p>
          </div>
        </div>
      </div>

      {/* Commandes du diaporama */}
      <div className="absolute bottom-8 right-6 z-20 flex items-center gap-4 sm:right-12">
        <span className="text-sm font-semibold tabular-nums text-white">
          0{activeSlide + 1}
          <span className="mx-2 text-white/50">/</span>
          0{slides.length}
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Photo précédente"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-hotel-gold hover:text-hotel-blue"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Photo suivante"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-hotel-gold hover:text-hotel-blue"
          >
            →
          </button>
        </div>
      </div>

      {/* Indicateurs de progression */}
      <div className="absolute bottom-11 left-6 z-20 flex w-40 gap-2 sm:left-12 sm:w-56">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Afficher la photo ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className="group relative h-1 flex-1 overflow-hidden rounded-full bg-white/40"
          >
            <span
              key={`${index}-${activeSlide}`}
              className={`absolute inset-y-0 left-0 rounded-full bg-hotel-gold ${
                activeSlide === index
                  ? "animate-hero-progress"
                  : index < activeSlide
                    ? "w-full"
                    : "w-0"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
