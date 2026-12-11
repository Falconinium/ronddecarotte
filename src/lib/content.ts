// Toutes les informations éditables du site sont centralisées ici.

// Adresse officielle du site (ronddecarotte.com redirige vers www).
export const siteUrl = "https://www.ronddecarotte.com";

export const info = {
  name: "Rond de Carotte",
  tagline: "Restaurant · Cave à vin · Coffee shop",
  address: "50 rue de la Vignette",
  city: "74170 Saint-Gervais-les-Bains",
  phone: "04 50 47 76 39",
  phoneHref: "tel:+33450477639",
  instagram: "@ronddecarotte_stgervais",
  instagramHref: "https://www.instagram.com/ronddecarotte_stgervais/",
  raisinHref: "https://www.raisin.digital/fr/rond-de-carotte-1119/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Rond+de+Carotte+50+rue+de+la+Vignette+Saint-Gervais-les-Bains",
};

// Informations légales (registre du commerce), utilisées par la page Mentions légales.
export const legal = {
  company: "SAFFRAY",
  form: "SARL",
  capital: "2 750 €",
  rcs: "RCS Annecy 814 262 234",
  siret: "814 262 234 00010",
  vat: "FR18814262234",
  publisher: "Arnaud Saffray",
};

export type Day = { day: string; short: string; hours: string; note?: string; closed?: boolean };

export const hours: Day[] = [
  { day: "Lundi", short: "Lun.", hours: "9h – 18h" },
  { day: "Mardi", short: "Mar.", hours: "Fermé", closed: true },
  { day: "Mercredi", short: "Mer.", hours: "Fermé", closed: true },
  { day: "Jeudi", short: "Jeu.", hours: "9h – 18h" },
  { day: "Vendredi", short: "Ven.", hours: "9h – 22h30" },
  { day: "Samedi", short: "Sam.", hours: "9h – 22h30" },
  { day: "Dimanche", short: "Dim.", hours: "9h – 18h", note: "Brunch uniquement" },
];

// Horaires exceptionnels des fêtes, mis en avant sur le site (encadré orange).
export const holidayTitle = "Fêtes de fin d'année";
export const holidayDates = [
  { date: "25 décembre", status: "Fermé" },
  { date: "31 décembre", status: "Ouvert midi et soir" },
];
export const holidayNotice = holidayDates.map((d) => `${d.date} : ${d.status.toLowerCase()}`).join(" · ");

export const services = [
  { label: "Brunch & déjeuner", time: "9h – 14h" },
  { label: "Coffee shop", time: "9h – 18h" },
  { label: "Goûter", time: "À partir de 14h" },
  { label: "Dîner", time: "Ven. & sam. soir" },
];

// Lien CoverManager. S'il est vide, les boutons « Réserver » appellent le restaurant.
export const reservationUrl =
  "https://www.covermanager.com/reserve/module_restaurant/restaurant-rond-de-carotte/french";

export const bookingHref = reservationUrl || info.phoneHref;

// Ouvre les liens externes (CoverManager, PDF) dans un nouvel onglet.
export const external = (href: string) =>
  href.startsWith("http") || href.endsWith(".pdf") ? { target: "_blank", rel: "noreferrer" } : {};

export type Carte = { id: string; label: string; when: string; pdf: string };

// Liens vers les cartes en PDF (Google Drive).
export const cartes: Carte[] = [
  {
    id: "fetes",
    label: "Carte des fêtes à emporter",
    when: "Fêtes de fin d'année · À emporter",
    pdf: "https://drive.google.com/file/d/1wi_ERIOXKJWr7d59aZCFlfx1mjAMGpPp/view",
  },
  {
    id: "brunch",
    label: "Brunch",
    when: "9h – 14h · Le dimanche, brunch uniquement",
    pdf: "https://drive.google.com/file/d/1SXJXxGIgANHuR5nnJOfm1QnT8Vbd9pw7/view",
  },
  {
    id: "dejeuner-diner",
    label: "Déjeuner & Dîner",
    when: "Vendredi & samedi soir",
    pdf: "https://drive.google.com/file/d/1stWzY9dPlAnaQLl0BJ-SCV-7_97d0i32/view",
  },
  {
    id: "apres-midi",
    label: "Carte de l'après-midi et du goûter",
    when: "À partir de 14h",
    pdf: "https://drive.google.com/file/d/1mqLGu-T1_-Bcv_noQK6X7kMgIYZP0UWC/view",
  },
  {
    id: "vins",
    label: "Vins",
    when: "Plus de 500 références",
    pdf: "https://drive.google.com/file/d/1B5S_byVY-oBqE7b5fQ8l2lN7bAFO64vz/view",
  },
];

export type MenuItem = { name: string };

export const coffeeMenu: MenuItem[] = [
  { name: "Espresso, allongé, cappuccino" },
  { name: "Latte, flat white, chaï" },
  { name: "Chocolat chaud & thés" },
  { name: "Pâtisseries maison" },
];
