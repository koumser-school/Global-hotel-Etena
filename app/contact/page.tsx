
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { SiGooglemaps } from "react-icons/si";

import { HOTEL_CONFIG } from "@/app/config/hotel";

/* =====================================================
   CONFIGURATION DES CONTACTS
===================================================== */

const facebookUrl =
  "https://www.facebook.com/profile.php?id=61586310646591";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Global+Hotel+Etena+N%27Djamena+Tchad";

const mapAddress =
  "Global Hôtel Étena, Étena, N'Djamena, Tchad";

const whatsappNumber =
  HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

/* =====================================================
   PAGE CONTACT
===================================================== */

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Demande d'information");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* =====================================================
     ENVOI DU FORMULAIRE VERS WHATSAPP
  ===================================================== */

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    const cleanPhone = phone.replace(/[\s().-]/g, "");

    if (!/^\+?[0-9]{8,15}$/.test(cleanPhone)) {
      setError("Veuillez saisir un numéro de téléphone valide.");
      return;
    }

    const whatsappMessage = `
Bonjour Global Hôtel Étena,

Je vous contacte depuis votre site web.

Nom : ${fullName}
Téléphone : ${phone}
E-mail : ${email || "Non renseigné"}
Sujet : ${subject}

Message :
${message}
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="bg-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden">

        <Image
          src="/images/hotel/hotel3.jpg"
          alt="Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06265C]/75" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#C6A15B]">
            Global Hôtel Étena
          </p>

          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Contactez-nous
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Une question, une demande de réservation ou besoin
            d'informations ? Notre équipe est à votre disposition
            pour vous accompagner.
          </p>

        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="px-6 py-16">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Restons en contact
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C] md:text-4xl">
            Nous sommes à votre écoute
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            L'équipe de Global Hôtel Étena reste disponible pour
            répondre à vos questions concernant votre séjour,
            nos chambres, notre restaurant et nos espaces
            de réception.
          </p>

        </div>

      </section>

      {/* =====================================================
          COORDONNEES ET FORMULAIRE
      ===================================================== */}

      <section className="bg-[#F7F8FA] px-6 py-20">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">

          {/* COLONNE GAUCHE : INFORMATIONS */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Nos coordonnées
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C]">
              Parlons de votre projet
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Pour toute demande, vous pouvez nous joindre
              directement par téléphone ou WhatsApp, ou
              nous rendre visite à notre établissement.
            </p>

            <div className="mt-9 space-y-5">

              {/* TELEPHONE */}

              <a
                href={HOTEL_CONFIG.phoneHref}
                className="group flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#C6A15B] hover:shadow-md"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#06265C]">
                  <FaPhoneAlt className="text-2xl text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-[#06265C]">
                    Téléphone
                  </h3>

                  <p className="mt-1 text-gray-600">
                    {HOTEL_CONFIG.phoneDisplay}
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#06265C]">
                    Appeler maintenant →
                  </span>
                </div>

              </a>

              {/* WHATSAPP */}

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#25D366]/50 hover:shadow-md"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#25D366]">
                  <FaWhatsapp className="text-3xl text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-[#06265C]">
                    WhatsApp
                  </h3>

                  <p className="mt-1 text-gray-600">
                    Échangez directement avec notre équipe.
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#25D366]">
                    Nous écrire →
                  </span>
                </div>

              </a>

              {/* ADRESSE */}

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#C6A15B] hover:shadow-md"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#06265C]">
                  <FaMapMarkerAlt className="text-2xl text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-[#06265C]">
                    Notre adresse
                  </h3>

                  <p className="mt-1 text-gray-600">
                    {HOTEL_CONFIG.locationLabel}
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#06265C]">
                    Voir notre emplacement →
                  </span>
                </div>

              </a>

            </div>

            {/* IMAGE HOTEL */}

            <div className="relative mt-8 h-[280px] overflow-hidden rounded-2xl">

              <Image
                src="/images/hotel/hotel2.jpg"
                alt="Vue de Global Hôtel Étena"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-500 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#06265C]/70 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6">

                <p className="font-serif text-2xl font-bold text-white">
                  Global Hôtel Étena
                </p>

                <p className="mt-2 text-sm text-white/85">
                  Hospitalité, confort et accueil à N'Djamena.
                </p>

              </div>

            </div>

          </div>

          {/* COLONNE DROITE : FORMULAIRE */}

          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-9">

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Écrivez-nous
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C]">
              Envoyez votre message
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Remplissez le formulaire ci-dessous. Votre message
              sera préparé et transmis sur WhatsApp.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              {/* NOM */}

              <div>

                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-[#242833]"
                >
                  Nom complet *
                </label>

                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Votre nom complet"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-[#06265C] focus:ring-2 focus:ring-[#06265C]/10"
                />

              </div>

              {/* TELEPHONE */}

              <div>

                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-[#242833]"
                >
                  Téléphone *
                </label>

                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+235 XX XX XX XX"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-[#06265C] focus:ring-2 focus:ring-[#06265C]/10"
                />

              </div>

              {/* EMAIL */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#242833]"
                >
                  Adresse e-mail (facultatif)
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="exemple@email.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-[#06265C] focus:ring-2 focus:ring-[#06265C]/10"
                />

              </div>

              {/* SUJET */}

              <div>

                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-[#242833]"
                >
                  Sujet de votre demande
                </label>

                <select
                  id="subject"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-[#06265C] focus:ring-2 focus:ring-[#06265C]/10"
                >

                  <option>Demande d'information</option>
                  <option>Réservation de chambre</option>
                  <option>Restaurant</option>
                  <option>Organisation d'événement</option>
                  <option>Autre demande</option>

                </select>

              </div>

              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#242833]"
                >
                  Votre message *
                </label>

                <textarea
                  id="message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Écrivez votre message ici..."
                  rows={5}
                  required
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-[#06265C] focus:ring-2 focus:ring-[#06265C]/10"
                />

              </div>

              {/* ERREUR */}

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              {/* BOUTON ENVOI */}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#06265C] px-6 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
              >
                <FaWhatsapp className="text-xl" />
                Envoyer sur WhatsApp
              </button>

              <p className="text-center text-xs leading-6 text-gray-500">
                En cliquant sur ce bouton, WhatsApp s'ouvrira
                avec votre message prérempli.
              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================================
          LOCALISATION ET RESEAUX SOCIAUX
      ===================================================== */}

      <section className="bg-[#F7F8FA] px-6 py-20">

        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-2">

          {/* COLONNE GAUCHE : LOCALISATION */}

          <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm md:p-8">

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Nous trouver
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C]">
              Notre localisation
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Retrouvez Global Hôtel Étena dans le quartier Étena,
              à droite après le péage, à N'Djamena.
            </p>

            {/* CARTE GOOGLE MAPS */}

            <div className="mt-6 min-h-[300px] flex-1 overflow-hidden rounded-xl border border-gray-200">

              <iframe
                title="Localisation de Global Hôtel Étena"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  mapAddress
                )}&output=embed`}
                width="100%"
                height="100%"
                className="min-h-[300px] w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>

            {/* BOUTON GOOGLE MAPS */}

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-3 rounded-lg bg-[#06265C] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              <SiGooglemaps className="text-2xl" />
              Voir notre emplacement sur Google Maps
            </a>

          </div>

          {/* COLONNE DROITE : RESEAUX SOCIAUX */}

          <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm md:p-8">

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
              Suivez-nous
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#06265C]">
              Retrouvez-nous sur les réseaux sociaux
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Suivez les actualités, les nouveautés et les activités
              de Global Hôtel Étena.
            </p>

            <div className="mt-8 flex flex-1 flex-col justify-center gap-5">

              {/* FACEBOOK */}

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiter Facebook Global Hôtel Étena"
                className="group flex items-center gap-5 rounded-xl border border-gray-200 p-5 transition hover:border-[#1877F2]/40 hover:shadow-md"
              >

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#1877F2]">
                  <FaFacebookF className="text-3xl text-white" />
                </div>

                <div>

                  <h3 className="font-bold text-[#06265C]">
                    Facebook
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Retrouvez notre page officielle.
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#1877F2]">
                    Visiter notre page →
                  </span>

                </div>

              </a>

              {/* INSTAGRAM */}

              <div className="flex items-center gap-5 rounded-xl border border-gray-200 p-5">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FEDA75] via-[#DD2A7B] to-[#8134AF]">
                  <FaInstagram className="text-3xl text-white" />
                </div>

                <div>

                  <h3 className="font-bold text-[#06265C]">
                    Instagram
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Retrouvez prochainement notre compte Instagram.
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-gray-400">
                    Compte à renseigner
                  </span>

                </div>

              </div>

              {/* WHATSAPP */}

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter Global Hôtel Étena sur WhatsApp"
                className="group flex items-center gap-5 rounded-xl border border-gray-200 p-5 transition hover:border-[#25D366]/50 hover:shadow-md"
              >

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#25D366]">
                  <FaWhatsapp className="text-3xl text-white" />
                </div>

                <div>

                  <h3 className="font-bold text-[#06265C]">
                    WhatsApp
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Échangez directement avec notre équipe.
                  </p>

                  <span className="mt-2 inline-block text-sm font-semibold text-[#25D366]">
                    Nous écrire →
                  </span>

                </div>

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CTA FINAL
      ===================================================== */}

      <section className="bg-white px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
            Global Hôtel Étena
          </p>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#06265C] md:text-4xl">
            Nous serons ravis de vous accueillir
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
            Préparez votre prochain séjour à N'Djamena.
            Contactez notre équipe pour obtenir des informations
            et organiser votre visite.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/reservation"
              className="rounded-lg bg-[#06265C] px-8 py-4 font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Réserver maintenant
            </Link>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-lg border border-[#06265C]/30 px-8 py-4 font-semibold text-[#06265C] transition hover:bg-[#06265C] hover:text-white"
            >
              <FaWhatsapp className="text-xl" />
              Contacter sur WhatsApp
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
