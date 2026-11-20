import type { LocalizedText } from "./types";

type PresenceSection = {
  title: LocalizedText;
  body: LocalizedText;
};

export const presence = {
  name: "Asterion Presence",
  eyebrow: {
    en: "Museum-grade holographic encounters",
    tr: "Müze standartlarında holografik karşılaşmalar",
  },
  headline: {
    en: "A life-size encounter with memory.",
    tr: "Hafızayla insan ölçeğinde bir karşılaşma.",
  },
  intro: {
    en: "Asterion Presence is a bespoke product system that brings historical figures, cultural voices and institutional legacies into the room through research-led character creation, directed performance and spatial installation.",
    tr: "Asterion Presence; tarihsel kişilikleri, kültürel sesleri ve kurumsal mirası araştırma odaklı karakter üretimi, performans yönetimi ve mekansal kurulum aracılığıyla ziyaretçiyle aynı mekana taşıyan kuruma özel bir ürün sistemidir.",
  },
  homeHeadline: {
    en: "Give memory a human presence.",
    tr: "Hafızaya insan ölçeğinde bir varlık kazandırın.",
  },
  homeBody: {
    en: "A bespoke, museum-grade encounter shaped through historical research, character direction, performance, sound and an integrated architectural display.",
    tr: "Tarihsel araştırma, karakter yönetimi, performans, ses ve bütünleşik mimari gösterim sistemiyle şekillenen, kuruma özel ve müze standartlarında bir karşılaşma.",
  },
  tags: {
    en: ["Historical Character", "Directed Performance", "Turnkey Installation"],
    tr: ["Tarihsel Karakter", "Performans Yönetimi", "Anahtar Teslim Kurulum"],
  },
  homeCta: {
    en: "Discover Asterion Presence",
    tr: "Asterion Presence'ı Keşfedin",
  },
  contactCta: {
    en: "Discuss Asterion Presence",
    tr: "Asterion Presence'ı Görüşelim",
  },
  alt: {
    en: "Concept visualization of Asterion Presence, a life-size museum display presenting aviation pioneer Vecihi Hurkus",
    tr: "Havacılık öncüsü Vecihi Hürkuş'u sunan insan ölçeğinde müze gösterimi Asterion Presence'ın konsept görselleştirmesi",
  },
  caption: {
    en: "Asterion Presence / concept visualization for a life-size museum encounter",
    tr: "Asterion Presence / insan ölçeğinde müze karşılaşması için konsept görselleştirme",
  },
  encounter: {
    title: { en: "The encounter", tr: "Karşılaşma" },
    body: {
      en: "Visitors meet a life-size digital figure whose voice, gestures and expression are composed as a concise, carefully directed presentation.",
      tr: "Ziyaretçiler; sesi, jestleri ve ifadesi kısa, özenle yönetilmiş bir sunum olarak kurgulanan insan ölçeğinde dijital bir figürle karşılaşır.",
    },
  },
  setting: {
    title: { en: "The setting", tr: "Mekan" },
    body: {
      en: "A self-contained architectural enclosure integrates image, light, sound and visitor-triggered playback into one coherent exhibition object.",
      tr: "Kendi içinde bütünlüklü mimari ünite; görüntü, ışık, ses ve ziyaretçiyle tetiklenen oynatmayı tek bir sergileme nesnesinde bir araya getirir.",
    },
  },
  craft: [
    {
      title: { en: "Character reconstruction", tr: "Karakter rekonstrüksiyonu" },
      body: {
        en: "Historically informed facial features, wardrobe, materials and a dignified visual likeness.",
        tr: "Tarihsel kaynaklara dayanan yüz özellikleri, kıyafet, materyal ve saygın bir görsel benzerlik.",
      },
    },
    {
      title: { en: "Directed performance", tr: "Yönetilen performans" },
      body: {
        en: "Facial animation, lip synchronization, posture and gestures directed for natural expression.",
        tr: "Doğal ifade için yönetilen yüz animasyonu, dudak senkronu, duruş ve jestler.",
      },
    },
    {
      title: { en: "Curated narrative", tr: "Küratöryel anlatı" },
      body: {
        en: "A focused script developed from approved archive material and the institution's curatorial guidance.",
        tr: "Onaylı arşiv materyalleri ve kurumun küratöryel yönlendirmesiyle geliştirilen odaklı bir metin.",
      },
    },
    {
      title: { en: "Sound and staging", tr: "Ses ve sahneleme" },
      body: {
        en: "Voice performance, sound design, illumination and exhibition graphics shaped as one coherent world.",
        tr: "Tek bir bütünlüklü dünya olarak tasarlanan ses performansı, ses tasarımı, aydınlatma ve sergi grafikleri.",
      },
    },
  ] satisfies PresenceSection[],
  integrity: {
    title: {
      en: "Developed with the institution, not around it.",
      tr: "Kurumun çevresinde değil, kurumla birlikte geliştirilir.",
    },
    body: {
      en: "Script, gestures, voice, wardrobe and visual references are developed from approved sources, with the institution guiding historical, cultural and curatorial accuracy throughout.",
      tr: "Metin, jestler, ses, kıyafet ve görsel referanslar onaylı kaynaklardan geliştirilir; tarihsel, kültürel ve küratöryel doğruluk sürecin tamamında kurumun yönlendirmesiyle korunur.",
    },
  },
  contexts: {
    en: ["Museums and memorials", "Visitor and interpretation centres", "Institutional and brand archives", "Cultural venues and public spaces"],
    tr: ["Müzeler ve anma mekanları", "Ziyaretçi ve yorum merkezleri", "Kurumsal ve marka arşivleri", "Kültür mekanları ve kamusal alanlar"],
  },
  delivery: {
    title: { en: "One coordinated delivery.", tr: "Tek elden koordine edilen teslim." },
    body: {
      en: "The Asterion coordinates the work from creative direction and character production to enclosure design, hardware integration, calibration and operational handover.",
      tr: "The Asterion; yaratıcı yönetim ve karakter üretiminden ünite tasarımı, donanım entegrasyonu, kalibrasyon ve operasyonel devre kadar tüm süreci koordine eder.",
    },
  },
  closing: {
    title: {
      en: "Bring a figure, voice or legacy into the room.",
      tr: "Bir kişiliği, sesi ya da mirası mekana taşıyın.",
    },
    body: {
      en: "Begin with the person, archive or institutional story you want visitors to encounter.",
      tr: "Ziyaretçilerin karşılaşmasını istediğiniz kişilik, arşiv ya da kurumsal anlatıyla başlayalım.",
    },
  },
  technicalNote: {
    en: "Asterion Presence uses transparent-display and staged-light techniques to create a holographic visual effect. It is not a volumetric free-space hologram. Final display technology, dimensions and interaction model are defined for each institution and site.",
    tr: "Asterion Presence, holografik bir görsel etki oluşturmak için şeffaf ekran ve kontrollü ışık tekniklerinden yararlanır; hacimsel, serbest uzay hologramı değildir. Nihai gösterim teknolojisi, ölçüler ve etkileşim modeli her kurum ve mekan için ayrıca belirlenir.",
  },
  metaTitle: {
    en: "Asterion Presence | Museum-Grade Holographic Encounters",
    tr: "Asterion Presence | Müze Standartlarında Holografik Karşılaşmalar",
  },
  metaDescription: {
    en: "Asterion Presence creates bespoke life-size digital figures and museum-grade holographic encounters through research, performance, narrative and integrated installation.",
    tr: "Asterion Presence; araştırma, performans, anlatı ve bütünleşik kurulumla kuruma özel insan ölçeğinde dijital figürler ve müze standartlarında holografik karşılaşmalar geliştirir.",
  },
};
