
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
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
  const [today, setToday] = useState("");

  // Calcul de la date actuelle après le chargement du composant
  useEffect(() => {
    const currentDate = new Date();

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    setToday(`${year}-${month}-${day}`);
  }, []);

  // Traitement du formulaire
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setWhatsappUrl("");

    // Vérifier que la date actuelle est disponible
    if (!today) {
      setError("Veuillez patienter quelques instants et réessayer.");
      return;
    }

    // Vérifier la date d'arrivée
    if (checkIn < today) {
      setError(
        "La date d'arrivée ne peut pas être dans le passé."
      );
      return;
    }

    // Vérifier la date de départ
    if (checkOut <= checkIn) {
      setError(
        "La date de départ doit être après la date d'arrivée."
      );
      return;
    }

    // Vérifier le numéro de téléphone
    const trimmedClientPhone = phone.trim();
    const normalizedClientPhone =
      trimmedClientPhone.replace(/\D/g, "");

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

    // Numéro WhatsApp de l'hôtel
    const hotelWhatsappNumber =
      HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

    // Préparer le message
    const message = `
Bonjour Global Hôtel Étena,

Je souhaite effectuer une demande de réservation.

Nom complet : ${fullName}
Téléphone : ${trimmedClientPhone}
E-mail : ${email || "Non renseigné"}
Date d'arrivée : ${checkIn}
Date de départ : ${checkOut}
Catégorie : ${roomType}
Nombre de personnes : ${guests}

Précisions :
${notes || "Aucune précision supplémentaire."}

Merci de me communiquer vos disponibilités et vos tarifs.
    `.trim();

    const url = `https://wa.me/${hotelWhatsappNumber}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="bg-hotel-cream text-hotel-charcoal">

      {/* BANNIÈRE PRINCIPALE */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-hotel-blue">

        <Image
          src="/images/chambre/chambre1.jpg"
          alt="Chambre du Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06265C]/65" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Votre séjour commence ici
          </p>

          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Réservez votre séjour
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
            Préparez votre séjour au Global Hôtel Étena.
            Transmettez-nous vos préférences et notre équipe
            vous accompagnera dans votre demande.
          </p>

        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <section className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 py-16 lg:grid-cols-3">

        {/* FORMULAIRE DE RÉSERVATION */}
        <div className="rounded-2xl border border-hotel-silver/50 bg-white p-6 shadow-lg sm:p-9 lg:col-span-2">

          <div className="mb-8">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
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

            {/* 01. COORDONNÉES */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                01. Vos coordonnées
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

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

            {/* 02. DATES DU SÉJOUR */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                02. Votre séjour
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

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
                    min={today || undefined}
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
                    min={checkIn || today || undefined}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-lg border border-hotel-silver bg-hotel-cream/50 px-4 py-3 text-sm outline-none focus:border-hotel-blue"
                  />
                </div>

              </div>
            </div>

            {/* 03. HÉBERGEMENT */}
            <div>

              <h3 className="mb-4 border-b border-hotel-silver/50 pb-3 font-semibold text-hotel-blue">
                03. Hébergement
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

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

            {/* 04. INFORMATIONS COMPLÉMENTAIRES */}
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

            {/* ERREUR */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {/* CONFIRMATION WHATSAPP */}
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

            {/* BOUTON D'ENVOI */}
            <button
              type="submit"
              className="w-full rounded-md bg-[#06265C] px-6 py-4 font-semibold text-white shadow-md transition hover:bg-[#0B3B78] sm:w-auto"
            >
              Préparer ma demande sur WhatsApp →
            </button>

          </form>
        </div>

        {/* COLONNE DROITE */}
        <aside className="flex flex-col gap-6 lg:min-h-0">

          {/* CARTE CHAMBRE */}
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

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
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
                className="mt-5 inline-flex font-semibold text-hotel-blue transition hover:text-hotel-blue-light"
              >
                Découvrir les chambres →
              </Link>

            </div>
          </div>

          {/* BESOIN D'AIDE */}
          <div className="rounded-2xl border border-hotel-silver/50 bg-[#F7F8FA] p-6 shadow-lg">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
              Besoin d'aide ?
            </p>

            <h2 className="mt-3 font-serif text-2xl font-bold text-[#06265C]">
              Réservation directe
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Notre équipe reste disponible pour vous renseigner
              sur les disponibilités et les tarifs.
            </p>

            <a
              href={HOTEL_CONFIG.phoneHref}
              className="mt-6 block rounded-md bg-[#06265C] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#0B3B78]"
            >
              Appeler {HOTEL_CONFIG.phoneDisplay}
            </a>

            <p className="mt-5 border-t border-hotel-silver pt-4 text-sm leading-6 text-gray-600">
              {HOTEL_CONFIG.locationLabel}
            </p>

          </div>

          {/* IMAGE COMPLÉMENTAIRE */}
          <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-hotel-silver/50 bg-white shadow-lg">

            <Image
              src="/images/hotel/hotel3.jpg"
              alt="Vue de Global Hôtel Étena à N'Djamena"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-[#06265C]/10" />

          </div>

        </aside>
      </section>

    </main>
  );
}
