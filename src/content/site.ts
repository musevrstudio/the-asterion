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
    en: "Original worlds, cultural memory and experience.",
    tr: "Özgün dünyalar, kültürel hafıza ve deneyim.",
  },
  support: {
    en: "The Asterion is an independent cultural practice working across research, original worlds, cultural memory and experience. Production is one of the forms this practice may take.",
    tr: "The Asterion; araştırma, özgün dünyalar, kültürel hafıza ve deneyim üzerine çalışan bağımsız bir pratiktir. Üretim, bu pratiğin aldığı biçimlerden biridir.",
  },
  principle: {
    en: "Every form begins as a way of seeing.",
    tr: "Her biçim bir görme biçimiyle başlar.",
  },
} satisfies Record<string, string | LocalizedText | { en: string; tr: string }>;

export const metadataText = {
  en: {
    title: "The Asterion - A Cultural Practice",
    description:
      "The Asterion is an independent cultural practice working across research, original worlds, cultural memory and experience.",
  },
  tr: {
    title: "The Asterion - Kültürel Bir Pratik",
    description:
      "The Asterion; araştırma, özgün dünyalar, kültürel hafıza ve deneyim üzerine çalışan bağımsız bir pratiktir.",
  },
};
