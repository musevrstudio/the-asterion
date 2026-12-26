import type { Metadata } from "next";
import { agora } from "@/content/agora";
import { audiencePages } from "@/content/audiences";
import { routePaths, type RouteKey, projectPath } from "@/content/navigation";
import { metadataText, site } from "@/content/site";
import { presence } from "@/content/presence";
import type { Locale, Project } from "@/content/types";

const pageTitles: Record<RouteKey, Record<Locale, string>> = {
  home: {
    en: metadataText.en.title,
    tr: metadataText.tr.title,
  },
  work: {
    en: "Work | The Asterion",
    tr: "İşler | The Asterion",
  },
  institutions: {
    en: audiencePages.institutions.metaTitle.en,
    tr: audiencePages.institutions.metaTitle.tr,
  },
  destinations: {
    en: audiencePages.destinations.metaTitle.en,
    tr: audiencePages.destinations.metaTitle.tr,
  },
  learning: {
    en: audiencePages.learning.metaTitle.en,
    tr: audiencePages.learning.metaTitle.tr,
  },
  presence: {
    en: presence.metaTitle.en,
    tr: presence.metaTitle.tr,
  },
  originals: {
    en: "Originals | The Asterion",
    tr: "Özgün Projeler | The Asterion",
  },
  agora: agora.metaTitle,
  production: {
    en: "Capabilities | The Asterion",
    tr: "Yetkinlikler | The Asterion",
  },
  studio: {
    en: "Studio | The Asterion",
    tr: "Stüdyo | The Asterion",
  },
  journal: {
    en: "Journal | The Asterion",
    tr: "Notlar | The Asterion",
  },
  contact: {
    en: "Contact | The Asterion",
    tr: "İletişim | The Asterion",
  },
  privacy: {
    en: "Privacy | The Asterion",
    tr: "Gizlilik | The Asterion",
  },
};

const pageDescriptions: Record<RouteKey, Record<Locale, string>> = {
  home: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  work: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  institutions: {
    en: audiencePages.institutions.metaDescription.en,
    tr: audiencePages.institutions.metaDescription.tr,
  },
  destinations: {
    en: audiencePages.destinations.metaDescription.en,
    tr: audiencePages.destinations.metaDescription.tr,
  },
  learning: {
    en: audiencePages.learning.metaDescription.en,
    tr: audiencePages.learning.metaDescription.tr,
  },
  presence: {
    en: presence.metaDescription.en,
    tr: presence.metaDescription.tr,
  },
  originals: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  agora: agora.metaDescription,
  production: {
    en: "Capabilities across research, archive interpretation, cultural experience, Asterion Presence, spatial media, film and visual systems.",
    tr: "Araştırma, arşiv yorumlama, kültürel deneyim, Asterion Presence, mekansal medya, film ve görsel sistemler alanlarında yetkinlikler.",
  },
  studio: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  journal: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  contact: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
  privacy: {
    en: metadataText.en.description,
    tr: metadataText.tr.description,
  },
};

export function pageMetadata(locale: Locale, routeKey: RouteKey): Metadata {
  const otherLocale = locale === "en" ? "tr" : "en";
  const description = pageDescriptions[routeKey][locale];

  return {
    title: pageTitles[routeKey][locale],
    description,
    alternates: {
      canonical: `${site.url}${routePaths[locale][routeKey]}`,
      languages: {
        "x-default": `${site.url}${routePaths.en[routeKey]}`,
        [locale]: `${site.url}${routePaths[locale][routeKey]}`,
        [otherLocale]: `${site.url}${routePaths[otherLocale][routeKey]}`,
      },
    },
    openGraph: {
      title: pageTitles[routeKey][locale],
      description,
      url: `${site.url}${routePaths[locale][routeKey]}`,
      siteName: "The Asterion",
      locale: locale === "en" ? "en_US" : "tr_TR",
      alternateLocale: locale === "en" ? "tr_TR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitles[routeKey][locale],
      description,
    },
  };
}

export function agoraMetadata(locale: Locale): Metadata {
  const metadata = pageMetadata(locale, "agora");
  const title = agora.socialTitle[locale];
  const description = agora.socialDescription[locale];
  const image = `${site.url}${agora.image.social}`;
  const alt = agora.image.alt[locale];

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}

export function projectMetadata(locale: Locale, project: Project): Metadata {
  const otherLocale = locale === "en" ? "tr" : "en";

  return {
    title: `${project.title} | The Asterion`,
    description: project.summary[locale],
    alternates: {
      canonical: `${site.url}${projectPath(locale, project.slug)}`,
      languages: {
        "x-default": `${site.url}${projectPath("en", project.slug)}`,
        [locale]: `${site.url}${projectPath(locale, project.slug)}`,
        [otherLocale]: `${site.url}${projectPath(otherLocale, project.slug)}`,
      },
    },
    openGraph: {
      title: project.title,
      description: project.summary[locale],
      url: `${site.url}${projectPath(locale, project.slug)}`,
      siteName: "The Asterion",
      type: "article",
      images: project.heroMedia.ogSrc
        ? [
            {
              url: `${site.url}${project.heroMedia.ogSrc}`,
              width: 1200,
              height: 630,
              alt: project.heroMedia.alt[locale],
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary[locale],
      images: project.heroMedia.ogSrc ? [`${site.url}${project.heroMedia.ogSrc}`] : undefined,
    },
  };
}
