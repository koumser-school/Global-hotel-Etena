"use client";

import { useState, type FormEvent } from "react";
import { HOTEL_CONFIG } from "@/app/config/hotel";

export default function ReservationPage() {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomType, setRoomType] = useState("Chambre Standard");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-hotel-cream text-hotel-charcoal">
      <section className="border-b border-hotel-gold/25 bg-hotel-green text-hotel-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-hotel-gold">
            Réservation
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Demande de réservation — {HOTEL_CONFIG.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-hotel-cream/90 sm:text-base">
            Transmettez vos dates souhaitées et vos préférences pour votre séjour à{" "}
            {HOTEL_CONFIG.locationLabel}.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3">
        <div className="rounded-lg border border-hotel-charcoal/10 bg-hotel-white p-6 shadow-xs lg:col-span-2">
          <h2 className="text-lg font-semibold text-hotel-green">
            Formulaire de demande
          </h2>
          <p className="mt-1 text-sm text-hotel-charcoal/75">
            Les disponibilités et tarifs définitifs sont confirmés directement avec
            l&apos;établissement.
          </p>

          {submitted && (
            <div
              role="status"
              className="mt-4 rounded border border-hotel-green/30 bg-hotel-cream p-4 text-sm text-hotel-green"
            >
              Votre demande de réservation a bien été enregistrée localement pour
              cette session. Pour confirmer rapidement, appelez le{" "}
              <a href={HOTEL_CONFIG.phoneHref} className="font-semibold underline">
                {HOTEL_CONFIG.phoneDisplay}
              </a>
              .
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-name"
                  className="block text-sm font-medium text-hotel-charcoal"
                >
                  Nom complet
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                  placeholder="Votre nom complet"
                />
              </div>

              <div>
                <label
                  htmlFor="res-contact"
                  className="block text-sm font-medium text-hotel-charcoal"
                >
                  Téléphone ou e-mail
                </label>
                <input
                  id="res-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                  placeholder="+235 ..."
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="res-checkin"
                  className="block text-sm font-medium text-hotel-charcoal"
                >
                  Arrivée souhaitée
                </label>
                <input
                  id="res-checkin"
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-checkout"
                  className="block text-sm font-medium text-hotel-charcoal"
                >
                  Départ souhaité
                </label>
                <input
                  id="res-checkout"
                  type="date"
                  required
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-room"
                  className="block text-sm font-medium text-hotel-charcoal"
                >
                  Catégorie envisagée
                </label>
                <select
                  id="res-room"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                >
                  <option value="Chambre Standard">Chambre Standard</option>
                  <option value="Chambre Confort">Chambre Confort</option>
                  <option value="Suite / Espace Famille">
                    Suite / Espace Famille
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-notes"
                className="block text-sm font-medium text-hotel-charcoal"
              >
                Précisions complémentaires
              </label>
              <textarea
                id="res-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 w-full rounded border border-hotel-charcoal/25 bg-hotel-cream/40 px-3 py-2 text-sm text-hotel-charcoal focus:border-hotel-green focus:outline-none"
                placeholder="Nombre de personnes, heure d'arrivée estimée..."
              />
            </div>

            <button
              type="submit"
              className="rounded bg-hotel-green px-5 py-2.5 text-sm font-semibold text-hotel-white transition-opacity hover:opacity-90"
            >
              Envoyer la demande
            </button>
          </form>
        </div>

        <aside className="space-y-4 rounded-lg border border-hotel-charcoal/10 bg-hotel-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-hotel-green">
            Réservation directe
          </h2>
          <p className="text-sm text-hotel-charcoal/85">
            <strong>Localisation :</strong> {HOTEL_CONFIG.locationLabel}
          </p>
          <p className="text-sm text-hotel-charcoal/85">
            <strong>Téléphone :</strong>{" "}
            <a
              href={HOTEL_CONFIG.phoneHref}
              className="font-semibold text-hotel-green underline-offset-4 hover:underline"
            >
              {HOTEL_CONFIG.phoneDisplay}
            </a>
          </p>
          <p className="border-t border-hotel-charcoal/10 pt-4 text-xs text-hotel-charcoal/75">
            {HOTEL_CONFIG.disclaimer}
          </p>
        </aside>
      </section>
    </div>
  );
}