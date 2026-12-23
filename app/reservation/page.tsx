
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
  const [roomType, setRoomType] = useState("Chambre VIP");
  const [guests, setGuests] = useState("1");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [today, setToday] = useState("");

  // Récupération des dates et du nombre de personnes
  // transmis depuis la page d'accueil.
  useEffect(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");
    const currentDateString = `${year}-${month}-${day}`;

    setToday(currentDateString);

    const params = new URLSearchParams(window.location.search);

    const arrival = params.get("arrival") || "";
    const departure = params.get("departure") || "";
    const selectedGuests = params.get("guests") || "";

    const validDateFormat = /^\d{4}-\d{2}-\d{2}$/;

    if (
      validDateFormat.test(arrival) &&
      arrival >= currentDateString
    ) {
      setCheckIn(arrival);
    }

    if (
      validDateFormat.test(arrival) &&
      validDateFormat.test(departure) &&
      arrival >= currentDateString &&
      departure > arrival
    ) {
      setCheckOut(departure);
    }

    if (["1", "2", "3", "4", "5"].includes(selectedGuests)) {
      setGuests(selectedGuests);
    } else if (
      selectedGuests === "6" ||
      selectedGuests === "6 ou plus"
    ) {
      setGuests("6 ou plus");
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setWhatsappUrl("");

    if (!today) {
      setError("Veuillez patienter quelques instants et réessayer.");
      return;
    }

    if (checkIn < today) {
      setError("La date d'arrivée ne peut pas être dans le passé.");
      return;
    }

    if (checkOut <= checkIn) {
      setError("La date de départ doit être après la date d'arrivée.");
      return;
    }

    const trimmedClientPhone = phone.trim();
    const normalizedClientPhone = trimmedClientPhone.replace(/\D/g, "");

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

    const hotelWhatsappNumber =
      HOTEL_CONFIG.phoneDisplay.replace(/\D/g, "");

    const message = `
Bonjour Global Hôtel Étena,

Je souhaite effectuer une demande de réservation.

Nom complet : ${fullName.trim()}
Téléphone : ${trimmedClientPhone}
E-mail : ${email.trim() || "Non renseigné"}

Date d'arrivée : ${checkIn}
Date de départ : ${checkOut}
Catégorie souhaitée : ${roomType}
Nombre de personnes : ${guests}

Informations complémentaires :
${notes.trim() || "Aucune précision supplémentaire."}

Merci de me communiquer vos disponibilités et de confirmer les modalités de réservation.
    `.trim();

    const url = `https://wa.me/${hotelWhatsappNumber}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-md border border-[#DCE0E8] bg-white px-4 py-3.5 text-sm text-[#242833] outline-none transition placeholder:text-[#9299A5] focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-[#242833]";

  return (
    <main className="bg-white text-[#242833]">
      {/* HERO */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-[#06265C]">
        <Image
          src="/images/chambre/chambre1.webp"
          alt="Chambre de Global Hôtel Étena à N'Djamena"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041A40]/95 via-[#06265C]/80 to-[#06265C]/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D8B978]">
              <span className="h-px w-10 bg-[#D8B978]" />
              Votre séjour commence ici
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Réservez votre séjour
              <span className="block text-[#D8B978]">
                au Global Hôtel Étena
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Préparez votre séjour à N'Djamena. Transmettez-nous
              vos préférences et notre équipe vous accompagnera
              dans votre demande de réservation.
            </p>
          </div>
        </div>
      </section>

      {/* FORMULAIRE ET INFORMATIONS */}
      <section className="px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-3 lg:gap-12">
          {/* FORMULAIRE */}
          <div className="border border-[#E8EAF0] bg-white p-6 shadow-[0_12px_45px_rgba(6,38,92,0.07)] sm:p-9 lg:col-span-2">
            <div className="mb-9">
              <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
                Demande de séjour
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#06265C] sm:text-3xl">
                Informations de réservation
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#626A78]">
                Complétez les informations ci-dessous. Votre demande
                sera préparée dans WhatsApp afin que vous puissiez
                l'envoyer directement à notre équipe.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-9">
              {/* COORDONNÉES */}
              <div>
                <div className="mb-6 flex items-center gap-4 border-b border-[#E8EAF0] pb-4">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    01
                  </span>

                  <h3 className="font-bold text-[#06265C]">
                    Vos coordonnées
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className={labelClass}>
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
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="res-phone" className={labelClass}>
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
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-email" className={labelClass}>
                      Adresse e-mail (facultative)
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="exemple@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* DATES */}
              <div>
                <div className="mb-6 flex items-center gap-4 border-b border-[#E8EAF0] pb-4">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    02
                  </span>

                  <h3 className="font-bold text-[#06265C]">
                    Votre séjour
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-checkin" className={labelClass}>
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
                        setError("");

                        if (checkOut && e.target.value >= checkOut) {
                          setCheckOut("");
                        }
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="res-checkout" className={labelClass}>
                      Date de départ *
                    </label>
                    <input
                      id="res-checkout"
                      type="date"
                      required
                      min={checkIn || today || undefined}
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        setError("");
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* HÉBERGEMENT */}
              <div>
                <div className="mb-6 flex items-center gap-4 border-b border-[#E8EAF0] pb-4">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    03
                  </span>

                  <h3 className="font-bold text-[#06265C]">
                    Hébergement
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-room" className={labelClass}>
                      Catégorie souhaitée *
                    </label>
                    <select
                      id="res-room"
                      required
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="Chambre VIP">Chambre VIP</option>
                      <option value="Suite">Suite</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className={labelClass}>
                      Nombre de personnes
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className={inputClass}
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

                <p className="mt-4 text-xs leading-6 text-[#747D8C]">
                  Les demandes sont soumises à confirmation par notre équipe,
                  selon les disponibilités de l'établissement.
                </p>
              </div>

              {/* INFORMATIONS COMPLÉMENTAIRES */}
              <div>
                <div className="mb-6 flex items-center gap-4 border-b border-[#E8EAF0] pb-4">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#06265C] text-sm font-semibold text-[#D8B978]">
                    04
                  </span>

                  <h3 className="font-bold text-[#06265C]">
                    Informations complémentaires
                  </h3>
                </div>

                <label htmlFor="res-notes" className={labelClass}>
                  Votre message
                </label>

                <textarea
                  id="res-notes"
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Précisez vos besoins particuliers ou votre heure d'arrivée estimée..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* ERREUR */}
              {error && (
                <p
                  role="alert"
                  className="border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                >
                  {error}
                </p>
              )}

              {/* CONFIRMATION */}
              {whatsappUrl && (
                <div
                  role="status"
                  className="border border-green-200 bg-green-50 p-4 text-sm leading-7 text-green-800"
                >
                  Votre demande est prête. Si WhatsApp ne s'est pas ouvert,
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 font-bold underline"
                  >
                    cliquez ici pour continuer.
                  </a>
                  Pensez à appuyer sur Envoyer dans WhatsApp.
                </div>
              )}

              {/* BOUTON */}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center bg-[#06265C] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0B3B78] sm:w-auto"
              >
                Préparer ma demande sur WhatsApp
                <span aria-hidden="true" className="ml-3 text-lg">
                  →
                </span>
              </button>
            </form>
          </div>

          {/* COLONNE LATÉRALE */}
          <aside className="space-y-7">
            {/* CHAMBRE */}
            <div className="overflow-hidden border border-[#E8EAF0] bg-white shadow-[0_8px_30px_rgba(6,38,92,0.06)]">
              <div className="relative aspect-[5/4]">
                <Image
                  src="/images/chambre/chambre1.webp"
                  alt="Chambre VIP de Global Hôtel Étena"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28B45]">
                  Votre confort
                </span>

                <h2 className="mt-3 text-xl font-bold text-[#06265C]">
                  Un séjour agréable à N'Djamena
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#626A78]">
                  Découvrez nos chambres VIP et nos suites et choisissez
                  l'hébergement qui correspond à votre séjour.
                </p>

                <Link
                  href="/chambres"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#06265C] transition hover:text-[#B28B45]"
                >
                  Découvrir nos chambres
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* CONTACT */}
            <div className="border border-[#E8EAF0] bg-[#F7F8FA] p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28B45]">
                Besoin d'aide ?
              </span>

              <h2 className="mt-3 text-2xl font-bold text-[#06265C]">
                Nous sommes à votre écoute
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#626A78]">
                Notre équipe reste disponible pour vous renseigner sur
                les disponibilités et les tarifs de nos chambres.
              </p>

              <a
                href={HOTEL_CONFIG.phoneHref}
                className="mt-7 flex items-center justify-center bg-[#06265C] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#0B3B78]"
              >
                Appeler {HOTEL_CONFIG.phoneDisplay}
              </a>

              <p className="mt-6 border-t border-[#DCE0E8] pt-5 text-sm leading-7 text-[#626A78]">
                {HOTEL_CONFIG.locationLabel}
              </p>
            </div>

            {/* IMAGE */}
            <div className="relative aspect-[5/3] overflow-hidden">
              <Image
                src="/images/hotel/hotel3.webp"
                alt="Global Hôtel Étena à N'Djamena"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#06265C]/15" />
            </div>
          </aside>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-[#E8EAF0] bg-[#F7F8FA] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#B28B45]">
            Global Hôtel Étena · N'Djamena
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#06265C] sm:text-4xl">
            Votre prochain séjour commence ici
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#626A78]">
            Découvrez notre établissement et contactez notre équipe
            pour préparer votre venue.
          </p>

          <Link
            href="/chambres"
            className="mt-9 inline-flex items-center justify-center bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#06265C] transition hover:bg-[#D8B978]"
          >
            Découvrir nos chambres
          </Link>
        </div>
      </section>
    </main>
  );
}
