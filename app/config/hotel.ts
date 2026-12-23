
export interface NavItem {
  label: string;
  href: string;
}

export const HOTEL_CONFIG = {
  name: "Global Hôtel Étena",
  shortName: "Global Hôtel Étena",

  locationLabel: "Étena, à droite après le péage, N'Djamena, Tchad",

  phoneDisplay: "+235 65 85 58 39",
  phoneHref: "tel:+23565855839",

  whatsappHref: "https://wa.me/23565855839",

  facebookUrl:
    "https://www.facebook.com/profile.php?id=61586310646591",

  instagramUrl:
    "https://www.instagram.com/global_hotel_etena?cnvx=ZGV0M2todWVjZjU5",

  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Global+Hotel+Etena+N%27Djamena+Tchad",

  tagline:
    "Hospitalité, confort et accueil au cœur d'Étena à N'Djamena.",

  disclaimer:
    "Les informations détaillées sur les chambres, tarifs, services et disponibilités sont en cours de validation avec l'établissement.",
} as const;

export const PUBLIC_NAV_ITEMS: readonly NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Chambres", href: "/chambres" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Services", href: "/services" },
  { label: "Conférences", href: "/conferences" },
  { label: "Galerie", href: "/galerie" },
  { label: "Réservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
] as const;
