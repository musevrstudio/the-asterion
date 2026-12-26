import { site } from "./site";

export const agora = {
  name: "AGORA",
  category: { en: "Original Experiences", tr: "Özgün Deneyimler" },
  format: { en: "Location-based immersive experience", tr: "Mekâna özgü sürükleyici deneyim" },
  headline: { en: "Step into the past.", tr: "Geçmişe adım atın." },
  summary: {
    en: "What might you discover if you could step into a place’s past? AGORA is a shared immersive experience for museums and heritage sites.",
    tr: "Bir kapıdan geçip bir yerin geçmişine varmak nasıl olurdu? AGORA, müzeler ve tarihî mekânlar için geliştirdiğimiz, ziyaretçilerin birlikte katıldığı bir deneyim.",
  },
  status: { en: "Currently in development.", tr: "Geliştirme aşamasında." },
  credit: { en: "An original experience by The Asterion.", tr: "The Asterion’ın özgün bir deneyimi." },
  explore: { en: "Explore AGORA", tr: "AGORA’yı keşfedin" },
  image: {
    hero: "/media/projects/agora/agora-threshold-hero.webp",
    discovery: "/media/projects/agora/agora-threshold-discovery.webp",
    social: "/media/projects/agora/agora-threshold-og.jpg",
    alt: {
      en: "A figure in period dress welcomes two visitors wearing VR headsets as they step into a stone fortress courtyard.",
      tr: "Kale avlusuna giren, sanal gerçeklik gözlüğü takmış iki ziyaretçiyi dönem kıyafetleri içindeki bir karakter karşılıyor.",
    },
    caption: {
      en: "AGORA · AI-generated experience concept",
      tr: "AGORA · Yapay zekâyla üretilmiş konsept görseli",
    },
  },
  experience: {
    title: { en: "Beyond observation.", tr: "İzlemenin ötesinde." },
    body: {
      en: [
        "A doorway, a voice, a figure who turns to greet you. AGORA imagines encounters that invite visitors to explore a place and its stories together.",
        "Each experience would begin with the site itself: its history, its architecture and the perspectives it holds. The format is being developed for museums, heritage sites and cultural destinations.",
      ],
      tr: [
        "Bir kapı açılır. Avluda biri dönüp sizi karşılar. AGORA’nın çıkış noktası bu karşılaşma: Bir yeri, orada yaşamış insanların izini sürerek keşfetmek.",
        "Her deneyim o yerin mimarisinden, tarihinden ve orada yaşananlardan yola çıkar. Ziyaretçiler aynı mekânı birlikte keşfederken farklı ayrıntıların izini sürebilir.",
      ],
    },
  },
  partnerships: {
    title: { en: "What could your site reveal?", tr: "Mekânınız hangi hikâyeyi anlatır?" },
    body: {
      en: [
        "AGORA is in development and open to collaboration with museums, heritage sites, cultural institutions and destination partners.",
        "Tell us about your site and what you’d like visitors to discover. A few lines are enough to start.",
      ],
      tr: [
        "AGORA’yı geliştirirken müzelerle, kültür kurumlarıyla ve tarihî mekânların bakımını üstlenen kuruluşlarla çalışmak istiyoruz.",
        "Bize mekânınızdan söz edin. Ziyaretçilerin orada hangi hikâyeyle karşılaşmasını isterdiniz?",
      ],
    },
    cta: { en: "Let’s Talk About AGORA", tr: "AGORA’yı konuşalım" },
  },
  metaTitle: {
    en: "AGORA | Immersive Heritage Experiences — The Asterion",
    tr: "AGORA | Sürükleyici Kültürel Miras Deneyimleri — The Asterion",
  },
  metaDescription: {
    en: "AGORA by The Asterion adds a new layer of interaction and discovery to cultural heritage through shared, location-based immersive experiences.",
    tr: "AGORA, The Asterion’ın müzeler ve tarihî mekânlar için geliştirdiği, ziyaretçileri bir yerin geçmişini birlikte keşfetmeye davet eden bir deneyim.",
  },
  socialTitle: {
    en: "AGORA — Step Into the Past",
    tr: "AGORA — Geçmişe Adım Atın",
  },
  socialDescription: {
    en: "An original immersive cultural heritage experience by The Asterion. Open to institutional partnerships.",
    tr: "The Asterion’ın özgün kültürel miras deneyimi. Kurumsal iş birliklerine açık.",
  },
};

export const agoraInquiry = `mailto:${site.email}?subject=${encodeURIComponent("AGORA — Institutional Partnership")}`;
