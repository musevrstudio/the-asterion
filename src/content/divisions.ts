import type { LocalizedText, ProjectDivision } from "./types";

export const divisions: Record<
  ProjectDivision,
  {
    name: string;
    label: LocalizedText;
    description: LocalizedText;
  }
> = {
  originals: {
    name: "The Asterion Originals",
    label: { en: "Originals", tr: "Özgün Projeler" },
    description: {
      en: "Original worlds and authored intellectual properties developed for multiple future forms.",
      tr: "Birden fazla biçime açılabilecek özgün dünyalar ve fikri mülkiyetler.",
    },
  },
  pictures: {
    name: "The Asterion Pictures",
    label: { en: "Pictures", tr: "Pictures" },
    description: {
      en: "Films, documentaries and artist films shaped through research and direction.",
      tr: "Araştırma ve yönetim ekseninde geliştirilen filmler, belgeseller ve sanatçı filmleri.",
    },
  },
  experiences: {
    name: "The Asterion Experiences",
    label: { en: "Experiences", tr: "Deneyimler" },
    description: {
      en: "Museum experiences, exhibitions, spatial interpretation and culturally grounded environments.",
      tr: "Müze deneyimleri, sergiler, mekansal yorumlama ve kültürel bağlamdan beslenen deneyim ortamları.",
    },
  },
  labs: {
    name: "The Asterion Labs",
    label: { en: "Labs", tr: "Labs" },
    description: {
      en: "Research, prototypes and visual systems that extend the language of each work.",
      tr: "Her işin dilini genişleten araştırmalar, prototipler ve görsel sistemler.",
    },
  },
};
