import type { Locale } from "./types";

export type RouteKey =
  | "home"
  | "work"
  | "institutions"
  | "destinations"
  | "learning"
  | "presence"
  | "originals"
  | "agora"
  | "production"
  | "studio"
  | "journal"
  | "privacy"
  | "contact";

export const routePaths: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: "/en",
    work: "/en/work",
    institutions: "/en/for-institutions",
    destinations: "/en/international-destinations",
    learning: "/en/for-schools",
    presence: "/en/asterion-presence",
    originals: "/en/originals",
    agora: "/en/experiences/agora",
    production: "/en/capabilities",
    studio: "/en/studio",
    journal: "/en/journal",
    privacy: "/en/privacy",
    contact: "/en/contact",
  },
  tr: {
    home: "/tr",
    work: "/tr/isler",
    institutions: "/tr/kurumlar-icin",
    destinations: "/tr/uluslararasi-destinasyonlar",
    learning: "/tr/okullar-icin",
    presence: "/tr/asterion-presence",
    originals: "/tr/ozgun-projeler",
    agora: "/tr/deneyimler/agora",
    production: "/tr/yetkinlikler",
    studio: "/tr/studyo",
    journal: "/tr/notlar",
    privacy: "/tr/gizlilik",
    contact: "/tr/iletisim",
  },
};

export const navLabels: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: "The Asterion",
    work: "Work",
    institutions: "Institutions",
    destinations: "Destinations",
    learning: "Learning",
    presence: "Asterion Presence",
    originals: "Originals",
    agora: "AGORA",
    production: "Capabilities",
    studio: "Studio",
    journal: "Journal",
    privacy: "Privacy",
    contact: "Contact",
  },
  tr: {
    home: "The Asterion",
    work: "İşler",
    institutions: "Kurumlar",
    destinations: "Destinasyonlar",
    learning: "Öğrenme",
    presence: "Asterion Presence",
    originals: "Özgün Projeler",
    agora: "AGORA",
    production: "Yetkinlikler",
    studio: "Stüdyo",
    journal: "Notlar",
    privacy: "Gizlilik",
    contact: "İletişim",
  },
};

export const navItems: RouteKey[] = [
  "work",
  "institutions",
  "destinations",
  "learning",
  "production",
  "studio",
];

export const footerNavItems: RouteKey[] = [
  "work",
  "institutions",
  "destinations",
  "learning",
  "presence",
  "originals",
  "agora",
  "production",
  "studio",
  "journal",
  "contact",
  "privacy",
];

export function projectPath(locale: Locale, slug: string) {
  return locale === "en" ? `/en/work/${slug}` : `/tr/isler/${slug}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "tr" : "en";
}
