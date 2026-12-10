
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export default function ReservationPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomType, setRoomType] = useState("Chambre Standard");
  const [guests, setGuests] = useState("1");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Obtenir la date actuelle au format YYYY-MM-DD
  const currentDate = new Date();

  const today = new Date(
    currentDate.getTime() -
      currentDate.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 10);

  // Traitement du formulaire
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setWhatsappUrl("");

    // Vérification de la date d'arrivée
    if (checkIn < today) {
      setError(
        "La date d'arrivée ne peut pas être dans le passé."
      );
      return;
    }

    // Vérification de la date de départ
    if (checkOut <= checkIn) {
      setError(
        "La date de départ doit être après la date d'arrivée."
      );
      return;
    }

    // Nettoyer le numéro pour effectuer les vérifications
    const trimmedClientPhone = phone.trim();
    const normalizedClientPhone =
      trimmedClientPhone.replace(/\D/g, "");

    // Vérifier le format international du numéro
    const hasValidPhoneFormat =
      /^\+[1-9][0-9\s().-]*$/.test(trimmedClientPhone);

    if (
      !hasValidPhoneFormat ||
      normalizedClientPhone.length < 8 ||
      normalizedClientPhone.length > 15
    ) {
      setError(
        "Veuillez saisir un numéro valide au format international, par exemple +235 65 85 58 39."
      );
      return;
    }

    // Numéro du client à afficher dans le message
    const clientPhone = trimmedClientPhone;

    // Numéro WhatsApp de destination de l'hôtel
    const hotelWhatsappNumber =
      HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

    // Création du message WhatsApp
    const message = `
Bonjour Global Hôtel Étena,

Je souhaite effectuer une demande de réservation.

Nom complet : ${fullName}
Téléphone : ${clientPhone}
E-mail : ${email || "Non renseigné"}
Date d'arrivée : ${checkIn}
Date de départ : ${checkOut}
Catégorie : ${roomType}
Nombre de personnes : ${guests}

Précisions :
${notes || "Aucune précision supplémentaire."}

Merci de me communiquer vos disponibilités et vos tarifs.
    `.trim();

    // Création du lien WhatsApp
    const url = `https://wa.me/${hotelWhatsappNumber}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);

    // Ouverture de WhatsApp
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="bg-hotel-cream text-hotel-charcoal">

      {/* Bannière */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-hotel-blue">

        <Image
          src="/images/chambre/chambre1.jpg"
          alt="Chambre du Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-hotel-blue/80" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-hotel-silver">
            Votre séjour commence ici
          </p>

          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Réservez votre séjour
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            Préparez votre séjour au Global Hôtel Étena.
            Transmettez-nous vos préférences et notre équipe
            vous accompagnera dans votre demande.
          </p>

        </div>
      </section>

      {/* Contenu principal */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-3">

        {/* Formulaire */}
        <div className="rounded-2xl border border-hotel-silver/50 bg-white p-6 shadow-lg sm:p-9 lg:col-span-2">

          <div className="mb-8">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-hotel-blue-light">
              Demande de séjour
            </p>

            <h2 className="mt-2 font-serif text-2xl font-bold text-hotel-blue sm:text-3xl">
              Informations de réservation
            </h2>

            <p className="mt-3 text-sm leading-7 text-hotel-charcoal/70">
              Remplissez les informations ci-dessous. Votre demande
              sera préparée dans WhatsApp pour être envoyée à notre équipe.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* 01. Informations personnelles */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                01. Vos coordonnées
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Nom complet */}
                <div>

                  <label
                    htmlFor="res-name"
                    className="mb-2 block text-sm font-medium"
                  >
                    Nom complet *
                  </label>

                  <input
                    id="res-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom complet"
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none transition focus:border-hotel-blue focus:ring-2 focus:ring-hotel-blue/10"
                  />

                </div>

                {/* Téléphone */}
                <div>

                  <label
                    htmlFor="res-phone"
                    className="mb-2 block text-sm font-medium"
                  >
                    Numéro de téléphone *
                  </label>

                  <input
                    id="res-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+235 65 85 58 39"
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none transition focus:border-hotel-blue focus:ring-2 focus:ring-hotel-blue/10"
                  />

                </div>

                {/* E-mail */}
                <div>

                  <label
                    htmlFor="res-email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Adresse e-mail (facultative)
                  </label>

                  <input
                    id="res-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@email.com"
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none transition focus:border-hotel-blue focus:ring-2 focus:ring-hotel-blue/10"
                  />

                </div>

              </div>
            </div>

            {/* 02. Dates du séjour */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                02. Votre séjour
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Date d'arrivée */}
                <div>

                  <label
                    htmlFor="res-checkin"
                    className="mb-2 block text-sm font-medium"
                  >
                    Date d'arrivée *
                  </label>

                  <input
                    id="res-checkin"
                    type="date"
                    required
                    min={today}
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);

                      if (
                        checkOut &&
                        e.target.value >= checkOut
                      ) {
                        setCheckOut("");
                      }
                    }}
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
                  />

                </div>

                {/* Date de départ */}
                <div>

                  <label
                    htmlFor="res-checkout"
                    className="mb-2 block text-sm font-medium"
                  >
                    Date de départ *
                  </label>

                  <input
                    id="res-checkout"
                    type="date"
                    required
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
                  />

                </div>

              </div>
            </div>

            {/* 03. Hébergement */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                03. Hébergement
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Catégorie de chambre */}
                <div>

                  <label
                    htmlFor="res-room"
                    className="mb-2 block text-sm font-medium"
                  >
                    Catégorie souhaitée
                  </label>

                  <select
                    id="res-room"
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
                  >
                    <option>Chambre Standard</option>
                    <option>Chambre Confort</option>
                    <option>Suite / Espace Famille</option>
                  </select>

                </div>

                {/* Nombre de personnes */}
                <div>

                  <label
                    htmlFor="res-guests"
                    className="mb-2 block text-sm font-medium"
                  >
                    Nombre de personnes
                  </label>

                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
                  >
                    <option value="1">1 personne</option>
                    <option value="2">2 personnes</option>
                    <option value="3">3 personnes</option>
                    <option value="4">4 personnes</option>
                    <option value="5">5 personnes</option>
                    <option value="6 ou plus">6 personnes ou plus</option>
                  </select>

                </div>

              </div>
            </div>

            {/* 04. Informations complémentaires */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                04. Informations complémentaires
              </h3>

              <label
                htmlFor="res-notes"
                className="mb-2 block text-sm font-medium"
              >
                Votre message
              </label>

              <textarea
                id="res-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Précisez vos besoins particuliers ou votre heure d'arrivée estimée..."
                className="w-full resize-y rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
              />

            </div>

            {/* Message d'erreur */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {/* Confirmation de préparation WhatsApp */}
            {whatsappUrl && (
              <div
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
              >
                Votre demande est prête. Si WhatsApp ne s'est pas ouvert,

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 font-bold underline"
                >
                  cliquez ici pour envoyer votre demande.
                </a>

                Pensez à appuyer sur Envoyer dans WhatsApp.
              </div>
            )}

            {/* Bouton d'envoi */}
            <button
              type="submit"
              className="w-full rounded-lg bg-hotel-blue px-6 py-4 font-semibold text-white shadow-md transition hover:bg-hotel-blue-light sm:w-auto"
            >
              Préparer ma demande sur WhatsApp →
            </button>

          </form>
        </div>

        {/* Informations latérales */}
        <aside className="space-y-6">

          {/* Carte chambre */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

            <div className="relative h-56">

              <Image
                src="/images/chambre/chambre1.jpg"
                alt="Chambre du Global Hôtel Étena"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />

            </div>

            <div className="p-6">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-hotel-blue-light">
                Votre confort
              </p>

              <h2 className="mt-2 font-serif text-xl font-bold text-hotel-blue">
                Un séjour agréable à N'Djamena
              </h2>

              <p className="mt-3 text-sm leading-7 text-hotel-charcoal/70">
                Découvrez nos espaces et transmettez-nous votre demande
                pour préparer votre prochain séjour.
              </p>

              <Link
                href="/chambres"
                className="mt-5 inline-flex font-semibold text-hotel-blue hover:text-hotel-blue-light"
              >
                Découvrir les chambres →
              </Link>

            </div>
          </div>

          {/* Contact direct */}
          <div className="rounded-2xl bg-hotel-blue p-6 text-white shadow-lg">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hotel-silver">
              Besoin d'aide ?
            </p>

            <h2 className="mt-3 font-serif text-2xl font-bold">
              Réservation directe
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/80">
              Notre équipe reste disponible pour vous renseigner
              sur les disponibilités et les tarifs.
            </p>

            <a
              href={HOTEL_CONFIG.phoneHref}
              className="mt-6 block rounded-lg bg-hotel-silver px-5 py-3 text-center font-bold text-hotel-blue transition hover:bg-white"
            >
              Appeler {HOTEL_CONFIG.phoneDisplay}
            </a>

            <p className="mt-5 border-t border-white/20 pt-4 text-sm leading-6 text-white/70">
              {HOTEL_CONFIG.locationLabel}
            </p>

          </div>
        </aside>
      </section>
    </main>
  );
}
