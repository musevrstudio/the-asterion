import type { LocalizedText } from "./types";

export type AudienceKey = "institutions" | "destinations" | "learning";

export type AudiencePageContent = {
  eyebrow: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  pointsTitle: LocalizedText;
  points: LocalizedText[];
  outcome: LocalizedText;
  cta: LocalizedText;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
};

export const audienceOrder: AudienceKey[] = ["institutions", "destinations", "learning"];

export const audiencePages: Record<AudienceKey, AudiencePageContent> = {
  institutions: {
    eyebrow: {
      en: "For Institutions",
      tr: "Kurumlar İçin",
    },
    title: {
      en: "Cultural experiences for museums and institutions.",
      tr: "Müzeler ve kurumlar için kültürel deneyimler.",
    },
    body: {
      en: "The Asterion helps cultural institutions transform archives, collections, research and public programs into meaningful visitor experiences.",
      tr: "The Asterion; kültür kurumlarının arşivleri, koleksiyonları, araştırmaları ve kamusal programları anlamlı ziyaretçi deneyimlerine dönüştürmesine yardımcı olur.",
    },
    pointsTitle: {
      en: "Institutional formats",
      tr: "Kurumsal formatlar",
    },
    points: [
      { en: "Interactive archives and memory walls", tr: "İnteraktif arşivler ve hafıza duvarları" },
      { en: "Digital exhibitions and interpretive environments", tr: "Dijital sergiler ve yorumlayıcı ortamlar" },
      { en: "Asterion Presence installations for cultural figures", tr: "Kültürel figürler için Asterion Presence kurulumları" },
      { en: "Research-led visitor journeys and public programs", tr: "Araştırma odaklı ziyaretçi yolculukları ve kamusal programlar" },
    ],
    outcome: {
      en: "A clearer public form for memory, knowledge and institutional heritage.",
      tr: "Hafıza, bilgi ve kurumsal miras için daha berrak bir kamusal biçim.",
    },
    cta: {
      en: "Discuss an institutional pilot",
      tr: "Kurumsal bir pilotu görüşelim",
    },
    metaTitle: {
      en: "Cultural Experiences for Institutions | The Asterion",
      tr: "Kurumlar İçin Kültürel Deneyimler | The Asterion",
    },
    metaDescription: {
      en: "The Asterion develops interactive archives, digital exhibitions, cultural memory walls and public experiences for museums and institutions.",
      tr: "The Asterion; müzeler ve kurumlar için interaktif arşivler, dijital sergiler, kültürel hafıza duvarları ve kamusal deneyimler geliştirir.",
    },
  },
  destinations: {
    eyebrow: {
      en: "For Destinations",
      tr: "Destinasyonlar İçin",
    },
    title: {
      en: "Immersive cultural experiences for destinations.",
      tr: "Destinasyonlar için immersif kültürel deneyimler.",
    },
    body: {
      en: "The Asterion works with destinations, municipalities, tourism boards and cultural partners to connect place, memory and visitor engagement.",
      tr: "The Asterion; destinasyonlar, belediyeler, turizm kurulları ve kültürel paydaşlarla yer, hafıza ve ziyaretçi etkileşimini bir araya getirir.",
    },
    pointsTitle: {
      en: "Destination formats",
      tr: "Destinasyon formatları",
    },
    points: [
      { en: "Immersive visitor journeys", tr: "İmmersif ziyaretçi yolculukları" },
      { en: "Interactive visitor centers and preview rooms", tr: "İnteraktif ziyaretçi merkezleri ve önizleme odaları" },
      { en: "Digital heritage installations", tr: "Dijital miras kurulumları" },
      { en: "International cultural activations", tr: "Uluslararası kültürel aktivasyonlar" },
    ],
    outcome: {
      en: "A destination story that visitors can enter, learn from and remember.",
      tr: "Ziyaretçilerin içine girebildiği, öğrenebildiği ve hatırladığı bir destinasyon anlatısı.",
    },
    cta: {
      en: "Discuss a destination pilot",
      tr: "Destinasyon pilotunu görüşelim",
    },
    metaTitle: {
      en: "Immersive Cultural Experiences for Destinations | The Asterion",
      tr: "Destinasyonlar İçin İmmersif Kültürel Deneyimler | The Asterion",
    },
    metaDescription: {
      en: "The Asterion creates immersive visitor journeys, interactive destination archives and digital heritage installations for destinations and cultural partners.",
      tr: "The Asterion; destinasyonlar ve kültürel paydaşlar için immersif ziyaretçi yolculukları, interaktif destinasyon arşivleri ve dijital miras kurulumları geliştirir.",
    },
  },
  learning: {
    eyebrow: {
      en: "For Learning",
      tr: "Öğrenme İçin",
    },
    title: {
      en: "Cultural technology labs for schools and learning programs.",
      tr: "Okullar ve öğrenme programları için kültürel teknoloji laboratuvarları.",
    },
    body: {
      en: "The Asterion develops workshops, learning experiences and cultural technology labs that help students meet heritage, media and new tools through meaningful practice.",
      tr: "The Asterion; öğrencilerin miras, medya ve yeni araçlarla anlamlı pratikler üzerinden buluşmasını sağlayan atölyeler, öğrenme deneyimleri ve kültürel teknoloji laboratuvarları geliştirir.",
    },
    pointsTitle: {
      en: "Learning formats",
      tr: "Öğrenme formatları",
    },
    points: [
      { en: "Cultural technology workshops", tr: "Kültürel teknoloji atölyeleri" },
      { en: "XR learning experiences", tr: "XR öğrenme deneyimleri" },
      { en: "AI and heritage labs", tr: "AI ve miras laboratuvarları" },
      { en: "Archive, memory and media literacy programs", tr: "Arşiv, hafıza ve medya okuryazarlığı programları" },
    ],
    outcome: {
      en: "A learning environment where culture is explored through making, research and participation.",
      tr: "Kültürün üretim, araştırma ve katılım yoluyla keşfedildiği bir öğrenme ortamı.",
    },
    cta: {
      en: "Discuss a learning pilot",
      tr: "Öğrenme pilotunu görüşelim",
    },
    metaTitle: {
      en: "Cultural Technology Labs for Schools | The Asterion",
      tr: "Okullar İçin Kültürel Teknoloji Laboratuvarları | The Asterion",
    },
    metaDescription: {
      en: "The Asterion develops cultural technology labs, XR learning experiences, AI and heritage workshops for schools and learning programs.",
      tr: "The Asterion; okullar ve öğrenme programları için kültürel teknoloji laboratuvarları, XR öğrenme deneyimleri, AI ve miras atölyeleri geliştirir.",
    },
  },
};
