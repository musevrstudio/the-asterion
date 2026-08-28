import type { LocalizedText } from "./types";

export const site = {
  name: "THE ASTERION",
  editorialName: "The Asterion",
  url: "https://theasterion.com",
  email: "hello@theasterion.com",
  phone: "+90 532 390 20 00",
  location: {
    en: "Istanbul, Turkiye - working internationally",
    tr: "İstanbul, Türkiye - uluslararası ölçekte çalışır",
  },
  descriptor: {
    en: "A Cultural Practice",
    tr: "Kültürel Bir Pratik",
  },
  statement: {
    en: "Cultural experiences for institutions, destinations and learning environments.",
    tr: "Kurumlar, destinasyonlar ve öğrenme ortamları için kültürel deneyimler.",
  },
  support: {
    en: "The Asterion is an independent cultural practice helping cultural institutions, destinations and learning programs turn heritage, memory and knowledge into meaningful public experiences.",
    tr: "The Asterion; kültür kurumları, destinasyonlar ve öğrenme programlarının miras, hafıza ve bilgiyi anlamlı kamusal deneyimlere dönüştürmesine yardımcı olan bağımsız bir kültürel pratiktir.",
  },
  principle: {
    en: "Every form begins as a way of seeing.",
    tr: "Her biçim bir görme biçimiyle başlar.",
  },
} satisfies Record<string, string | LocalizedText | { en: string; tr: string }>;

export const metadataText = {
  en: {
    title: "The Asterion | Cultural Experiences for Institutions, Destinations and Learning",
    description:
      "The Asterion develops cultural experiences, interactive archives, Asterion Presence installations and visitor journeys for institutions, destinations and learning environments.",
  },
  tr: {
    title: "The Asterion | Kurumlar, Destinasyonlar ve Öğrenme İçin Kültürel Deneyimler",
    description:
      "The Asterion; kurumlar, destinasyonlar ve öğrenme ortamları için kültürel deneyimler, interaktif arşivler, Asterion Presence kurulumları ve ziyaretçi yolculukları geliştirir.",
  },
};
